import { Box, Typography } from '@mui/material';
import AnalyticsIcon from '@mui/icons-material/Analytics';

const InventoryStats = () => {
    return (
        <Box sx={{
            mb: 4,
            p: 3,
            bgcolor: 'grey.100', // matches bg-slate-100
            borderRadius: 3,
            border: '1px dashed',
            borderColor: 'grey.300', // matches border-slate-300
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3
        }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    bgcolor: 'rgba(31, 173, 78, 0.1)', // primary/10
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <AnalyticsIcon sx={{ color: 'primary.main' }} />
                </Box>
            </Box>

            <Box sx={{ display: 'flex', flex: 1, justifyContent: 'space-between', ml: { xs: 0, md: 4 }, width: '100%', overflowX: 'auto', pb: { xs: 1, md: 0 } }}>
                <Box sx={{ textAlign: 'center', px: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>42</Typography>
                    <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'text.secondary', fontWeight: 700, fontSize: '0.625rem' }}>Total Items</Typography>
                </Box>
                <Box sx={{ textAlign: 'center', px: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B', lineHeight: 1.2 }}>03</Typography>
                    <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'text.secondary', fontWeight: 700, fontSize: '0.625rem' }}>Low Stock</Typography>
                </Box>
                <Box sx={{ textAlign: 'center', px: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#e11d48', lineHeight: 1.2 }}>05</Typography>
                    <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'text.secondary', fontWeight: 700, fontSize: '0.625rem' }}>Out of Stock</Typography>
                </Box>
                <Box sx={{ textAlign: 'center', px: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#8B5CF6', lineHeight: 1.2 }}>02</Typography>
                    <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'text.secondary', fontWeight: 700, fontSize: '0.625rem' }}>Expiring Soon</Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default InventoryStats;
