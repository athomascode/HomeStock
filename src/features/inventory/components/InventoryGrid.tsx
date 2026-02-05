import { Grid } from '@mui/material';
import InventoryCard from './InventoryCard';
import { InventoryItem } from '../types';

interface InventoryGridProps {
  items: InventoryItem[];
}

export default function InventoryGrid({ items }: InventoryGridProps) {
  return (
    <Grid
      container
      spacing={3}
      justifyContent="flex-start"
      alignItems="stretch">
      {items.map((item) => (
        <Grid sx={{ display: "flex" }}
          key={item.id}
          size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <InventoryCard item={item} />
        </Grid>
      ))}
    </Grid>
  )
}