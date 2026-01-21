import { useState, useEffect } from 'react';
import { getInquiries, getInquiryStats } from '../services/inquiryService';
import type { Inquiry, InquiryStats, InquiryFilters } from '../types';

export const useInquiries = (filters?: InquiryFilters) => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [stats, setStats] = useState<InquiryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError(null);
      const [inquiriesData, statsData] = await Promise.all([
        getInquiries(filters),
        getInquiryStats()
      ]);
      setInquiries(inquiriesData);
      setStats(statsData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [filters?.cakeId, filters?.startDate, filters?.endDate]);

  return { inquiries, stats, loading, error, refetch: fetchInquiries };
};
