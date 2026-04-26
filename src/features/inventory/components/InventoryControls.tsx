import { Box, Button } from '@mui/material';
import { useEffect } from 'react';
import GridViewIcon from '@mui/icons-material/GridView';
import { useCategories } from '../../../hooks/useCategories';
import { getCategoryConfig } from '../../../utils/categoryHelpers';

const InventoryControls = () => {
    const { categories, fetchCategories } = useCategories();

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);


    const filters = [
        { label: 'All Items', icon: <GridViewIcon fontSize="small" />, active: true, color: 'inherit' },
        ...categories.map(c => {
            const config = getCategoryConfig(c.name);
            return {
                label: c.name,
                icon: config.icon,
                active: false,
                color: config.color,
            };
        })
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
                            flexShrink: 0,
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
                ))
            }
        </Box>
    );
};

export default InventoryControls;
