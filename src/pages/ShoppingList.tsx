import { Box } from '@mui/material';
import { useEffect } from 'react';
import ShoppingListHeader from '../features/shoppingList/components/ShoppingListHeader';
import ShoppingListActions from '../features/shoppingList/components/ShoppingListActions';
import ShoppingListItems from '../features/shoppingList/components/ShoppingListItems/ShoppingListItems';
import { useShoppingList } from '../hooks/useShoppingList';

export default function ShoppingList() {
  const { items, fetchItems, clearList, updateItem } = useShoppingList();

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleClear = async () => {
    await clearList();
  };

  const handleUpdate = async (id: string, updatedItem: any) => {
    await updateItem(id, updatedItem, false);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <ShoppingListHeader />
      <Box sx={{ maxWidth: '1024px', width: '100%', mx: 'auto' }}>
        <ShoppingListActions onClear={handleClear} />
        <ShoppingListItems items={items} onUpdate={handleUpdate} />
      </Box>
    </Box>
  );
}
