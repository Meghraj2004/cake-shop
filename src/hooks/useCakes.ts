import { useState, useEffect } from 'react';
import { getCakes } from '../services/cakeService';
import type { Cake, CakeFilters } from '../types';

export const useCakes = (filters?: CakeFilters) => {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCakes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCakes(filters);
      setCakes(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch cakes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCakes();
  }, [filters?.category, filters?.isAvailable, filters?.searchTerm]);

  return { cakes, loading, error, refetch: fetchCakes };
};
