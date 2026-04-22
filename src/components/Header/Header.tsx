import { AppBar, Avatar, Box, IconButton, Toolbar, Typography, useMediaQuery, useTheme, Badge } from '@mui/material';
import { Menu as MenuIcon, Notifications as NotificationsIcon } from '@mui/icons-material';

interface HeaderProps {
    onDrawerToggle: () => void;
}

const Header = ({ onDrawerToggle }: HeaderProps) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                backgroundColor: 'white',
                borderBottom: '1px solid',
                borderColor: 'divider',
                color: 'text.primary',
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 3 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {isMobile && (
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={onDrawerToggle}
                            sx={{ color: 'text.secondary' }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}

                    {isMobile ? (
                        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                            HomeStock
                        </Typography>
                    ) : (
                        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                            My Inventory
                        </Typography>
                    )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <IconButton sx={{ color: 'text.secondary' }}>
                        <Badge badgeContent="" variant="dot" color="warning" sx={{ '& .MuiBadge-badge': { border: '2px solid white', width: 8, height: 8, borderRadius: '50%' } }}>
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pl: 3, borderLeft: '1px solid', borderColor: 'divider' }}>
                        <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                                Alex Johnson
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Household Admin
                            </Typography>
                        </Box>
                        <Avatar
                            alt="Alex Johnson"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGqiSo7GYzyFN7PnnA9DK5FGt032F9hCyXnmRhnnqmzLyAf4XTKQ4BtRQibN4Z9SIzj1TDbLnLeIKcOT6PGUTSAT6jRjBDKr4y17k-V_gYFnwm_25EYt1EJoVOlf-T_l0E03q7NMI30HhR6QLZ4lhrFy6TXkGMB1wZ2IVhWygEBAJ9XQzsNx12HL6xjqUZc6PakWkLOzLP78TsyDQ7a5BjSEgn08TFXA-QqS7Yone-sVUoSdBpqpmcLWek8ZXOat_S35jZuaTG4xY"
                            sx={{ width: 40, height: 40, border: '2px solid', borderColor: 'primary.light' }}
                        />
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
