import { Box } from '@mui/material';
import InventoryHeader from '../features/inventory/components/InventoryHeader';
import InventoryStats from '../features/inventory/components/InventoryStats';
import InventoryControls from '../features/inventory/components/InventoryControls';
import InventoryGrid from '../features/inventory/components/InventoryGrid/InventoryGrid';
import InventoryPagination from '../features/inventory/components/InventoryPagination';
import { mockInventory } from '../services/mockInventory';

export default function Inventory() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <InventoryHeader />
      <InventoryStats />
      <InventoryControls />
      <InventoryGrid items={mockInventory} />
      <InventoryPagination />
    </Box>
  );
}
