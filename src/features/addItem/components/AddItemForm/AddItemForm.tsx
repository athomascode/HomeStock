import React, { useState } from 'react';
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
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import InventoryIcon from '@mui/icons-material/Inventory';
import LabelIcon from '@mui/icons-material/Label';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import KitchenIcon from '@mui/icons-material/Kitchen';
import WashIcon from '@mui/icons-material/Wash';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import PetsIcon from '@mui/icons-material/Pets';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import EventIcon from '@mui/icons-material/Event';
import NotesIcon from '@mui/icons-material/Notes';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import FlexBetween from '../../../../components/ui/FlexBetween';

export default function AddItemForm() {
  const [category, setCategory] = useState('pantry');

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

  const CategoryIconMap: Record<string, React.ReactNode> = {
    pantry: <RestaurantIcon sx={{ color: 'text.secondary', mr: 1 }} />,
    refrigerator: <KitchenIcon sx={{ color: 'text.secondary', mr: 1 }} />,
    bathroom: <WashIcon sx={{ color: 'text.secondary', mr: 1 }} />,
    cleaning: <CleaningServicesIcon sx={{ color: 'text.secondary', mr: 1 }} />,
    pets: <PetsIcon sx={{ color: 'text.secondary', mr: 1 }} />,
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
          <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Item Name */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="subtitle2" component="label" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Item Name
              </Typography>
              <TextField
                fullWidth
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
                renderValue={(value) => (
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                     {CategoryIconMap[value as string]}
                     {
                       value === 'pantry' ? 'Pantry & Dry Goods' :
                       value === 'refrigerator' ? 'Refrigerator' :
                       value === 'bathroom' ? 'Bathroom & Personal Care' :
                       value === 'cleaning' ? 'Cleaning Supplies' :
                       value === 'pets' ? 'Pet Supplies' : ''
                     }
                  </Box>
                )}
                sx={inputSx}
              >
                <MenuItem value="pantry"><RestaurantIcon sx={{ color: 'text.secondary', mr: 2 }} /> Pantry & Dry Goods</MenuItem>
                <MenuItem value="refrigerator"><KitchenIcon sx={{ color: 'text.secondary', mr: 2 }} /> Refrigerator</MenuItem>
                <MenuItem value="bathroom"><WashIcon sx={{ color: 'text.secondary', mr: 2 }} /> Bathroom & Personal Care</MenuItem>
                <MenuItem value="cleaning"><CleaningServicesIcon sx={{ color: 'text.secondary', mr: 2 }} /> Cleaning Supplies</MenuItem>
                <MenuItem value="pets"><PetsIcon sx={{ color: 'text.secondary', mr: 2 }} /> Pet Supplies</MenuItem>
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
                startIcon={<AddCircleIcon />}
                type="submit"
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
                Add to Stock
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
