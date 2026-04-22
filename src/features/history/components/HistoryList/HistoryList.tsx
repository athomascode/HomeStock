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
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditSquareIcon from '@mui/icons-material/Edit';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

export default function HistoryList() {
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

  return (
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Accordion defaultExpanded sx={accordionSx}>
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#94a3b8' }} />} sx={summarySx}>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 4 }, width: '100%' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: '120px' }}>
                   <Typography variant="subtitle2" fontWeight={700} color="text.primary" sx={{ textTransform: 'uppercase', letterSpacing: '-0.025em' }}>
                     Today
                   </Typography>
                   <Typography variant="caption" fontWeight={500} color="text.secondary">
                     Tuesday, Oct 24
                   </Typography>
                </Box>
                <Box sx={{ height: 32, width: '1px', bgcolor: 'rgba(31, 173, 78, 0.2)', display: { xs: 'none', sm: 'block' } }} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                   <Chip label="2 Actions" size="small" sx={{ bgcolor: 'rgba(31, 173, 78, 0.1)', color: 'primary.main', fontWeight: 700, borderRadius: 4 }} />
                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                     <Typography variant="caption" fontWeight={500} sx={{ color: '#16a34a', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                       <AddIcon sx={{ fontSize: '1rem' }} /> 2 items
                     </Typography>
                     <Typography variant="caption" fontWeight={500} sx={{ color: '#dc2626', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                       <RemoveIcon sx={{ fontSize: '1rem' }} /> 3 items
                     </Typography>
                   </Box>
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
                      <TableCell sx={tableHeaderSx} align="center">Change</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow sx={tableRowSx}>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" color="text.secondary">10:45 AM</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                           <AddCircleIcon sx={{ color: '#3b82f6', mt: 0.25, fontSize: '1.25rem' }} />
                           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                             <Typography variant="body2" fontWeight={500} color="text.primary">Item Added</Typography>
                             <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.6875rem' }}>by Alex Rivera</Typography>
                           </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">Organic Almond Milk</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }} align="center">
                         <Chip label="+2" size="small" sx={{ bgcolor: '#dcfce7', color: '#15803d', fontWeight: 700, borderRadius: 4 }} />
                      </TableCell>
                    </TableRow>
                    <TableRow sx={tableRowSx}>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" color="text.secondary">09:12 AM</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                           <EditSquareIcon sx={{ color: '#f59e0b', mt: 0.25, fontSize: '1.25rem' }} />
                           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                             <Typography variant="body2" fontWeight={500} color="text.primary">Stock Updated</Typography>
                             <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.6875rem' }}>by Sarah Miller</Typography>
                           </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">Avocados (Hass)</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }} align="center">
                         <Chip label="-3" size="small" sx={{ bgcolor: '#fee2e2', color: '#b91c1c', fontWeight: 700, borderRadius: 4 }} />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
             </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion sx={accordionSx}>
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#94a3b8' }} />} sx={summarySx}>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 4 }, width: '100%' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: '120px' }}>
                   <Typography variant="subtitle2" fontWeight={700} color="text.primary" sx={{ textTransform: 'uppercase', letterSpacing: '-0.025em' }}>
                     Yesterday
                   </Typography>
                   <Typography variant="caption" fontWeight={500} color="text.secondary">
                     Monday, Oct 23
                   </Typography>
                </Box>
                <Box sx={{ height: 32, width: '1px', bgcolor: 'rgba(31, 173, 78, 0.2)', display: { xs: 'none', sm: 'block' } }} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                   <Chip label="2 Actions" size="small" sx={{ bgcolor: 'rgba(31, 173, 78, 0.1)', color: 'primary.main', fontWeight: 700, borderRadius: 4 }} />
                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                     <Typography variant="caption" fontWeight={500} sx={{ color: 'primary.main', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                       <ShoppingCartIcon sx={{ fontSize: '1rem' }} /> 1 restock
                     </Typography>
                     <Typography variant="caption" fontWeight={500} sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                       <DeleteSweepIcon sx={{ fontSize: '1rem' }} /> 1 list cleared
                     </Typography>
                   </Box>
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
                      <TableCell sx={tableHeaderSx} align="center">Change</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow sx={tableRowSx}>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" color="text.secondary">06:30 PM</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                           <ShoppingBasketIcon sx={{ color: '#1fad4e', mt: 0.25, fontSize: '1.25rem' }} />
                           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                             <Typography variant="body2" fontWeight={500} color="text.primary">Purchased</Typography>
                             <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.6875rem' }}>by Alex Rivera</Typography>
                           </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">Whole Wheat Bread</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }} align="center">
                         <Chip label="In Stock" size="small" sx={{ bgcolor: 'rgba(31, 173, 78, 0.1)', color: 'primary.main', fontWeight: 700, borderRadius: 4 }} />
                      </TableCell>
                    </TableRow>
                    <TableRow sx={tableRowSx}>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" color="text.secondary">11:00 AM</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                           <DeleteSweepIcon sx={{ color: '#64748b', mt: 0.25, fontSize: '1.25rem' }} />
                           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                             <Typography variant="body2" fontWeight={500} color="text.primary">List Cleared</Typography>
                             <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.6875rem' }}>by System</Typography>
                           </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ fontStyle: 'italic' }}>8 Completed Items</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }} align="center">
                         <Chip label="Reset" size="small" sx={{ bgcolor: '#f1f5f9', color: '#64748b', fontWeight: 700, borderRadius: 4 }} />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
             </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion sx={accordionSx}>
           <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#94a3b8' }} />} sx={summarySx}>
             <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 4 }, width: '100%' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: '120px' }}>
                   <Typography variant="subtitle2" fontWeight={700} color="text.primary" sx={{ textTransform: 'uppercase', letterSpacing: '-0.025em' }}>
                     Sunday
                   </Typography>
                   <Typography variant="caption" fontWeight={500} color="text.secondary">
                     Oct 22
                   </Typography>
                </Box>
                <Box sx={{ height: 32, width: '1px', bgcolor: 'rgba(31, 173, 78, 0.2)', display: { xs: 'none', sm: 'block' } }} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                   <Chip label="1 Action" size="small" sx={{ bgcolor: 'rgba(31, 173, 78, 0.1)', color: 'primary.main', fontWeight: 700, borderRadius: 4 }} />
                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                     <Typography variant="caption" fontWeight={500} sx={{ color: '#16a34a', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                       <AddIcon sx={{ fontSize: '1rem' }} /> 4 items added
                     </Typography>
                   </Box>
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
                      <TableCell sx={tableHeaderSx} align="center">Change</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow sx={tableRowSx}>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" color="text.secondary">03:45 PM</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                           <AddCircleIcon sx={{ color: '#3b82f6', mt: 0.25, fontSize: '1.25rem' }} />
                           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                             <Typography variant="body2" fontWeight={500} color="text.primary">Item Added</Typography>
                             <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.6875rem' }}>by Sarah Miller</Typography>
                           </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">Greek Yogurt (Plain)</Typography>
                      </TableCell>
                      <TableCell sx={{ px: 3, py: 2 }} align="center">
                         <Chip label="+4" size="small" sx={{ bgcolor: '#dcfce7', color: '#15803d', fontWeight: 700, borderRadius: 4 }} />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
             </Box>
          </AccordionDetails>
        </Accordion>
      </Box>
  );
}
