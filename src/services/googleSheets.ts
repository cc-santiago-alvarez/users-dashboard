import Papa from 'papaparse';
import { User, Agency, DataState } from '@/types';
import { sampleUsers, sampleAgencies } from '@/data/sampleData';
import { realAgencies } from '@/data/realAgencies';
import { CONFIG, shouldUseSampleData, getGoogleSheetsUrls } from '@/config';

// Get URLs from config
const { users: USERS_CSV_URL, agencies: AGENCIES_CSV_URL } = getGoogleSheetsUrls();

// Parse CSV data to User objects
const parseUserData = (csvData: any[]): User[] => {
  return csvData.map((row: any) => ({
    _Id: row._Id || '',
    address: row.address || '',
    avatar: row.avatar || '',
    base_salary: parseFloat(row.base_salary) || 0,
    birthday_date: row.birthday_date || '',
    city: (() => {
      let city = row.city || '';
      
      // Clean up city names - remove extra information in parentheses
      if (city.includes('(')) {
        city = city.split('(')[0].trim();
      }
      
      // Remove department codes if they appear after the city name
      if (city.includes(',')) {
        city = city.split(',')[0].trim();
      }
      
      // Capitalize first letter of each word
      city = city.toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      return city || 'Sin ciudad';
    })(),
    country_code: (() => {
      const countryCode = row.country_code || row.counrty_code || '';
      
      // Normalize country codes
      if (countryCode === 'CO' || countryCode === 'COL' || countryCode === 'Colombia') {
        return 'Colombia';
      }
      if (countryCode === 'US' || countryCode === 'USA' || countryCode === 'United States') {
        return 'United States';
      }
      if (countryCode === 'MX' || countryCode === 'MEX' || countryCode === 'Mexico') {
        return 'Mexico';
      }
      
      // Return the original value if no normalization applies
      return countryCode || 'Unknown';
    })(),
    dpto: row.dpto || '',
    email: row.email || '',
    first_name: row.first_name || '',
    has_avatar: row.has_avatar === 'TRUE' || row.has_avatar === true || row.has_avatar === 'true',
    id: row.id || '',
    interests: row.interests || '',
    is_leader: row.is_leader === 'TRUE' || row.is_leader === true || row.is_leader === 'true',
    last_name: row.last_name || '',
    occupation: row.occupation || '',
    phone: row.phone || '',
    position: row.position || '',
    registered_at: row.registered_at || '',
    role: row.role || '',
    status: (() => {
      // Handle boolean values
      if (row.status === 'TRUE' || row.status === true || row.status === 'true') return 'active';
      if (row.status === 'FALSE' || row.status === false || row.status === 'false') return 'inactive';
      
      // Handle timestamp values (if status is a number/timestamp, consider it active)
      if (row.status && !isNaN(Number(row.status))) return 'active';
      
      // Handle empty or null values
      if (!row.status || row.status === '') return 'active';
      
      // Handle string values
      if (typeof row.status === 'string') {
        const lowerStatus = row.status.toLowerCase();
        if (lowerStatus.includes('active')) return 'active';
        if (lowerStatus.includes('inactive')) return 'inactive';
      }
      
      // Default to active
      return 'active';
    })(),
    team_name: row.team_name || '',
    updated_at: row.updated_at || '',
    createdAt: row.createdAt || '',
    agencyId: row.agencyId || '',
    avatar_url: row.avatar_url || '',
    about_me: row.about_me || '',
    balanceDepositAuthorization: row.balanceDepositAuthorization === 'TRUE' || row.balanceDepositAuthorization === true || row.balanceDepositAuthorization === 'true',
    balanceLogged: row.balanceLogged === 'TRUE' || row.balanceLogged === true || row.balanceLogged === 'true',
    rolesIds: parseRolesIds(row),
    storeAdmin: row.storeAdmin === 'TRUE' || row.storeAdmin === true || row.storeAdmin === 'true',
    adminCommunication: row.adminCommunication === 'TRUE' || row.adminCommunication === true || row.adminCommunication === 'true',
    isOnline: row.isOnline === 'TRUE' || row.isOnline === true || row.isOnline === 'true',
    adminLibrary: row.adminLibrary === 'TRUE' || row.adminLibrary === true || row.adminLibrary === 'true',
    adminBalance: row.adminBalance === 'TRUE' || row.adminBalance === true || row.adminBalance === 'true',
    adminBlooming: row.adminBlooming === 'TRUE' || row.adminBlooming === true || row.adminBlooming === 'true',
    adminQuestLink: row.adminQuestLink === 'TRUE' || row.adminQuestLink === true || row.adminQuestLink === 'true',
    adminLeaderboard: row.adminLeaderboard === 'TRUE' || row.adminLeaderboard === true || row.adminLeaderboard === 'true',
    adminMarket: row.adminMarket === 'TRUE' || row.adminMarket === true || row.adminMarket === 'true',
    limit_to_buy: parseFloat(row.limit_to_buy) || 0,
    adminCDI: row.adminCDI === 'TRUE' || row.adminCDI === true || row.adminCDI === 'true',
    rrhh_areaId: row.rrhh_areaId || '',
    originalAgencyId: row.originalAgencyId || '',
    rrhh_headquarterId: row.rrhh_headquarterId || '',
    rrhh_jobPositionId: row.rrhh_jobPositionId || '',
    date_of_entry: row.date_of_entry || '',
    bonoPlus: row.bonoPlus === 'TRUE' || row.bonoPlus === true || row.bonoPlus === 'true',
    disabledMarket: row.disabledMarket === 'TRUE' || row.disabledMarket === true || row.disabledMarket === 'true',
  }));
};

