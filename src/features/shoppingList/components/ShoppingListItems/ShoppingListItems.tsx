import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ExpandContentIcon from '@mui/icons-material/OpenInFull';

interface ShoppingListItemsProps {
  items: any[];
  onUpdate: (id: string, updatedItem: any) => Promise<void>;
}

export default function ShoppingListItems({ items, onUpdate }: ShoppingListItemsProps) {
  const commonInputSx = {
    bgcolor: '#F5F5F5', // neutral-light
    border: 'none',
    borderRadius: 2,
    '& fieldset': { border: 'none' },
    '& .MuiInputBase-input': {
      px: 2,
      py: 1.25,
      fontSize: '0.875rem',
      color: '#0f172a'
    },
    '&.Mui-focused': {
      boxShadow: '0 0 0 2px rgba(31, 173, 78, 0.2)'
    },
    transition: 'all 0.2s ease',
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {items.map((item) => (
        <Box key={item.id} className="hover-shadow" sx={{
          bgcolor: 'background.paper',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          transition: 'all 0.2s ease'
        }}>
          <Checkbox
            checked={item.isPurchased || false}
            onChange={async (e) => {
              const checked = e.target.checked;
              try {
                await onUpdate(item.id || item.uid, { ...item, isPurchased: checked });
              } catch (err) { }
            }}
            sx={{ color: 'divider', '&.Mui-checked': { color: 'primary.main' } }}
          />

          <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'warning.light', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, opacity: 0.2 }} />
          <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ml: -8 }}>
            <Inventory2Icon sx={{ color: 'warning.main', fontSize: 24 }} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="subtitle1" fontWeight={600} color="text.primary" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.itemName}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.5 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {item.unit ? `Unit: ${item.unit}` : ''}
              </Typography>
            </Box>
          </Box>

          {/* Quantity Adjuster */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, gap: 0.5 }}>
            <Typography variant="caption" sx={{ fontSize: '0.625rem', fontWeight: 600, color: 'text.disabled', textTransform: 'uppercase' }}>
              Qty
            </Typography>
            <TextField
              type="number"
              value={item.quantity || 0}
              onChange={async (e) => {
                const qty = Math.max(0, Number(e.target.value));
                try {
                  await onUpdate(item.id || item.uid, { ...item, quantity: qty });
                } catch (err) { }
              }}
              size="small"
              variant="outlined"
              inputProps={{ min: 0, style: { padding: '2px 0', textAlign: 'center', fontWeight: 'bold' } }}
              sx={{ width: 40, '& fieldset': { borderColor: 'divider' }, '& .MuiInputBase-root': { height: 24, fontSize: '0.75rem', bgcolor: 'background.default' } }}
            />
          </Box>
        </Box>
      ))}

      {/* Quick Add Row */}
      <Box sx={{
        bgcolor: 'background.default',
        opacity: 0.8,
        borderRadius: 2,
        border: '2px dashed',
        borderColor: 'divider',
        p: 1.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 1
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 1, opacity: 0.2 }}>
            <Box sx={{ width: 20, height: 20, borderRadius: 1, border: '2px solid', borderColor: 'text.secondary' }} />
          </Box>

          <Box sx={{ flex: 1, display: 'flex', gap: 1.5, flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField
              fullWidth
              placeholder="Item Name..."
              variant="outlined"
              sx={{ ...commonInputSx, '& .MuiInputBase-input': { py: 1.25, px: 2, fontSize: '0.875rem' }, bgcolor: 'background.paper', flex: 1 }}
            />
            <TextField
              type="number"
              placeholder="Qty"
              defaultValue={1}
              variant="outlined"
              inputProps={{ min: 1 }}
              sx={{ ...commonInputSx, '& .MuiInputBase-input': { py: 1.25, px: 1.5, fontSize: '0.875rem' }, bgcolor: 'background.paper', width: { xs: '100%', sm: '96px' } }}
            />
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddCircleIcon />}
              sx={{
                px: 3,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: 'none',
                whiteSpace: 'nowrap',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
              }}
            >
              Add to List
            </Button>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 1 }}>
          <Button
            startIcon={<ExpandContentIcon sx={{ fontSize: '1rem' }} />}
            size="small"
            sx={{
              textTransform: 'none',
              color: 'text.disabled',
              fontSize: '0.6875rem',
              fontWeight: 500,
              p: 0,
              minWidth: 'auto',
              '&:hover': { bgcolor: 'transparent', color: 'primary.main' }
            }}
          >
            Add details (Min Qty, Expiry, Notes)
          </Button>
        </Box>
      </Box>

    </Box>
  );
}
