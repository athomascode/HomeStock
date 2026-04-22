import { Box } from '@mui/material';
import { AddCircle as AddCircleIcon } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import FlexBetween from '../../../components/ui/FlexBetween';
import SearchInput from '../../../components/ui/SearchInput';
import PrimaryButton from '../../../components/ui/PrimaryButton';

export default function ShoppingListHeader() {
  return (
    <FlexBetween sx={{ flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 4, width: '100%', alignItems: 'center' }}>
      <Box sx={{ position: 'relative', flex: 1, width: '100%' }}>
        <SearchInput placeholder="Search shopping list..." />
      </Box>
      <PrimaryButton
          component={RouterLink}
          to="/addItem"
          startIcon={<AddCircleIcon />}
          sx={{ width: { xs: '100%', md: 'auto' } }}
      >
          Add Item
      </PrimaryButton>
    </FlexBetween>
  );
}
