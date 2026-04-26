import { useState, useCallback } from 'react';
import axiosClient from '../lib/axios';
import { HistoryResponse } from '../features/inventory/types';
import { useUI } from '../context/UIContext';

export const useHistory = () => {
  const [historyResult, setHistoryResult] = useState<HistoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useUI();

  const fetchHistory = useCallback(async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    try {
      const response = await axiosClient.get<HistoryResponse>('/api/v1/history?timeline=today&search=milk', {
        headers: { 'x-mock-response-name': 'history-details-all' }
      });
      const historyData = (response as any);
      setHistoryResult({
        data: historyData.data || [],
        filters: historyData.filters || {},
        meta: historyData.meta || {}
      });
    } catch (error: any) {
      showToast('Failed to load history', 'error');
    } finally {
      if (!quiet) setIsLoading(false);
    }
  }, [setIsLoading, showToast]);

  return {
    historyResult,
    isLoading,
    fetchHistory
  };
};
