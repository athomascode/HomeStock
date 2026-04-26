import { useState, useEffect, cloneElement } from 'react';
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  Grid,
  Tooltip,
  InputAdornment,
  Divider,
  CircularProgress
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import InventoryIcon from '@mui/icons-material/Inventory';
import LabelIcon from '@mui/icons-material/Label';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import EventIcon from '@mui/icons-material/Event';
import NotesIcon from '@mui/icons-material/Notes';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import FlexBetween from '../../../../components/ui/FlexBetween';
import { getCategoryConfig } from '../../../../utils/categoryHelpers';
import { Category } from '../../../../features/inventory/types';
interface AddItemFormProps {
  onAddItem: (payload: any) => Promise<void>;
  categories: Category[];
  isLoading: boolean;
}

export default function AddItemForm({ onAddItem, categories, isLoading }: AddItemFormProps) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    minquantity: '',
    unit: '',
    expirydate: '',
    notes: ''
  });

  const [category, setCategory] = useState('');

  useEffect(() => {
    if (categories.length > 0 && !category) {
      setCategory(categories[0].id);
    }
  }, [categories, category]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const selectedCategory = categories.find(c => c.id === category);
      const payload = {
        ...formData,
        category: selectedCategory ? selectedCategory.name : '',
        quantity: Number(formData.quantity),
        minquantity: Number(formData.minquantity)
      };
      await onAddItem(payload);
      setTimeout(() => navigate('/'), 1500);
    } catch (err: any) {
      // Error handled by parent/hook
    }
  };

  // Input styling common props
  const inputSx = {
    bgcolor: 'background.default',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 2, // lg
    '& fieldset': { border: 'none' },
    '& .MuiInputBase-input': {
      px: 2,
      py: 1.5, // matches py-3 tailwind mostly
    },
    '&:hover': { borderColor: 'primary.light' },
    '&.Mui-focused': {
      borderColor: 'primary.main',
      boxShadow: '0 0 0 2px rgba(31, 173, 78, 0.2)'
    },
    transition: 'all 0.2s ease',
  };

  return (
    <Box sx={{ maxWidth: '896px', width: '100%' }}>
      <Box sx={{
        bgcolor: 'background.paper',
        p: { xs: 3, md: 4 },
        borderRadius: 3, // xl
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Item Name */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Item Name
            </Typography>
            <TextField
              fullWidth
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Organic Almond Milk"
              variant="outlined"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LabelIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  sx: inputSx
                }
              }}
            />
          </Box>

          {/* Category */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Category
            </Typography>
            <Select
              fullWidth
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              variant="outlined"
              renderValue={(value) => {
                const selected: any = categories.find(c => c.id === value);
                return (
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {cloneElement(getCategoryConfig(selected?.name).icon, { sx: { mr: 1, my: -0.5, ...getCategoryConfig(selected?.name).icon.props.sx } })}
                    {selected ? selected.name : ''}
                  </Box>
                );
              }}
              sx={inputSx}
            >
              {categories.map((c: any) => (
                <MenuItem key={c.id} value={c.id}>
                  {cloneElement(getCategoryConfig(c.name).icon, { sx: { mr: 2, ...getCategoryConfig(c.name).icon.props.sx } })}
                  {c.name}
                </MenuItem>
              ))}
            </Select>
          </Box>

          {/* Quantity Row */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  Current Quantity
                </Typography>
                <TextField
                  fullWidth
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  placeholder="0"
                  variant="outlined"
                  slotProps={{
                    input: {
                      startAdornment: <InputAdornment position="start"><InventoryIcon sx={{ color: 'text.secondary' }} /></InputAdornment>,
                      sx: inputSx
                    }
                  }}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    Minimum Quantity
                  </Typography>
                  <Tooltip title="Receive a low-stock alert when quantity falls below this level." placement="top" arrow>
                    <InfoOutlinedIcon sx={{ fontSize: 18, color: 'text.disabled', cursor: 'help' }} />
                  </Tooltip>
                </Box>
                <TextField
                  fullWidth
                  type="number"
                  name="minquantity"
                  value={formData.minquantity}
                  onChange={handleChange}
                  required
                  placeholder="0"
                  variant="outlined"
                  slotProps={{
                    input: {
                      startAdornment: <InputAdornment position="start"><NotificationsActiveIcon sx={{ color: 'text.secondary' }} /></InputAdornment>,
                      sx: inputSx
                    }
                  }}
                />
              </Box>
            </Grid>
          </Grid>

          {/* Unit & Expiry Row */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <FlexBetween>
                  <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    Unit
                  </Typography>
                  <Typography variant="caption" sx={{ fontStyle: 'italic', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.disabled' }}>
                    Optional
                  </Typography>
                </FlexBetween>
                <TextField
                  fullWidth
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  placeholder="e.g. grams, boxes"
                  variant="outlined"
                  slotProps={{
                    input: {
                      startAdornment: <InputAdornment position="start"><SquareFootIcon sx={{ color: 'text.secondary' }} /></InputAdornment>,
                      sx: inputSx
                    }
                  }}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <FlexBetween>
                  <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    Expiry Date
                  </Typography>
                  <Typography variant="caption" sx={{ fontStyle: 'italic', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.disabled' }}>
                    Optional
                  </Typography>
                </FlexBetween>
                <TextField
                  fullWidth
                  name="expirydate"
                  value={formData.expirydate}
                  onChange={handleChange}
                  type="date"
                  variant="outlined"
                  slotProps={{
                    input: {
                      startAdornment: <InputAdornment position="start"><EventIcon sx={{ color: 'text.secondary' }} /></InputAdornment>,
                      sx: inputSx
                    }
                  }}
                />
              </Box>
            </Grid>
          </Grid>

          {/* Notes */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <FlexBetween>
              <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Notes
              </Typography>
              <Typography variant="caption" sx={{ fontStyle: 'italic', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.disabled' }}>
                Optional
              </Typography>
            </FlexBetween>
            <TextField
              fullWidth
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              multiline
              rows={4}
              placeholder="Add any additional details about this item..."
              variant="outlined"
              slotProps={{
                input: {
                  startAdornment: <InputAdornment position="start" sx={{ mb: 'auto', mt: 1.5 }}><NotesIcon sx={{ color: 'text.secondary' }} /></InputAdornment>,
                  sx: { ...inputSx, alignItems: 'flex-start' }
                }
              }}
            />
          </Box>

          <Divider sx={{ mt: 1, mb: 1 }} />

          {/* Actions */}
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <AddCircleIcon />}
              type="submit"
              disabled={isLoading}
              sx={{
                flex: 1,
                py: 1.5,
                px: 3,
                borderRadius: 3, // xl
                fontWeight: 700,
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                textTransform: 'none',
                fontSize: '1rem'
              }}
            >
              {isLoading ? 'Adding...' : 'Add to Stock'}
            </Button>
            <Button
              variant="outlined"
              component={RouterLink}
              to="/"
              sx={{
                py: 1.5,
                px: 4,
                borderRadius: 3, // xl
                fontWeight: 600,
                color: 'text.secondary',
                borderColor: 'divider',
                textTransform: 'none',
                bgcolor: 'transparent',
                '&:hover': {
                  bgcolor: 'grey.50',
                  borderColor: 'divider',
                  color: 'text.primary'
                }
              }}
            >
              Cancel
            </Button>
          </Box>

        </form>
      </Box>
    </Box>
  )
}
