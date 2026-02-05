import { Grid } from '@mui/material';
import InventoryCard from './InventoryCard.jsx';

export default function InventoryGrid({ items }) {
  return (
    <Grid 
      container 
      spacing={3}
      justifyContent="flex-start"
      alignItems="stretch">
      {items.map((item) => (
        <Grid sx={{ display: "flex" }}
          item 
          key={item.id}
          xs={12}
          sm={6}
          md={4}
          lg={3}>
            <InventoryCard item={item} />
        </Grid>
      ))}
    </Grid>
  )
}