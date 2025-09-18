import { createContext } from "react";
import type { Card } from "@/types/Card";

interface SearchContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  posts: Card[];
  filteredPosts: Card[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const SearchContext = createContext<SearchContextType | undefined>(
  undefined
);
