import {
  Box,
  Typography,
  List,
  ListItemText,
  ListItemButton,
  ListItemIcon,
  Button
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import SideBarLogo from "./SideBarLogo";

export default function SideBar() {
  return (
    <Box
      sx={{
        width: 260,
        p: 2,
        height: "100vh",
        borderRight: "1px",
        backgroundColor: "background.paper",
        display: "flex",
        flexDirection: "column",
      }}>
      <Box sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.2,
        mb: 4,
      }}>
        <SideBarLogo />
        <Typography variant="h6" fontWeight={700} noWrap>
          HomeStock
        </Typography>
      </Box>
      <List sx={{ flexGrow: 1 }}>
        <ListItemButton
          selected
          sx={{
            borderRadius: 2,
            mb: 1,
            "&.Mui-selected": {
              backgroundColor: "primary.light",
              color: "primary.main",
              "& .MuiListItemIcon-root": {
                color: "primary.main",
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 36,
            }}>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText
            primary="Dashboard"
            primaryTypographyProps={{
              noWrap: true,
              fontSize: 15,
            }} />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon
            sx={{
              minWidth: 36,
            }}>
            <ShoppingCartIcon />
          </ListItemIcon>
          <ListItemText
            primary="Shopping List"
            primaryTypographyProps={{
              noWrap: true,
              fontSize: 15,
            }} />
        </ListItemButton>
      </List>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        sx={{
          borderRadius: 2,
          py: 1.2,
          textTransform: "none",
          fontWeight: 600,
        }}
      >
        Add Item
      </Button>
    </Box>
  );
}