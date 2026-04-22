import { Box, Typography, Button } from '@mui/material';
import FlexBetween from '../../../components/ui/FlexBetween';
import SearchInput from '../../../components/ui/SearchInput';

export default function HistoryFilters() {
  return (
      <FlexBetween sx={{ flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'center' }, gap: 3, mb: 4 }}>
        <Box sx={{ position: 'relative', flex: 1, maxWidth: '448px' }}>
          <SearchInput placeholder="Search history by item or action..." fullWidth />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="body2" fontWeight={500} color="text.secondary" sx={{ mr: 1 }}>
            Quick Filter:
          </Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ borderRadius: 2, fontWeight: 500, textTransform: 'none', px: 2, py: 0.75, boxShadow: 'none' }}
          >
            Today
          </Button>
          <Button
            variant="text"
            sx={{ 
                bgcolor: '#F5F5F5', 
                color: '#475569', 
                borderRadius: 2, 
                fontWeight: 500, 
                textTransform: 'none', 
                px: 2, 
                py: 0.75,
                '&:hover': { bgcolor: 'rgba(31, 173, 78, 0.1)' }
            }}
          >
            This Week
          </Button>
          <Button
            variant="text"
            sx={{ 
                bgcolor: '#F5F5F5', 
                color: '#475569', 
                borderRadius: 2, 
                fontWeight: 500, 
                textTransform: 'none', 
                px: 2, 
                py: 0.75,
                '&:hover': { bgcolor: 'rgba(31, 173, 78, 0.1)' }
            }}
          >
            This Month
          </Button>
        </Box>
      </FlexBetween>
  );
}
