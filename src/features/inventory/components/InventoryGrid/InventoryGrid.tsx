import Grid from '@mui/material/Grid';
import InventoryCard from './InventoryCard';
import { InventoryItem } from '../../types';

interface InventoryGridProps {
  items: InventoryItem[];
}

const InventoryGrid = ({ items }: InventoryGridProps) => {
  return (
    <Grid container spacing={3}>
      {items.map((item) => (
        <Grid size={{ xs: 12, sm: 6, lg: 4, xl: 3 }} key={item.id}>
          <InventoryCard item={item} />
        </Grid>
      ))}
    </Grid>
  );
};

export default InventoryGrid;