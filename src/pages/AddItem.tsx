import { useEffect } from 'react';
import { Box } from '@mui/material';
import AddItemHeader from '../features/addItem/components/AddItemHeader';
import AddItemForm from '../features/addItem/components/AddItemForm/AddItemForm';
import { useCategories } from '../hooks/useCategories';
import { useInventory } from '../hooks/useInventory';

export default function AddItem() {
  const { categories, fetchCategories, isLoading: categoriesLoading } = useCategories();
  const { addItem, isLoading: itemLoading } = useInventory();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
      <AddItemHeader />
      <AddItemForm
        onAddItem={addItem}
        categories={categories}
        isLoading={categoriesLoading || itemLoading}
      />
    </Box>
  );
}
