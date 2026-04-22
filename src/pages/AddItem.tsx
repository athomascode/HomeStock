import { Box } from '@mui/material';
import AddItemHeader from '../features/addItem/components/AddItemHeader';
import AddItemForm from '../features/addItem/components/AddItemForm/AddItemForm';

export default function AddItem() {
  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
      <AddItemHeader />
      <AddItemForm />
    </Box>
  );
}
