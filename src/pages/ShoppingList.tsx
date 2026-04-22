import { Box } from '@mui/material';
import ShoppingListHeader from '../features/shoppingList/components/ShoppingListHeader';
import ShoppingProgressCard from '../features/shoppingList/components/ShoppingProgressCard';
import ShoppingListActions from '../features/shoppingList/components/ShoppingListActions';
import ShoppingListItems from '../features/shoppingList/components/ShoppingListItems/ShoppingListItems';

export default function ShoppingList() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <ShoppingListHeader />
      <Box sx={{ maxWidth: '1024px', width: '100%', mx: 'auto' }}>
        <ShoppingProgressCard />
        <ShoppingListActions />
        <ShoppingListItems />
      </Box>
    </Box>
  );
}
