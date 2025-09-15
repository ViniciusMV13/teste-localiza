import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

interface SearchContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  executeSearch: () => void;
  searchResults: string;
  setSearchResults: (results: string) => void;
}

export const SearchContext = createContext<SearchContextType | undefined>(undefined);

interface SearchProviderProps {
  children: ReactNode;
}

export const SearchProvider = ({ children }: SearchProviderProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState('');

  const executeSearch = () => {
    setSearchResults(searchTerm);
  };

  return (
    <SearchContext.Provider value={{
      searchTerm,
      setSearchTerm,
      executeSearch,
      searchResults,
      setSearchResults,
    }}>
      {children}
    </SearchContext.Provider>
  );
};


