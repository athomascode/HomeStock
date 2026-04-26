import { Snackbar, Alert } from '@mui/material';
import AppRoutes from './routes';
import DashboardLayout from './layouts/DashboardLayout';
import { UIProvider, useUI } from './context/UIContext';
import './App.css';

function AppContent() {
  const { toast, hideToast } = useUI();

  return (
    <DashboardLayout>
      <AppRoutes />
      
      {/* Global Toast */}
      <Snackbar 
        open={toast.open} 
        autoHideDuration={6000} 
        onClose={hideToast}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={hideToast} severity={toast.severity} sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}

function App() {
  return (
    <UIProvider>
      <AppContent />
    </UIProvider>
  );
}
export default App

