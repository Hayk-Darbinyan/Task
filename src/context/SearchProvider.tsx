import { useState, useEffect, type ReactNode } from "react";
import type { Card } from "@/types/Card";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchPosts } from "@/api/Posts";
import { SearchContext } from "./SearchContext";

interface SearchProviderProps {
  children: ReactNode;
}

export const SearchProvider: React.FC<SearchProviderProps> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState(() =>
    typeof window !== "undefined"
      ? localStorage.getItem("searchQuery") || ""
      : ""
  );

  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [posts, setPosts] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("searchQuery", searchQuery);
    }
  }, [searchQuery]);

  const loadPosts = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await fetchPosts();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const filteredPosts = posts.filter(
    (post) =>
      post.title?.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      post.text?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  const contextValue = {
    searchQuery,
    setSearchQuery,
    posts,
    filteredPosts,
    loading,
    error,
    refetch: loadPosts,
  };

  return (
    <SearchContext.Provider value={contextValue}>
      {children}
    </SearchContext.Provider>
  );
};
