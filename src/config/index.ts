// Configuration for the dashboard
export const CONFIG = {
  // Google Sheets configuration
  GOOGLE_SHEETS: {
    // Set to false to always use sample data
    ENABLED: true,
    
    // Google Sheets URLs - Working URLs for the provided sheet
    USERS_CSV_URL: 'https://docs.google.com/spreadsheets/d/1WfsC8KRAU9ZOKiiqz0EoxDaXmjIlRWw4pU4Nf3t-WY0/export?format=csv',
    // Note: Agencies will be auto-generated from unique agencyIds in users data
    AGENCIES_CSV_URL: 'https://docs.google.com/spreadsheets/d/1WfsC8KRAU9ZOKiiqz0EoxDaXmjIlRWw4pU4Nf3t-WY0/export?format=csv',
    
    // Alternative URLs for different sheet IDs
    // USERS_CSV_URL: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv&gid=0',
    // AGENCIES_CSV_URL: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv&gid=1',
  },
  
  // Sample data configuration
  SAMPLE_DATA: {
    // Set to true to always use sample data
    FORCE_SAMPLE_DATA: false,
  },
  
  // Dashboard configuration
  DASHBOARD: {
    REFRESH_INTERVAL: 300000, // 5 minutes in milliseconds
    MAX_CHART_ITEMS: 10, // Maximum items to show in charts
    DEFAULT_DATE_RANGE_DAYS: 365, // Default date range for filters
  }
};

// Helper function to check if we should use sample data
export const shouldUseSampleData = (): boolean => {
  return CONFIG.SAMPLE_DATA.FORCE_SAMPLE_DATA || !CONFIG.GOOGLE_SHEETS.ENABLED;
};

// Helper function to get the correct URLs
export const getGoogleSheetsUrls = () => {
  return {
    users: CONFIG.GOOGLE_SHEETS.USERS_CSV_URL,
    agencies: CONFIG.GOOGLE_SHEETS.AGENCIES_CSV_URL,
  };
};
