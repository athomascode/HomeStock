import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  Chip,
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import BakeryDiningIcon from '@mui/icons-material/BakeryDining';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import SoapIcon from '@mui/icons-material/Wash';
import CountertopsIcon from '@mui/icons-material/Countertops';
import ExpandContentIcon from '@mui/icons-material/OpenInFull';

export default function ShoppingListItems() {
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
        
        {/* Item 1 */}
        <Box className="hover-shadow" sx={{ 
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
           <Checkbox sx={{ color: 'divider', '&.Mui-checked': { color: 'primary.main' } }} />
           <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'error.light', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, opacity: 0.2 }}>
              {/* Visual hack since we can't easily tint background without altering icon colors, simulating Tailwind bg-red-50 text-red-600 */}
           </Box>
           <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ml: -8 }}>
              <BakeryDiningIcon sx={{ color: 'error.main', fontSize: 24 }} />
           </Box>

           <Box sx={{ flex: 1, minWidth: 0 }}>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
               <Typography variant="subtitle1" fontWeight={600} color="text.primary" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Organic Flour
               </Typography>
               <Chip label="Out of Stock" size="small" sx={{ bgcolor: '#fee2e2', color: '#b91c1c', fontWeight: 700, fontSize: '0.625rem', height: 20, letterSpacing: '0.05em', textTransform: 'uppercase' }} />
             </Box>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.5 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Inventory2Icon sx={{ fontSize: 14 }} /> Pantry
                </Typography>
                <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'divider' }} />
                <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  Min: 
                  <TextField 
                    type="number" 
                    defaultValue={5} 
                    size="small" 
                    variant="outlined" 
                    inputProps={{ min: 0, style: { padding: '2px 0', textAlign: 'center', fontWeight: 'bold' } }}
                    sx={{ width: 40, '& fieldset': { borderColor: 'divider' }, '& .MuiInputBase-root': { height: 24, fontSize: '0.75rem', bgcolor: 'background.default' } }} 
                  />
                </Typography>
             </Box>
           </Box>

           {/* Quantity Adjuster */}
           <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, gap: 0.5 }}>
              <Typography variant="caption" sx={{ fontSize: '0.625rem', fontWeight: 600, color: 'text.disabled', textTransform: 'uppercase' }}>
                Buy
              </Typography>
              <TextField 
                type="number" 
                defaultValue={2} 
                size="small" 
                variant="outlined" 
                inputProps={{ min: 0, style: { padding: '2px 0', textAlign: 'center', fontWeight: 'bold' } }}
                sx={{ width: 40, '& fieldset': { borderColor: 'divider' }, '& .MuiInputBase-root': { height: 24, fontSize: '0.75rem', bgcolor: 'background.default' } }} 
              />
           </Box>
        </Box>

        {/* Item 2 */}
        <Box className="hover-shadow" sx={{ 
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
           <Checkbox sx={{ color: 'divider', '&.Mui-checked': { color: 'primary.main' } }} />
           
           <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'warning.light', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, opacity: 0.2 }}>
           </Box>
           <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ml: -8 }}>
              <SoapIcon sx={{ color: 'warning.main', fontSize: 24 }} />
           </Box>

           <Box sx={{ flex: 1, minWidth: 0 }}>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
               <Typography variant="subtitle1" fontWeight={600} color="text.primary" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Dish Detergent
               </Typography>
               <Chip label="Low Stock" size="small" sx={{ bgcolor: '#fef3c7', color: '#b45309', fontWeight: 700, fontSize: '0.625rem', height: 20, letterSpacing: '0.05em', textTransform: 'uppercase' }} />
             </Box>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.5 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <CountertopsIcon sx={{ fontSize: 14 }} /> Kitchen
                </Typography>
                <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'divider' }} />
                <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  Min: 
                  <TextField 
                    type="number" 
                    defaultValue={2} 
                    size="small" 
                    variant="outlined" 
                    inputProps={{ min: 0, style: { padding: '2px 0', textAlign: 'center', fontWeight: 'bold' } }}
                    sx={{ width: 40, '& fieldset': { borderColor: 'divider' }, '& .MuiInputBase-root': { height: 24, fontSize: '0.75rem', bgcolor: 'background.default' } }} 
                  />
                </Typography>
             </Box>
           </Box>

           {/* Quantity Adjuster */}
           <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, gap: 0.5 }}>
              <Typography variant="caption" sx={{ fontSize: '0.625rem', fontWeight: 600, color: 'text.disabled', textTransform: 'uppercase' }}>
                Buy
              </Typography>
              <TextField 
                type="number" 
                defaultValue={1} 
                size="small" 
                variant="outlined" 
                inputProps={{ min: 0, style: { padding: '2px 0', textAlign: 'center', fontWeight: 'bold' } }}
                sx={{ width: 40, '& fieldset': { borderColor: 'divider' }, '& .MuiInputBase-root': { height: 24, fontSize: '0.75rem', bgcolor: 'background.default' } }} 
              />
           </Box>
        </Box>

        {/* Quick Add Row */}
        <Box sx={{ 
          bgcolor: 'background.default', // Approx slate-50/50 match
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
