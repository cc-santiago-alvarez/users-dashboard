// User interface based on Google Sheets structure
export interface User {
  _Id: string;
  address: string;
  avatar: string;
  base_salary: number;
  birthday_date: string;
  city: string;
  country_code: string;
  dpto: string;
  email: string;
  first_name: string;
  has_avatar: boolean;
  id: string;
  interests: string;
  is_leader: boolean;
  last_name: string;
  occupation: string;
  phone: string;
  position: string;
  registered_at: string;
  role: string;
  status: string;
  team_name: string;
  updated_at: string;
  createdAt: string;
  agencyId: string;
  avatar_url: string;
  about_me: string;
  balanceDepositAuthorization: boolean;
  balanceLogged: boolean;
  rolesIds: string[];
  storeAdmin: boolean;
  adminCommunication: boolean;
  isOnline: boolean;
  adminLibrary: boolean;
  adminBalance: boolean;
  adminBlooming: boolean;
  adminQuestLink: boolean;
  adminLeaderboard: boolean;
  adminMarket: boolean;
  limit_to_buy: number;
  adminCDI: boolean;
  rrhh_areaId: string;
  originalAgencyId: string;
  rrhh_headquarterId: string;
  rrhh_jobPositionId: string;
  date_of_entry: string;
  bonoPlus: boolean;
  disabledMarket: boolean;
}

// Agency interface based on Google Sheets structure
export interface Agency {
  _id: string;
  name: string;
  countryCode: string;
  address: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
  isRemove: boolean;
  floors: number;
  currencyIds: string[];
  balanceModule: boolean;
  balanceConfig: {
    balanceAccountSufix: string;
  };
  main: boolean;
  allowPostsByUsers: boolean;
  external: boolean;
  currencyId: string;
}

// Filter interfaces
export interface DashboardFilters {
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  countries: string[];
  cities: string[];
  agencies: string[];
  roles: string[];
  status: string[];
  isLeader: boolean | null;
  searchTerm: string;
}

// KPI interfaces
export interface KPIData {
  totalActiveUsers: number;
  totalInactiveUsers: number;
  totalActiveAgencies: number;
  adoptionRate: number;
  leaderRatio: number;
  averageSalary: number;
  monthlyGrowth: number;
}

// Chart data interfaces
export interface ChartDataPoint {
  name: string;
  value: number;
  fill?: string;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  users?: number;
}

export interface BarChartData {
  name: string;
  value: number;
  fill?: string;
}

export interface PieChartData {
  name: string;
  value: number;
  fill?: string;
}

// Table interfaces
export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: User) => any;
}

// Data loading states
export interface DataState {
  users: User[];
  agencies: Agency[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

// Utility types
export type SortDirection = 'asc' | 'desc';
export type Theme = 'light' | 'dark';

// Admin permissions type
export interface AdminPermissions {
  storeAdmin: boolean;
  adminCommunication: boolean;
  adminLibrary: boolean;
  adminBalance: boolean;
  adminBlooming: boolean;
  adminQuestLink: boolean;
  adminLeaderboard: boolean;
  adminMarket: boolean;
  adminCDI: boolean;
}

// Country mapping for normalization
export interface CountryMapping {
  [key: string]: string;
}

// Age and tenure calculations
export interface CalculatedMetrics {
  age: number;
  tenure: number; // in years
  profileCompleteness: number; // percentage
}
