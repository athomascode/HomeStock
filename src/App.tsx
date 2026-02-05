import AppRoutes from './routes';
import { Box } from '@mui/material';
import SideBar from './components/SideBar/SideBar';
import './App.css';

function App() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <SideBar />
      <Box sx={{
        flexGrow: 1,
        px: 4,
        py: 3,
        backgroundColor: "background.default",
      }}>
        {/* Main content area */}
      </Box>
      <AppRoutes />
    </Box>
  )
}
export default App
