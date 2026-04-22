import { Box } from '@mui/material';
import KitchenIcon from '@mui/icons-material/Kitchen';
import SoapIcon from '@mui/icons-material/Wash';
import SkilletIcon from '@mui/icons-material/RestaurantMenu';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import InventoryIcon from '@mui/icons-material/Inventory';
import { InventoryItem } from '../../types';
import { Card, Badge, FlexBox, Text, FlexBetween } from '../../../../components/ui';

interface InventoryCardProps {
  item: InventoryItem;
}

export default function InventoryCard({ item }: InventoryCardProps) {
  // Logic for status
  const ratio = item.quantity / item.targetQuantity;
  let statusBadge = null;

  if (ratio === 0) {
      statusBadge = <Badge color="error" sx={{ position: 'absolute', top: 16, right: 16 }}>Out of Stock</Badge>;
  } else if (ratio <= 0.25) {
      statusBadge = <Badge color="warning" sx={{ position: 'absolute', top: 16, right: 16 }}>Low Stock</Badge>;
  } else if (item.name.toLowerCase().includes('milk') || item.name.toLowerCase().includes('yogurt')) {
      // Mocking expiring soon based on name just for visual effect matching the html
      statusBadge = <Badge color="secondary" sx={{ position: 'absolute', top: 16, right: 16 }}>Expiring Soon</Badge>;
  }

  const getCategoryIconAndColors = () => {
      switch (item.category.toLowerCase()) {
          case 'pantry':
          case 'groceries': // assuming some might fall here
              return { icon: <KitchenIcon fontSize="large" sx={{ color: '#16a34a' }} />, bg: 'rgba(22, 163, 74, 0.1)' };
          case 'bathroom':
          case 'toiletries':
              return { icon: <SoapIcon fontSize="large" sx={{ color: '#3b82f6' }} />, bg: 'rgba(59, 130, 246, 0.1)' };
          case 'kitchen':
              return { icon: <SkilletIcon fontSize="large" sx={{ color: '#f97316' }} />, bg: 'rgba(249, 115, 22, 0.1)' };
          case 'laundry':
              return { icon: <LocalLaundryServiceIcon fontSize="large" sx={{ color: '#a855f7' }} />, bg: 'rgba(168, 85, 247, 0.1)' };
          case 'utility':
          case 'maintenance':
              return { icon: <LightbulbIcon fontSize="large" sx={{ color: '#ca8a04' }} />, bg: 'rgba(202, 138, 4, 0.1)' };
          default:
              return { icon: <InventoryIcon fontSize="large" sx={{ color: '#64748b' }} />, bg: 'rgba(100, 116, 139, 0.1)' };
      }
  };

  const { icon, bg } = getCategoryIconAndColors();

  // Progress bar color
  let progressColor = 'primary.main';
  if (ratio === 0) progressColor = 'grey.300';
  else if (ratio <= 0.25) progressColor = '#F59E0B';
  else if (statusBadge && statusBadge.props.children === 'Expiring Soon') progressColor = 'primary.main'; // fallback, though mostly primary is fine

  return (
    <Card hoverable padded sx={{ position: 'relative', overflow: 'hidden', height: '100%' }}>
      {statusBadge}
      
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

          <FlexBetween sx={{ alignItems: 'flex-end', mt: 'auto' }}>
              <FlexBox direction="column">
                  <Text variant="caption" color="textSecondary">Current Stock</Text>
                  <Text variant="h6" weight="bold" sx={{ lineHeight: 1 }}>
                      {item.quantity} <Text component="span" variant="body2" color="textSecondary">/ {item.targetQuantity} units</Text>
                  </Text>
              </FlexBox>

              <Box sx={{ height: 8, width: 96, bgcolor: 'grey.100', borderRadius: '9999px', overflow: 'hidden' }}>
                  <Box sx={{ height: '100%', borderRadius: '9999px', bgcolor: progressColor, width: `${Math.min((ratio) * 100, 100)}%` }} />
              </Box>
          </FlexBetween>
      </FlexBox>
    </Card>
  );
}