import { Box, Pagination } from '@mui/material';

export default function InventoryPagination() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6, mb: 4 }}>
      <Pagination 
          count={11} 
          color="primary" 
          shape="rounded" 
          sx={{
              '& .MuiPaginationItem-root': {
                  fontWeight: 600,
                  borderRadius: 2,
                  mx: 0.5
              }
          }}
      />
    </Box>
  );
}
