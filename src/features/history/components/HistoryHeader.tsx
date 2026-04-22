import { Box, Typography, Button } from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import IosShareIcon from '@mui/icons-material/IosShare';
import FlexBetween from '../../../components/ui/FlexBetween';
import PrimaryButton from '../../../components/ui/PrimaryButton';

export default function HistoryHeader() {
  return (
      <FlexBetween sx={{ 
          mb: 4, 
          pb: 2,
          borderBottom: '1px solid',
          borderColor: '#F5F5F5', // neutral-light
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2
      }}>
        <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ tracking: 'tight', lineHeight: 1 }}>
          Activity History
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<PrintIcon sx={{ fontSize: '1.25rem' }} />}
            sx={{
              px: 3,
              borderColor: 'rgba(31, 173, 78, 0.2)',
              color: 'primary.main',
              fontWeight: 600,
              borderRadius: '12px',
              textTransform: 'none',
              '&:hover': { bgcolor: 'rgba(31, 173, 78, 0.05)', borderColor: 'rgba(31, 173, 78, 0.3)' }
            }}
          >
            Print
          </Button>
          <PrimaryButton startIcon={<IosShareIcon sx={{ fontSize: '1.25rem' }} />}>
            Export CSV
          </PrimaryButton>
        </Box>
      </FlexBetween>
  );
}
