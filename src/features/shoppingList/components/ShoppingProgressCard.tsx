import { Box, Typography, Chip } from '@mui/material';
import FlexBetween from '../../../components/ui/FlexBetween';

export default function ShoppingProgressCard() {
  return (
    <Box className="micro-shadow" sx={{ 
      bgcolor: 'background.paper', 
      p: 3, 
      borderRadius: 3, 
      border: '1px solid', 
      borderColor: 'divider', 
      mb: 4 
    }}>
      <FlexBetween sx={{ mb: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Shopping Progress
            </Typography>
            <Chip label="3 / 8 items" size="small" sx={{ bgcolor: 'rgba(31, 173, 78, 0.1)', color: 'primary.main', fontWeight: 600, borderRadius: 1 }} />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Keep going! You're almost there.
          </Typography>
        </Box>
        <Typography variant="h4" fontWeight={700} color="primary.main">
          38%
        </Typography>
      </FlexBetween>
      <Box sx={{ width: '100%', bgcolor: 'background.default', borderRadius: 4, overflow: 'hidden', height: 12 }}>
         <Box className="progress-glow" sx={{ width: '38%', bgcolor: 'primary.main', height: '100%', transition: 'all 0.5s ease-in-out' }} />
      </Box>
    </Box>
  );
}
