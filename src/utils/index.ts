import { User, Agency, CountryMapping, CalculatedMetrics } from '@/types';

// Country code normalization mapping
export const COUNTRY_MAPPING: CountryMapping = {
  'CO': 'Colombia',
  'COL': 'Colombia',
  'Colombia': 'Colombia',
  'US': 'United States',
  'USA': 'United States',
  'United States': 'United States',
  'MX': 'Mexico',
  'MEX': 'Mexico',
  'Mexico': 'Mexico',
  'AR': 'Argentina',
  'ARG': 'Argentina',
  'Argentina': 'Argentina',
  'CL': 'Chile',
  'CHL': 'Chile',
  'Chile': 'Chile',
  'PE': 'Peru',
  'PER': 'Peru',
  'Peru': 'Peru',
  'BR': 'Brazil',
  'BRA': 'Brazil',
  'Brazil': 'Brazil',
};

// Calculate age from birthday
export const calculateAge = (birthday: string): number => {
  if (!birthday) return 0;
  
  const birthDate = new Date(birthday);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return Math.max(0, age);
};

// Calculate tenure from date of entry
export const calculateTenure = (dateOfEntry: string): number => {
  if (!dateOfEntry) return 0;
  
  const entryDate = new Date(dateOfEntry);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - entryDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return Math.round((diffDays / 365) * 10) / 10; // Round to 1 decimal
};

// Calculate profile completeness percentage
export const calculateProfileCompleteness = (user: User): number => {
  const fields = [
    'first_name',
    'last_name',
    'email',
    'phone',
    'address',
    'city',
    'position',
    'occupation',
    'about_me',
    'avatar_url',
    'interests'
  ];
  
  const filledFields = fields.filter(field => {
    const value = user[field as keyof User];
    return value !== null && value !== undefined && value !== '';
  });
  
  return Math.round((filledFields.length / fields.length) * 100);
};

// Get calculated metrics for a user
export const getCalculatedMetrics = (user: User): CalculatedMetrics => {
  return {
    age: calculateAge(user.birthday_date),
    tenure: calculateTenure(user.date_of_entry),
    profileCompleteness: calculateProfileCompleteness(user)
  };
};

// Normalize country code
export const normalizeCountry = (countryCode: string): string => {
  if (!countryCode) return 'Unknown';
  
  // Direct mapping for common codes
  if (countryCode === 'CO' || countryCode === 'COL') return 'Colombia';
  if (countryCode === 'US' || countryCode === 'USA') return 'United States';
  if (countryCode === 'MX' || countryCode === 'MEX') return 'Mexico';
  if (countryCode === 'AR' || countryCode === 'ARG') return 'Argentina';
  if (countryCode === 'CL' || countryCode === 'CHL') return 'Chile';
  if (countryCode === 'PE' || countryCode === 'PER') return 'Peru';
  if (countryCode === 'BR' || countryCode === 'BRA') return 'Brazil';
  
  // Check the mapping table
  return COUNTRY_MAPPING[countryCode] || countryCode;
};

// Filter users based on criteria
export const filterUsers = (
  users: User[],
  filters: {
    countries?: string[];
    cities?: string[];
    agencies?: string[];
    roles?: string[];
    status?: string[];
    isLeader?: boolean | null;
    dateRange?: { start: Date | null; end: Date | null };
    searchTerm?: string;
  }
): User[] => {
  return users.filter(user => {
    // Country filter
    if (filters.countries && filters.countries.length > 0) {
      const normalizedCountry = normalizeCountry(user.country_code);
      if (!filters.countries.includes(normalizedCountry)) return false;
    }
    
    // City filter
    if (filters.cities && filters.cities.length > 0) {
      if (!filters.cities.includes(user.city)) return false;
    }
    
    // Agency filter
    if (filters.agencies && filters.agencies.length > 0) {
      if (!filters.agencies.includes(user.agencyId)) return false;
    }
    
    // Role filter
    if (filters.roles && filters.roles.length > 0) {
      if (!filters.roles.includes(user.role)) return false;
    }
    
    // Status filter
    if (filters.status && filters.status.length > 0) {
      if (!filters.status.includes(user.status)) return false;
    }
    
    // Leader filter
    if (filters.isLeader !== null && filters.isLeader !== undefined) {
      if (user.is_leader !== filters.isLeader) return false;
    }
    
    // Date range filter (registered_at)
    if (filters.dateRange?.start || filters.dateRange?.end) {
      const userDate = new Date(user.registered_at);
      if (filters.dateRange.start && userDate < filters.dateRange.start) return false;
      if (filters.dateRange.end && userDate > filters.dateRange.end) return false;
    }
    
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const searchableFields = [
        user.first_name,
        user.last_name,
        user.email,
        user.position,
        user.occupation,
        user.city,
        normalizeCountry(user.country_code)
      ];
      
      if (!searchableFields.some(field => 
        field?.toLowerCase().includes(searchLower)
      )) return false;
    }
    
    return true;
  });
};

// Group users by field
export const groupUsersBy = (users: User[], field: keyof User): Record<string, User[]> => {
  return users.reduce((groups, user) => {
    const value = String(user[field] || 'Unknown');
    if (!groups[value]) {
      groups[value] = [];
    }
    groups[value].push(user);
    return groups;
  }, {} as Record<string, User[]>);
};

// Calculate statistics for numeric fields
export const calculateStats = (values: number[]): {
  min: number;
  max: number;
  average: number;
  median: number;
} => {
  if (values.length === 0) {
    return { min: 0, max: 0, average: 0, median: 0 };
  }
  
  const sorted = [...values].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const average = values.reduce((sum, val) => sum + val, 0) / values.length;
  
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
  
  return { min, max, average, median };
};

// Format currency
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format date
export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(dateObj);
};

// Format percentage
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

// Get color for charts
export const getChartColor = (index: number): string => {
  const colors = [
    '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00',
    '#0088fe', '#00c49f', '#ffbb28', '#ff8042', '#8884d8'
  ];
  return colors[index % colors.length];
};

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Generate time series data for the last N months
export const generateTimeSeriesData = (
  users: User[],
  months: number = 12
): Array<{ date: string; users: number }> => {
  const data: Array<{ date: string; users: number }> = [];
  const now = new Date();
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    
    const usersInMonth = users.filter(user => {
      const userDate = new Date(user.registered_at);
      return userDate >= date && userDate < nextMonth;
    }).length;
    
    data.push({
      date: date.toISOString().slice(0, 7), // YYYY-MM format
      users: usersInMonth
    });
  }
  
  return data;
};
