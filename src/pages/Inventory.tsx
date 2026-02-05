import { Box, Typography } from '@mui/material';
import InventoryGrid from '../features/inventory/components/InventoryGrid';
import { useState } from 'react';
import { mockInventory } from '../services/mockInventory';

export default function Inventory() {
  const [items] = useState(mockInventory);
  return (
    <Box sx={{ width: "100%", maxWidth: 1200 }}>
      <Typography variant="h5" fontWeight={600} mb={3} py={2}>
        My Inventory
      </Typography>
      <InventoryGrid items={items} />
    </Box>
  );
}
