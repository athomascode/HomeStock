import {
  Box,
  Typography,
  List,
  ListItemText,
  ListItemButton,
  ListItemIcon,
  IconButton,
  Tooltip
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HistoryIcon from "@mui/icons-material/History";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import SideBarLogo from "./SideBarLogo";

interface SideBarProps {
  onDrawerToggle?: () => void;
  isExpanded?: boolean;
}

export default function SideBar({ onDrawerToggle, isExpanded = true }: SideBarProps) {
  const location = useLocation();

  const menuItems = [
    { text: 'Inventory', icon: <InventoryIcon />, path: '/' },
    { text: 'Shopping List', icon: <ShoppingCartIcon />, path: '/shopping-list' },
    { text: 'History', icon: <HistoryIcon />, path: '/history' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        backgroundColor: "background.paper",
        display: "flex",
        flexDirection: "column",
      }}>
      <Box sx={{ p: isExpanded ? 3 : 2, display: 'flex', alignItems: 'center', justifyContent: isExpanded ? 'space-between' : 'center', flexDirection: isExpanded ? 'row' : 'column', gap: isExpanded ? 0 : 2 }}>
        <Box sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          justifyContent: 'center'
        }}>
          <SideBarLogo />
          {isExpanded && (
            <Typography variant="h6" fontWeight={700} sx={{ color: 'text.primary', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              HomeStock
            </Typography>
          )}
        </Box>
        <IconButton onClick={onDrawerToggle} sx={{ display: { xs: 'none', md: 'flex' }, color: 'text.secondary', bgcolor: 'transparent', '&:hover': { bgcolor: 'grey.100' }, borderRadius: 2, p: 1 }}>
          {isExpanded ? <MenuOpenIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, px: isExpanded ? 2 : 1, py: 2 }}>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Tooltip title={!isExpanded ? item.text : ''} placement="right" key={item.text} disableHoverListener={isExpanded}>
                <ListItemButton
                  component={RouterLink}
                  to={item.path}
                  selected={isActive}
                  sx={{
                    borderRadius: 3,
                    py: 1.5,
                    px: isExpanded ? 2 : 0,
                    justifyContent: isExpanded ? 'flex-start' : 'center',
                    "&.Mui-selected": {
                      backgroundColor: "rgba(31, 173, 78, 0.1)", // primary/10
                      color: "primary.main",
                      "& .MuiListItemIcon-root": {
                        color: "primary.main",
                      },
                      "&:hover": {
                        backgroundColor: "rgba(31, 173, 78, 0.1)",
                      }
                    },
                    "&:hover": {
                      backgroundColor: "grey.50",
                      color: "text.primary",
                      "& .MuiListItemIcon-root": {
                        color: "text.primary",
                      }
                    },
                    color: "text.secondary",
                    transition: "all 0.2s"
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isExpanded ? 40 : 'auto',
                      color: isActive ? "primary.main" : "inherit",
                      justifyContent: 'center'
                    }}>
                    {item.icon}
                  </ListItemIcon>
                  {isExpanded && (
                    <ListItemText
                      primary={item.text}
                      primaryTypographyProps={{
                        fontWeight: isActive ? 600 : 500,
                        fontSize: '0.95rem',
                      }} />
                  )}
                </ListItemButton>
              </Tooltip>
            )
          })}
        </List>
      </Box>

      <Box sx={{ p: isExpanded ? 2 : 1, borderTop: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: isExpanded ? 'flex-start' : 'center', gap: 1.5, p: isExpanded ? 1 : 0.5 }}>
          <Box sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            bgcolor: 'rgba(31, 173, 78, 0.2)', // primary/20
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(31, 173, 78, 0.3)',
            flexShrink: 0
          }}>
            <PersonIcon sx={{ color: 'primary.main' }} />
          </Box>
          {isExpanded && (
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.2 }}>
                User Profile
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                Pro Account
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}