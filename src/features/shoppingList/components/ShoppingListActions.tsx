import { Box, Button, Divider } from '@mui/material';
import DoneAllIcon from '@mui/icons-material/DoneAll';

export default function ShoppingListActions() {
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
         <Button
          startIcon={<DoneAllIcon />}
          sx={{
            px: 2,
            py: 1,
            bgcolor: 'rgba(31, 173, 78, 0.1)',
            color: 'primary.main',
            fontWeight: 700,
            borderRadius: 2,
            textTransform: 'none',
            '&:hover': { bgcolor: 'rgba(31, 173, 78, 0.2)' }
          }}
        >
          Clear Purchased Items
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4, alignItems: 'center' }}>
        <Button
          variant="outlined"
          size="small"
          sx={{
            borderRadius: 10,
            borderColor: '#ef4444', // red-500
            color: '#dc2626', // red-600
            bgcolor: '#fef2f2', // red-50
            opacity: 0.9,
            fontWeight: 600,
            borderWidth: 2,
            textTransform: 'none',
            px: 2,
            py: 0.5,
            '&:hover': { borderWidth: 2, bgcolor: '#fee2e2', opacity: 1 } // hover:bg-red-100
          }}
        >
          <Box sx={{ w: 8, h: 8, borderRadius: '50%', bgcolor: '#dc2626', mr: 1, width: 8, height: 8 }} />
          Out of Stock
        </Button>
        <Button
          variant="outlined"
          size="small"
          sx={{
            borderRadius: 10,
            borderColor: '#f59e0b', // amber-500
            color: '#d97706', // amber-600
            bgcolor: '#fffbeb', // amber-50
            fontWeight: 600,
            borderWidth: 2,
            textTransform: 'none',
            px: 2,
            py: 0.5,
            '&:hover': { borderWidth: 2, bgcolor: '#fef3c7' } // hover:bg-amber-100
          }}
        >
          <Box sx={{ w: 8, h: 8, borderRadius: '50%', bgcolor: '#d97706', mr: 1, width: 8, height: 8 }} />
          Low Stock
        </Button>

        <Divider orientation="vertical" flexItem sx={{ mx: 1, height: 32, alignSelf: 'center' }} />
        
        <Button size="small" sx={{ textTransform: 'none', color: 'text.secondary', fontWeight: 500, '&:hover': { color: 'text.primary', bgcolor: 'transparent' } }}>
          Clear filters
        </Button>
      </Box>
    </>
  );
}
