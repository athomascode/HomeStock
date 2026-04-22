import { useState } from 'react';
import { Box, Drawer, IconButton, useMediaQuery, useTheme } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import SideBar from '../components/SideBar/SideBar';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const SIDEBAR_WIDTH_EXPANDED = 256;
const SIDEBAR_WIDTH_COLLAPSED = 80;

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);
    const [desktopExpanded, setDesktopExpanded] = useState(true);

    const handleMobileDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleDesktopDrawerToggle = () => {
        setDesktopExpanded(!desktopExpanded);
    };

    const currentSidebarWidth = desktopExpanded ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED;

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleMobileDrawerToggle}
                ModalProps={{
                    keepMounted: true, // Better open performance on mobile.
                }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: SIDEBAR_WIDTH_EXPANDED },
                }}
            >
                <SideBar onDrawerToggle={handleMobileDrawerToggle} isExpanded={true} />
            </Drawer>

            {/* Desktop Sidebar */}
            <Box
                component="nav"
                sx={{
                    width: { md: currentSidebarWidth },
                    flexShrink: { md: 0 },
                    display: { xs: 'none', md: 'block' },
                    transition: theme.transitions.create('width', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                }}
            >
                <Box sx={{ 
                    position: 'fixed', 
                    height: '100vh', 
                    width: currentSidebarWidth, 
                    borderRight: '1px solid', 
                    borderColor: 'divider', 
                    bgcolor: 'background.paper',
                    transition: theme.transitions.create('width', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                    overflowX: 'hidden'
                 }}>
                    <SideBar onDrawerToggle={handleDesktopDrawerToggle} isExpanded={desktopExpanded} />
                </Box>
            </Box>

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: { md: `calc(100% - ${currentSidebarWidth}px)` },
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                    position: 'relative',
                    transition: theme.transitions.create(['width', 'margin'], {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                }}
            >
                {/* Mobile Menu Button */}
                {isMobile && (
                    <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                         <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleMobileDrawerToggle}
                            sx={{ color: 'text.secondary' }}
                        >
                            <MenuIcon />
                        </IconButton>
                    </Box>
                )}

                <Box component="div" sx={{ p: { xs: 2, md: 4 }, flexGrow: 1, overflowY: 'auto', maxWidth: 1200, mx: 'auto', width: '100%' }}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
}
