import { useEffect } from 'react';
import { Box } from '@mui/material';
import HistoryHeader from '../features/history/components/HistoryHeader';
import HistoryFilters from '../features/history/components/HistoryFilters';
import HistoryList from '../features/history/components/HistoryList/HistoryList';
import HistoryPagination from '../features/history/components/HistoryPagination';
import { useHistory } from '../hooks/useHistory';

export default function History() {
  const { historyResult, isLoading, fetchHistory } = useHistory();

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '1152px', mx: 'auto', p: 4 }}>
      <HistoryHeader />
      <HistoryFilters />
      <HistoryList historyResult={historyResult} isLoading={isLoading} />
      <HistoryPagination />
    </Box>
  );
}
