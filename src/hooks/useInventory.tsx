import { useState, useCallback } from 'react';
import axiosClient from '../lib/axios';
import { InventoryItem } from '../features/inventory/types';
import { useUI } from '../context/UIContext';

export const useInventory = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useUI();

  const fetchItems = useCallback(async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    try {
      const response = await axiosClient.get<InventoryItem[]>('/api/v1/items', {
        headers: { 'x-mock-response-name': 'items-all' }
      });
      // Axios client should already return data if interceptor is configured for response.data
      // but let's be safe if user reverted that too.
      const data = (response as any).data || response;
      setItems(Array.isArray(data) ? data : []);
    } catch (error: any) {
      showToast(error.message || 'Failed to load inventory', 'error');
    } finally {
      if (!quiet) setIsLoading(false);
    }
  }, [setIsLoading, showToast]);

  const addItem = async (payload: Omit<InventoryItem, 'uid'>) => {
    setIsLoading(true);
    try {
      await axiosClient.post('/api/v1/items', payload, {
        headers: { 'x-mock-response-name': 'add-item' }
      });
      showToast('Item added successfully!', 'success');
    } catch (error: any) {
      showToast(error.message || 'Failed to add item', 'error');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateItem = async (uid: string, payload: Partial<InventoryItem>, quiet = false) => {
    if (!quiet) setIsLoading(true);

    // Optimistic update
    setItems(prev => prev.map(item => item.uid === uid ? { ...item, ...payload } : item));

    try {
      await axiosClient.put(`/api/v1/items/${uid}`, payload, {
        headers: { 'x-mock-response-name': 'update-item' }
      });
      if (!quiet) showToast('Item updated', 'success');
    } catch (error: any) {
      showToast(error.message || 'Failed to update item', 'error');
      await fetchItems(true); // Revert on failure
    } finally {
      if (!quiet) setIsLoading(false);
    }
  };

  const deleteItem = async (uid: string) => {
    setIsLoading(true);
    try {
      await axiosClient.delete(`/api/v1/items/${uid}`, {
        headers: { 'x-mock-response-name': 'delete-item' }
      });
      showToast('Item deleted', 'success');
      await fetchItems(true);
    } catch (error: any) {
      showToast(error.message || 'Failed to delete item', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    items,
    isLoading,
    fetchItems,
    addItem,
    updateItem,
    deleteItem
  };
};
