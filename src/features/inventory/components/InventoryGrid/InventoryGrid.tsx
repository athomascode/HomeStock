import Grid from '@mui/material/Grid';
import InventoryCard from './InventoryCard';
import { InventoryItem } from '../../types';

interface InventoryGridProps {
  items: InventoryItem[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, quantity: number) => void;
}

const InventoryGrid = ({ items, onDelete, onUpdate }: InventoryGridProps) => {
  return (
    <Grid container spacing={3}>
      {items.map((item) => (
        <Grid size={{ xs: 12, sm: 6, lg: 4, xl: 3 }} key={item.uid}>
          <InventoryCard item={item} onDelete={onDelete} onUpdate={onUpdate} />
        </Grid>
      ))}
    </Grid>
  );
};

export default InventoryGrid;