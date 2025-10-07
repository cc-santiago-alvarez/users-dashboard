import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, Agency, DataState, DashboardFilters } from '@/types';
import { fetchAllData } from '@/services/googleSheets';
import { filterUsers } from '@/utils';

// Action types
type DataAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_DATA'; payload: { users: User[]; agencies: Agency[] } }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_FILTERS'; payload: DashboardFilters }
  | { type: 'REFRESH_DATA' };

// State interface
interface DataContextState extends DataState {
  filteredUsers: User[];
  filters: DashboardFilters;
  dispatch: React.Dispatch<DataAction>;
  refreshData: () => Promise<void>;
}

// Initial state
const initialState: DataContextState = {
  users: [],
  agencies: [],
  filteredUsers: [],
  loading: true,
  error: null,
  lastUpdated: null,
  filters: {
    dateRange: { start: null, end: null },
    countries: [],
    cities: [],
    agencies: [],
    roles: [],
    status: [],
    isLeader: null,
    searchTerm: '',
  },
  dispatch: () => {},
  refreshData: async () => {},
};

// Reducer
const dataReducer = (
  state: DataContextState,
  action: DataAction
): DataContextState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_DATA':
      const filteredUsers = filterUsers(action.payload.users, state.filters);
      return {
        ...state,
        users: action.payload.users,
        agencies: action.payload.agencies,
        filteredUsers,
        loading: false,
        error: null,
        lastUpdated: new Date(),
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    
    case 'SET_FILTERS':
      const newFilteredUsers = filterUsers(state.users, action.payload);
      return {
        ...state,
        filters: action.payload,
        filteredUsers: newFilteredUsers,
      };
    
    case 'REFRESH_DATA':
      return { ...state, loading: true };
    
    default:
      return state;
  }
};

// Context
const DataContext = createContext<DataContextState>(initialState);

// Provider component
interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  // Fetch data function
  const refreshData = async () => {
    dispatch({ type: 'REFRESH_DATA' });
    try {
      const data = await fetchAllData();
      dispatch({ type: 'SET_DATA', payload: { users: data.users, agencies: data.agencies } });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'Failed to fetch data' 
      });
    }
  };

  // Load data on mount
  useEffect(() => {
    refreshData();
  }, []);

  // Update filtered users when filters change
  useEffect(() => {
    const filtered = filterUsers(state.users, state.filters);
    if (JSON.stringify(filtered) !== JSON.stringify(state.filteredUsers)) {
      dispatch({ 
        type: 'SET_DATA', 
        payload: { users: state.users, agencies: state.agencies } 
      });
    }
  }, [state.filters, state.users]);

  const contextValue: DataContextState = {
    ...state,
    dispatch,
    refreshData,
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};

// Hook to use the data context
export const useData = (): DataContextState => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// Hook to update filters
export const useFilters = () => {
  const { filters, dispatch } = useData();

  const updateFilters = (newFilters: Partial<DashboardFilters>) => {
    dispatch({
      type: 'SET_FILTERS',
      payload: { ...filters, ...newFilters }
    });
  };

  const clearFilters = () => {
    dispatch({
      type: 'SET_FILTERS',
      payload: {
        dateRange: { start: null, end: null },
        countries: [],
        cities: [],
        agencies: [],
        roles: [],
        status: [],
        isLeader: null,
        searchTerm: '',
      }
    });
  };

  return {
    filters,
    updateFilters,
    clearFilters,
  };
};
