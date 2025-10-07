import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building2, TrendingUp, DollarSign, Crown, UserCheck } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { calculateStats, formatCurrency, formatPercentage } from '@/utils';

export const KPICards: React.FC = () => {
  const { filteredUsers, agencies } = useData();

  // Calculate KPI metrics
  const activeUsers = filteredUsers.filter(user => user.status === 'active');
  const inactiveUsers = filteredUsers.filter(user => user.status === 'inactive');
  
  // Debug log to verify status filtering
  console.log('KPICards - Total filtered users:', filteredUsers.length);
  console.log('KPICards - Active users:', activeUsers.length);
  console.log('KPICards - Inactive users:', inactiveUsers.length);
  const totalUsers = filteredUsers.length;
  const adoptionRate = totalUsers > 0 ? (activeUsers.length / totalUsers) * 100 : 0;
  
  const leaders = filteredUsers.filter(user => user.is_leader);
  const leaderRatio = totalUsers > 0 ? (leaders.length / totalUsers) * 100 : 0;
  
  const salaries = filteredUsers
    .map(user => user.base_salary)
    .filter(salary => salary > 0);
  const salaryStats = calculateStats(salaries);
  
  const activeAgencies = agencies.filter(agency => !agency.isRemove).length;
  
  // Calculate monthly growth (simplified - comparing current month to previous)
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const currentMonthUsers = filteredUsers.filter(user => {
    const userDate = new Date(user.registered_at);
    return userDate.getMonth() === currentMonth && userDate.getFullYear() === currentYear;
  }).length;
  
  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  const previousMonthUsers = filteredUsers.filter(user => {
    const userDate = new Date(user.registered_at);
    return userDate.getMonth() === previousMonth && userDate.getFullYear() === previousYear;
  }).length;
  
  const monthlyGrowth = previousMonthUsers > 0 
    ? ((currentMonthUsers - previousMonthUsers) / previousMonthUsers) * 100 
    : 0;

  const kpiData = [
    {
      title: 'Total Usuarios Activos',
      value: activeUsers.length.toLocaleString(),
      change: `${inactiveUsers.length} inactivos`,
      icon: Users,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Agencias Activas',
      value: activeAgencies.toString(),
      change: `${agencies.length} total`,
      icon: Building2,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Tasa de Adopción',
      value: formatPercentage(adoptionRate),
      change: `${activeUsers.length}/${totalUsers} usuarios`,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Ratio Líder/Colaborador',
      value: formatPercentage(leaderRatio),
      change: `${leaders.length} líderes`,
      icon: Crown,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'Salario Base Promedio',
      value: formatCurrency(salaryStats.average),
      change: `Min: ${formatCurrency(salaryStats.min)}`,
      icon: DollarSign,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Crecimiento Mensual',
      value: formatPercentage(Math.abs(monthlyGrowth)),
      change: monthlyGrowth >= 0 ? '↗ Aumento' : '↘ Disminución',
      icon: UserCheck,
      color: monthlyGrowth >= 0 ? 'text-green-500' : 'text-red-500',
      bgColor: monthlyGrowth >= 0 ? 'bg-green-500/10' : 'bg-red-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpiData.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                <Icon className={`h-4 w-4 ${kpi.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {kpi.change}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
