import AppRoutes from './routes';
import DashboardLayout from './layouts/DashboardLayout';
import './App.css';

function App() {
  return (
    <DashboardLayout>
      <AppRoutes />
    </DashboardLayout>
  )
}
export default App

