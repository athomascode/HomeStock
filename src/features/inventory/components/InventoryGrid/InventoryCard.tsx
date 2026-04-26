import React, { useState } from 'react';
import { Box, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { InventoryItem } from '../../types';
import { Card, Badge, FlexBox, Text, FlexBetween } from '../../../../components/ui';
import { getCategoryConfig } from '../../../../utils/categoryHelpers';

interface InventoryCardProps {
    item: InventoryItem;
    onDelete: (id: string) => void;
    onUpdate: (id: string, quantity: number) => void;
}

export default function InventoryCard({ item, onDelete, onUpdate }: InventoryCardProps) {
    const [quantity, setQuantity] = useState(item.quantity);

    // Logic for status
    const ratio = quantity / item.minquantity;
    let statusBadge = null;
    let progressColor = 'primary.main';

    if (quantity === 0) {
        statusBadge = <Badge color="error" sx={{ position: 'absolute', top: 16, right: 48 }}>Out of Stock</Badge>;
        progressColor = 'error.main';
    } else if (quantity <= item.minquantity) {
        statusBadge = <Badge color="warning" sx={{ position: 'absolute', top: 16, right: 48 }}>Low Stock</Badge>;
        progressColor = 'warning.main';
    } else if (item.name.toLowerCase().includes('milk') || item.name.toLowerCase().includes('yogurt')) {
        // Mocking expiring soon based on name just for visual effect matching the html
        statusBadge = <Badge color="secondary" sx={{ position: 'absolute', top: 16, right: 48 }}>Expiring Soon</Badge>;
        progressColor = 'secondary.main';
    }

    const config = getCategoryConfig(item.category);
    // Append '1a' for 10% opacity hex transparency matching the original rgba fallback
    const bg = config.color + '1a';
    const icon = React.cloneElement(config.icon, { fontSize: 'large' });

    const handleUpdateQuantity = (newQuantity: number) => {
        setQuantity(newQuantity);
        onUpdate(item.uid, newQuantity);
    };

    return (
        <Card hoverable padded sx={{ position: 'relative', overflow: 'hidden', height: '100%' }}>
            {statusBadge}
            <IconButton 
                size="small" 
                onClick={(e) => {
                    e.preventDefault(); e.stopPropagation();
                    onDelete(item.uid);
                }}
                sx={{ position: 'absolute', top: 8, right: 8, color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: 'error.lighter' } }}
            >
                <DeleteOutlineIcon fontSize="small" />
            </IconButton>

            <FlexBox
                align="center"
                justify="center"
                sx={{
                    width: 56, // w-14
                    height: 56, // h-14
                    borderRadius: 2, // rounded-lg
                    bgcolor: bg,
                    mb: 2 // mb-4
                }}
            >
                {icon}
            </FlexBox>

            <FlexBox direction="column" sx={{ flex: 1 }}>
                <Text variant="subtitle1" weight="semiBold" sx={{ lineHeight: 1.2, mb: 0.5 }}>
                    {item.name}
                </Text>
                <Text variant="caption" weight="semiBold" transform="uppercase" sx={{ letterSpacing: '-0.025em', color: 'text.secondary', mb: 2 }}>
                    {item.category}
                </Text>

                <FlexBox direction="column" sx={{ mt: 'auto', width: '100%' }}>
                    <FlexBetween sx={{ mb: 1.5, alignItems: 'center' }}>
                        <Text variant="caption" color="textSecondary" weight="semiBold">Stock Manager</Text>
                        <Box sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#d97706', px: 1, py: 0.5, borderRadius: 1.5, fontSize: '0.75rem', fontWeight: 700 }}>
                            Min Required: {item.minquantity}
                        </Box>
                    </FlexBetween>

                    <FlexBetween sx={{ alignItems: 'center' }}>
                        <FlexBox sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '9999px', alignItems: 'center', bgcolor: 'background.default', p: 0.5 }}>
                            <IconButton size="small" onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleUpdateQuantity(Math.max(0, quantity - 1)); }} sx={{ color: 'error.main', p: 0.5 }}>
                                <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Text variant="h6" weight="bold" sx={{ width: 36, textAlign: 'center', lineHeight: 1 }}>
                                {quantity}
                            </Text>
                            <IconButton size="small" onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleUpdateQuantity(quantity + 1); }} sx={{ color: 'primary.main', p: 0.5 }}>
                                <AddIcon fontSize="small" />
                            </IconButton>
                        </FlexBox>

                        <Box sx={{ height: 8, width: 72, bgcolor: 'grey.100', borderRadius: '9999px', overflow: 'hidden' }}>
                            <Box sx={{ height: '100%', borderRadius: '9999px', bgcolor: progressColor, width: `${Math.min((ratio) * 100, 100)}%`, transition: 'width 0.3s ease' }} />
                        </Box>
                    </FlexBetween>
                </FlexBox>
            </FlexBox>
        </Card>
    );
}