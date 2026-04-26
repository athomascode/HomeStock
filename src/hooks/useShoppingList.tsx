import { useState, useCallback } from 'react';
import axiosClient from '../lib/axios';
import { ShoppingItem } from '../features/inventory/types';
import { useUI } from '../context/UIContext';

export const useShoppingList = () => {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useUI();

  const fetchItems = useCallback(async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    try {
      const response = await axiosClient.get<ShoppingItem[]>('/api/v1/shoppinglist', {
        headers: { 'x-mock-response-name': 'shopping-items-all' }
      });
      const data = (response as any).data || response;
      setItems(Array.isArray(data) ? data : []);
    } catch (error: any) {
      showToast(error.message || 'Failed to load shopping list', 'error');
    } finally {
      if (!quiet) setIsLoading(false);
    }
  }, [setIsLoading, showToast]);

  const updateItem = async (id: string, payload: Partial<ShoppingItem>, quiet = false) => {
    if (!quiet) setIsLoading(true);
    
    // Optimistic update
    setItems(prev => prev.map(item => 
      ((item.id && item.id === id) || (item.uid && item.uid === id)) 
        ? { ...item, ...payload } 
        : item
    ));

    try {
      await axiosClient.put(`/api/v1/shoppinglist/${id}`, payload, {
        headers: { 'x-mock-response-name': 'update-shopping-item' }
      });
    } catch (error: any) {
      showToast(error.message || 'Failed to update shopping item', 'error');
      await fetchItems(true); // Revert on failure
    } finally {
      if (!quiet) setIsLoading(false);
    }
  };

  const clearList = async () => {
    setIsLoading(true);
    try {
      await axiosClient.delete('/api/v1/shoppinglist', {
        headers: { 'x-mock-response-name': 'clear-list' }
      });
      showToast('Shopping list cleared', 'success');
      await fetchItems(true);
    } catch (error: any) {
      showToast(error.message || 'Failed to clear shopping list', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    items,
    isLoading,
    fetchItems,
    updateItem,
    clearList
  };
};
