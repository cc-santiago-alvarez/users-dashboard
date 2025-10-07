import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronDown, ChevronUp, Filter, X } from 'lucide-react';
import { useFilters } from '@/contexts/DataContext';
import { useData } from '@/contexts/DataContext';
import { normalizeCountry } from '@/utils';

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { filters, updateFilters, clearFilters } = useFilters();
  const { users, agencies } = useData();

  // Get unique filter options
  const countries = [...new Set(users.map(u => normalizeCountry(u.country_code)).filter(Boolean))];
  const cities = [...new Set(users.map(u => u.city).filter(Boolean))];
  const roles = [...new Set(users.map(u => u.role).filter(Boolean))];
  const statuses = [...new Set(users.map(u => u.status).filter(Boolean))];
  const agencyOptions = agencies.map(a => ({ id: a._id, name: a.name }));

  const handleMultiSelect = (
    key: keyof typeof filters,
    value: string,
    checked: boolean
  ) => {
    const currentValues = filters[key] as string[];
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter(v => v !== value);
    
    updateFilters({ [key]: newValues });
  };

  const isSelected = (key: keyof typeof filters, value: string) => {
    return (filters[key] as string[]).includes(value);
  };

  if (isCollapsed) {
    return (
      <div className="w-16 border-r bg-background">
        <div className="p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(false)}
            className="w-full"
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <aside className="w-80 border-r bg-background overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filtros</span>
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCollapsed(true)}
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Búsqueda</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="Buscar usuarios..."
              value={filters.searchTerm}
              onChange={(e) => updateFilters({ searchTerm: e.target.value })}
            />
          </CardContent>
        </Card>

        {/* Countries */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Países</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-32 overflow-y-auto">
            {countries.slice(0, 10).map(country => (
              <label key={country} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSelected('countries', country)}
                  onChange={(e) => handleMultiSelect('countries', country, e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">{country}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Cities */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Ciudades</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-32 overflow-y-auto">
            {cities.slice(0, 10).map(city => (
              <label key={city} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSelected('cities', city)}
                  onChange={(e) => handleMultiSelect('cities', city, e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">{city}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Agencies */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Agencias</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-32 overflow-y-auto">
            {agencyOptions.slice(0, 10).map(agency => (
              <label key={agency.id} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSelected('agencies', agency.id)}
                  onChange={(e) => handleMultiSelect('agencies', agency.id, e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm truncate">{agency.name}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Roles */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Roles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-32 overflow-y-auto">
            {roles.slice(0, 10).map(role => (
              <label key={role} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSelected('roles', role)}
                  onChange={(e) => handleMultiSelect('roles', role, e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">{role}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Status */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Estado</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {statuses.map(status => (
              <label key={status} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSelected('status', status)}
                  onChange={(e) => handleMultiSelect('status', status, e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">{status}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Leader Filter */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Tipo de Usuario</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={filters.isLeader === null ? 'all' : filters.isLeader ? 'leader' : 'non-leader'}
              onValueChange={(value) => {
                const newValue = value === 'all' ? null : value === 'leader';
                updateFilters({ isLeader: newValue });
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="leader">Solo Líderes</SelectItem>
                <SelectItem value="non-leader">Solo Colaboradores</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
};
