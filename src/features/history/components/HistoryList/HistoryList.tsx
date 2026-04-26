import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  CircularProgress
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditSquareIcon from '@mui/icons-material/Edit';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
interface HistoryListProps {
  historyResult: any;
  isLoading: boolean;
}

export default function HistoryList({ historyResult, isLoading }: HistoryListProps) {

  if (isLoading && !historyResult) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const accordionSx = {
    bgcolor: 'background.paper',
    borderRadius: '12px !important',
    border: '1px solid',
    borderColor: 'rgba(31, 173, 78, 0.1)',
    overflow: 'hidden',
    mb: 3,
    '&:before': { display: 'none' },
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
  };

  const summarySx = {
    bgcolor: 'rgba(245, 245, 245, 0.3)',
    px: 3,
    py: 2,
    '&:hover': { bgcolor: 'rgba(31, 173, 78, 0.05)' },
    transition: 'background-color 0.2s',
    '& .MuiAccordionSummary-content': { m: 0 }
  };

  const tableHeaderSx = {
    fontSize: '0.6875rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#94a3b8',
    py: 1.5,
    px: 3,
    borderBottom: '1px solid rgba(31, 173, 78, 0.05)'
  };

  const tableRowSx = {
    '&:hover': { bgcolor: 'rgba(245, 245, 245, 0.3)' },
    transition: 'background-color 0.2s',
    '& td': { borderBottom: '1px solid #F5F5F5' },
    '&:last-child td': { borderBottom: 0 }
  };

  const data = historyResult?.data || [];

  // Group by date
  const grouped = data.reduce((acc: any, item: any) => {
    const date = item.timestamp.split('T')[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  const getActionIcon = (action: string) => {
    if (action === 'ADDED') return <AddCircleIcon sx={{ color: '#3b82f6', mt: 0.25, fontSize: '1.25rem' }} />;
    if (action === 'USED') return <RemoveCircleIcon sx={{ color: '#f59e0b', mt: 0.25, fontSize: '1.25rem' }} />;
    if (action === 'PURCHASED') return <ShoppingBasketIcon sx={{ color: '#1fad4e', mt: 0.25, fontSize: '1.25rem' }} />;
    return <EditSquareIcon sx={{ color: '#64748b', mt: 0.25, fontSize: '1.25rem' }} />;
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      {Object.keys(grouped).map((date) => {
        const items = grouped[date];
        return (
          <Accordion defaultExpanded sx={accordionSx} key={date}>
            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#94a3b8' }} />} sx={summarySx}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 4 }, width: '100%' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: '120px' }}>
                  <Typography variant="subtitle2" fontWeight={700} color="text.primary" sx={{ textTransform: 'uppercase', letterSpacing: '-0.025em' }}>
                    {date}
                  </Typography>
                </Box>
                <Box sx={{ height: 32, width: '1px', bgcolor: 'rgba(31, 173, 78, 0.2)', display: { xs: 'none', sm: 'block' } }} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                  <Chip label={`${items.length} Actions`} size="small" sx={{ bgcolor: 'rgba(31, 173, 78, 0.1)', color: 'primary.main', fontWeight: 700, borderRadius: 4 }} />
                </Box>
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0, borderTop: '1px solid rgba(31, 173, 78, 0.1)' }}>
              <Box sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 600 }}>
                  <TableHead sx={{ bgcolor: 'rgba(245, 245, 245, 0.2)' }}>
                    <TableRow>
                      <TableCell sx={tableHeaderSx}>Time</TableCell>
                      <TableCell sx={tableHeaderSx}>Action</TableCell>
                      <TableCell sx={tableHeaderSx}>Item</TableCell>
                      <TableCell sx={tableHeaderSx} align="center">Details</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((item: any) => (
                      <TableRow sx={tableRowSx} key={item.id}>
                        <TableCell sx={{ px: 3, py: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ px: 3, py: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                            {getActionIcon(item.action)}
                            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                              <Typography variant="body2" fontWeight={500} color="text.primary">{item.action}</Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ px: 3, py: 2 }}>
                          <Typography variant="body2" fontWeight={600} color="text.primary">{item.itemName}</Typography>
                        </TableCell>
                        <TableCell sx={{ px: 3, py: 2 }} align="center">
                          <Chip label={`${item.quantity} ${item.unit}`} size="small" sx={{ bgcolor: '#f1f5f9', color: '#64748b', fontWeight: 700, borderRadius: 4 }} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
}
