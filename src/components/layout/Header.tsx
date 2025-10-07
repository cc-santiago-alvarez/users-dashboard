import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw, Sun, Moon, Database, AlertTriangle } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/contexts/ThemeContext';
import { formatDate } from '@/utils';

export const Header: React.FC = () => {
  const { loading, lastUpdated, refreshData, error } = useData();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Database className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Dashboard Analítico</h1>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Usuarios y Agencias</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Data Status */}
            <Card className="hidden lg:block">
              <CardContent className="px-3 py-2">
                <div className="flex items-center space-x-2 text-xs">
                  <div className={`h-2 w-2 rounded-full ${loading ? 'bg-yellow-500' : error ? 'bg-orange-500' : 'bg-green-500'}`} />
                  <span className="text-muted-foreground">
                    {lastUpdated ? `Actualizado: ${formatDate(lastUpdated)}` : 'Sin datos'}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Refresh Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={refreshData}
              disabled={loading}
              className="flex items-center space-x-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Actualizar</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="flex items-center space-x-2"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {theme === 'dark' ? 'Claro' : 'Oscuro'}
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Data Status Alert */}
      {error && (
        <div className="border-b bg-background/95 backdrop-blur">
          <div className="container py-2">
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                {error}
              </AlertDescription>
            </Alert>
          </div>
        </div>
      )}
    </>
  );
};
