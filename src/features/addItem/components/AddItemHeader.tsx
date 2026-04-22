import { Box, Typography, Breadcrumbs } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import InventoryIcon from '@mui/icons-material/Inventory';

export default function AddItemHeader() {
  return (
    <>
      <Breadcrumbs separator="/" aria-label="breadcrumb" sx={{ mb: 2, fontSize: '0.875rem' }}>
        <RouterLink to="/" style={{ textDecoration: 'none', color: '#1fad4e', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <InventoryIcon fontSize="inherit" sx={{ mr: 0.5 }} />
          Inventory
        </RouterLink>
        <Typography color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Add New Item
        </Typography>
      </Breadcrumbs>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '-0.025em', mb: 0.5, lineHeight: 1.2 }}>
          Add New Item
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Catalog your household essentials with ease.
        </Typography>
      </Box>
    </>
  );
}
