import { Box, Typography, Button, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import FlexBetween from '../../../components/ui/FlexBetween';

export default function HistoryPagination() {
  return (
      <FlexBetween sx={{ mt: 4 }}>
        <Typography variant="body2" color="text.secondary">
           Showing <Box component="span" fontWeight={600} color="text.primary">1-3</Box> of <Box component="span" fontWeight={600} color="text.primary">128</Box> days
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>
           <IconButton 
             sx={{ 
                width: 40, 
                height: 40, 
                borderRadius: 2, 
                border: '1px solid rgba(31, 173, 78, 0.1)', 
                color: '#94a3b8', 
                '&:hover': { color: 'primary.main', borderColor: 'rgba(31, 173, 78, 0.3)' } 
             }}
           >
             <ChevronLeftIcon />
           </IconButton>
           <Button 
             variant="contained" 
             color="primary" 
             sx={{ width: 40, height: 40, minWidth: 'auto', p: 0, borderRadius: 2, fontWeight: 700, boxShadow: 'none' }}
           >
             1
           </Button>
           <Button 
             variant="outlined"
             sx={{ 
                 width: 40, 
                 height: 40, 
                 minWidth: 'auto', 
                 p: 0, 
                 borderRadius: 2, 
                 fontWeight: 700, 
                 color: '#475569', 
                 borderColor: 'rgba(31, 173, 78, 0.1)',
                 '&:hover': { borderColor: 'rgba(31, 173, 78, 0.3)', bgcolor: 'transparent' }
             }}
           >
             2
           </Button>
           <IconButton 
             sx={{ 
                width: 40, 
                height: 40, 
                borderRadius: 2, 
                border: '1px solid rgba(31, 173, 78, 0.1)', 
                color: '#94a3b8', 
                '&:hover': { color: 'primary.main', borderColor: 'rgba(31, 173, 78, 0.3)' } 
             }}
           >
             <ChevronRightIcon />
           </IconButton>
        </Box>
      </FlexBetween>
  );
}