// Parse rolesIds array from CSV
const parseRolesIds = (row: any): string[] => {
  const rolesIds: string[] = [];
  for (let i = 0; i <= 11; i++) {
    const key = `rolesIds[${i}]`;
    if (row[key] && row[key].trim() !== '') {
      rolesIds.push(row[key].trim());
    }
  }
  return rolesIds;
};

// Parse CSV data to Agency objects
const parseAgencyData = (csvData: any[]): Agency[] => {
  return csvData.map((row: any) => ({
    _id: row._id || '',
    name: row.name || '',
    countryCode: row.countryCode || '',
    address: row.address || '',
    phone: row.phone || '',
    createdAt: row.createdAt || '',
    updatedAt: row.updatedAt || '',
    isRemove: row.isRemove === 'true' || row.isRemove === true,
    floors: parseInt(row.floors) || 0,
    currencyIds: parseCurrencyIds(row),
    balanceModule: row.balanceModule === 'true' || row.balanceModule === true,
    balanceConfig: {
      balanceAccountSufix: row['balanceConfig.balanceAccountSufix'] || '',
    },
    main: row.main === 'true' || row.main === true,
    allowPostsByUsers: row.allowPostsByUsers === 'true' || row.allowPostsByUsers === true,
    external: row.external === 'true' || row.external === true,
    currencyId: row.currencyId || '',
  }));
};

// Parse currencyIds array from CSV
const parseCurrencyIds = (row: any): string[] => {
  const currencyIds: string[] = [];
  for (let i = 0; i <= 2; i++) {
    const key = `currencyIds[${i}]`;
    if (row[key] && row[key].trim() !== '') {
      currencyIds.push(row[key].trim());
    }
  }
  return currencyIds;
};

// Fetch CSV data from URL
const fetchCSVData = async (url: string): Promise<any[]> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results: any) => {
          if (results.errors.length > 0) {
            console.warn('CSV parsing errors:', results.errors);
          }
          resolve(results.data);
        },
        error: (error: any) => {
          reject(error);
        }
      });
    });
  } catch (error) {
    console.error('Error fetching CSV data:', error);
    throw error;
  }
};

// Main function to fetch all data
export const fetchAllData = async (): Promise<DataState> => {
  try {
    // Check if we should force sample data
    if (shouldUseSampleData()) {
      console.log('Using sample data (forced by configuration)');
      const activeUsers = sampleUsers.filter(user => user.status !== 'inactive');
      const activeAgencies = realAgencies.filter(agency => !agency.isRemove);
      
      return {
        users: activeUsers,
        agencies: activeAgencies,
        loading: false,
        error: null,
        lastUpdated: new Date()
      };
    }

    console.log('Fetching data from Google Sheets...');
    
    // Try to fetch from Google Sheets first
    try {
      const [usersData, agenciesData] = await Promise.all([
        fetchCSVData(USERS_CSV_URL),
        fetchCSVData(AGENCIES_CSV_URL)
      ]);
      
      console.log(`Fetched ${usersData.length} users from Google Sheets, using real agencies data`);
      
      // Debug: Log first few rows to see the data structure (remove in production)
      console.log('Sample CSV data (first 3 rows):', usersData.slice(0, 3));
      
      // Parse the data
      const users = parseUserData(usersData);
      
      // Log status distribution for debugging
      const statusCounts = users.reduce((acc, user) => {
        acc[user.status] = (acc[user.status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      console.log('User status distribution:', statusCounts);
      
      // Log city distribution for debugging
      const cityCounts = users.reduce((acc, user) => {
        const city = user.city || 'Sin ciudad';
        acc[city] = (acc[city] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      console.log('City distribution (top 10):', Object.entries(cityCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10));
      
      // Use real agencies data instead of generating them
      console.log(`Using ${realAgencies.length} real agencies from data`);
      
      // Filter out removed records
      const activeUsers = users.filter(user => user.status !== 'inactive');
      const activeAgencies = realAgencies.filter(agency => !agency.isRemove);
      
      console.log(`Active records: ${activeUsers.length} users, ${activeAgencies.length} agencies`);
      
      return {
        users: activeUsers,
        agencies: activeAgencies,
        loading: false,
        error: null,
        lastUpdated: new Date()
      };
    } catch (sheetsError) {
      console.warn('Could not fetch from Google Sheets, using sample data:', sheetsError);
      
      // Use sample data as fallback
      const activeUsers = sampleUsers.filter(user => user.status !== 'inactive');
      const activeAgencies = realAgencies.filter(agency => !agency.isRemove);
      
      console.log(`Using sample data: ${activeUsers.length} users, ${activeAgencies.length} agencies`);
      
      return {
        users: activeUsers,
        agencies: activeAgencies,
        loading: false,
        error: `Google Sheets not accessible: ${sheetsError instanceof Error ? sheetsError.message : 'Unknown error'}. Using sample data.`,
        lastUpdated: new Date()
      };
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      users: [],
      agencies: [],
      loading: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      lastUpdated: null
    };
  }
};

// Test connection to Google Sheets
export const testConnection = async (): Promise<boolean> => {
  try {
    const response = await fetch(USERS_CSV_URL, { method: 'HEAD' });
    return response.ok;
  } catch (error) {
    console.error('Connection test failed:', error);
    return false;
  }
};

// Get unique values for filters
export const getFilterOptions = (users: User[], agencies: Agency[]) => {
  const countries = [...new Set(users.map(u => u.country_code).filter(Boolean))];
  const cities = [...new Set(users.map(u => u.city).filter(Boolean))];
  const agencyNames = agencies.map(a => ({ id: a._id, name: a.name }));
  const roles = [...new Set(users.map(u => u.role).filter(Boolean))];
  const statuses = [...new Set(users.map(u => u.status).filter(Boolean))];
  
  return {
    countries,
    cities,
    agencies: agencyNames,
    roles,
    statuses
  };
};
