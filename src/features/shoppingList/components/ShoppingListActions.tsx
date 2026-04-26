import { Box, Button, Divider, Snackbar, Alert } from '@mui/material';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { useState } from 'react';

interface ShoppingListActionsProps {
  onClear: () => Promise<void>;
}

export default function ShoppingListActions({ onClear }: ShoppingListActionsProps) {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{open: boolean, msg: string, severity: 'success' | 'error'}>({ open: false, msg: '', severity: 'success' });

  const handleClear = async () => {
    setLoading(true);
    try {
      await onClear();
      setToast({ open: true, msg: 'Shopping list cleared successfully!', severity: 'success' });
    } catch (err: any) {
      setToast({ open: true, msg: err.response?.data?.error?.message || 'Failed to clear shopping list', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Snackbar open={toast.open} autoHideDuration={6000} onClose={() => setToast(prev => ({ ...prev, open: false }))} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={() => setToast(prev => ({ ...prev, open: false }))} severity={toast.severity} sx={{ width: '100%' }}>
          {toast.msg}
        </Alert>
      </Snackbar>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
         <Button
          startIcon={<DoneAllIcon />}
          onClick={handleClear}
          disabled={loading}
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
