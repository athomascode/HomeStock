import { Box } from '@mui/material';
import { useEffect } from 'react';
import InventoryHeader from '../features/inventory/components/InventoryHeader';
import InventoryStats from '../features/inventory/components/InventoryStats';
import InventoryControls from '../features/inventory/components/InventoryControls';
import InventoryGrid from '../features/inventory/components/InventoryGrid/InventoryGrid';
import InventoryPagination from '../features/inventory/components/InventoryPagination';
import { useInventory } from '../hooks/useInventory';
import { CircularProgress } from '@mui/material';

export default function Inventory() {
  const { items, isLoading, fetchItems, deleteItem, updateItem } = useInventory();

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  if (isLoading && items.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const handleDelete = async (uid: string) => {
    await deleteItem(uid);
  };

  const handleUpdate = async (uid: string, quantity: number) => {
    await updateItem(uid, { quantity }, false);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <InventoryHeader />
      <InventoryStats />
      <InventoryControls />
      <InventoryGrid items={items} onDelete={handleDelete} onUpdate={handleUpdate} />
      <InventoryPagination />
    </Box>
  );
}
