import { useState, useCallback } from 'react';
import axiosClient from '../lib/axios';
import { Category } from '../features/inventory/types';
import { useUI } from '../context/UIContext';

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useUI();

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axiosClient.get<Category[]>('/api/v1/category', {
        headers: { 'x-mock-response-name': 'category-all' }
      });
      const data = (response as any).data || response;
      setCategories(Array.isArray(data) ? data : []);
    } catch (error: any) {
      showToast('Failed to load categories', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  return {
    categories,
    isLoading,
    fetchCategories
  };
};
