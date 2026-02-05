import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip
} from '@mui/material';

import { InventoryItem } from '../types';

interface InventoryCardProps {
  item: InventoryItem;
}

export default function InventoryCard({ item }: InventoryCardProps) {
  const isLowStock = item.quantity < item.targetQuantity;

  return (
    <Card
      sx={{
        borderRadius: 3,
        height: '100%',
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}>
      <Box
        sx={{
          height: 160,
          backgroundColor: "grey.100",
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          position: "relative",
        }}>
        {isLowStock ? (
          <Chip
            label="Low Stock"
            color="error"
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
            }}
          />
        ) : (
          <Chip
            label="In Stock"
            color="success"
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
            }}
          />
        )}

      </Box>
      <CardContent sx={{ minWidth: 0 }}>
        <Typography noWrap fontWeight={600}>
          {item.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          mb={2}
        >
          {item.category}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "grey.50",
            borderRadius: 2,
            px: 2,
            py: 1,
          }}
        >
          <Typography noWrap fontWeight={500}>
            {item.quantity} / {item.targetQuantity} {item.unit}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}