import { Box, Button } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import KitchenIcon from '@mui/icons-material/Kitchen';
import SoapIcon from '@mui/icons-material/Wash'; // Wash is closest to soap
import SkilletIcon from '@mui/icons-material/RestaurantMenu'; // Skillet alternative
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import LightbulbIcon from '@mui/icons-material/Lightbulb';

const InventoryControls = () => {
    const filters = [
        { label: 'All Items', icon: <GridViewIcon fontSize="small" />, active: true, color: 'inherit' },
        { label: 'Pantry', icon: <KitchenIcon fontSize="small" sx={{ color: '#16a34a' }} />, active: false, color: '#16a34a' },
        { label: 'Bathroom', icon: <SoapIcon fontSize="small" sx={{ color: '#3b82f6' }} />, active: false, color: '#3b82f6' },
        { label: 'Kitchen', icon: <SkilletIcon fontSize="small" sx={{ color: '#f97316' }} />, active: false, color: '#f97316' },
        { label: 'Laundry', icon: <LocalLaundryServiceIcon fontSize="small" sx={{ color: '#a855f7' }} />, active: false, color: '#a855f7' },
        { label: 'Maintenance', icon: <LightbulbIcon fontSize="small" sx={{ color: '#ca8a04' }} />, active: false, color: '#ca8a04' },
    ];

    return (
        <Box sx={{ display: 'flex', gap: 1.5, mb: 4, overflowX: 'auto', pb: 1, '::-webkit-scrollbar': { display: 'none' } }}>
            {filters.map((filter, index) => (
                <Button
                    key={index}
                    variant={filter.active ? "contained" : "outlined"}
                    color={filter.active ? "primary" : "inherit"}
                    startIcon={filter.icon}
                    sx={{
                        borderRadius: '9999px',
                        px: 3,
                        py: 1,
                        textTransform: 'none',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        borderColor: filter.active ? 'transparent' : 'divider',
                        bgcolor: filter.active ? 'primary.main' : 'background.paper',
                        color: filter.active ? 'white' : 'text.secondary',
                        boxShadow: filter.active ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none',
                        '&:hover': {
                            borderColor: filter.active ? 'transparent' : 'primary.main',
                            bgcolor: filter.active ? 'primary.dark' : 'background.paper',
                        }
                    }}
                >
                    {filter.label}
                </Button>
            ))}
        </Box>
    );
};

export default InventoryControls;
