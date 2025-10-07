import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, HorizontalBarChart } from 'recharts';
import { useData } from '@/contexts/DataContext';
import { getChartColor } from '@/utils';

export const OrganizationalCharts: React.FC = () => {
  const { filteredUsers, agencies } = useData();

  // Users by Agency
  const usersByAgency = filteredUsers.reduce((acc, user) => {
    const agency = agencies.find(a => a._id === user.agencyId);
    const agencyName = agency ? agency.name : 'Sin Agencia';
    acc[agencyName] = (acc[agencyName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const agencyData = Object.entries(usersByAgency)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  // Users by Role
  const usersByRole = filteredUsers.reduce((acc, user) => {
    const role = user.role || 'Sin rol';
    acc[role] = (acc[role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const roleData = Object.entries(usersByRole)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // Top Positions
  const usersByPosition = filteredUsers.reduce((acc, user) => {
    const position = user.position || 'Sin posición';
    acc[position] = (acc[position] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const positionData = Object.entries(usersByPosition)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  // Active Teams
  const activeTeams = new Set(filteredUsers.map(user => user.team_name).filter(Boolean)).size;
  
  // Leaders vs Collaborators
  const leaders = filteredUsers.filter(user => user.is_leader);
  const collaborators = filteredUsers.filter(user => !user.is_leader);
  
  const leaderData = [
    { name: 'Líderes', value: leaders.length, fill: getChartColor(0) },
    { name: 'Colaboradores', value: collaborators.length, fill: getChartColor(1) },
  ];

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{label}</p>
          <p className="text-primary">
            Usuarios: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Estructura Organizacional</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Users by Agency */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios por Agencia (Top 10)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={agencyData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  className="text-xs"
                  width={120}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="value" 
                  fill="hsl(var(--primary))" 
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Role Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución por Roles</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getChartColor(index)} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Positions */}
        <Card>
          <CardHeader>
            <CardTitle>Top 10 Posiciones</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={positionData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="name" 
                  className="text-xs"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis className="text-xs" />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="value" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Leaders vs Collaborators */}
        <Card>
          <CardHeader>
            <CardTitle>Líderes vs Colaboradores</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={leaderData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {leaderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Team Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Estadísticas de Equipos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{activeTeams}</div>
              <div className="text-sm text-muted-foreground">Equipos Activos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-foreground">
                {filteredUsers.length > 0 ? Math.round(filteredUsers.length / activeTeams) : 0}
              </div>
              <div className="text-sm text-muted-foreground">Usuarios por Equipo (Promedio)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500">{leaders.length}</div>
              <div className="text-sm text-muted-foreground">Total Líderes</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
