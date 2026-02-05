import { NavLink } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box, Chip } from "@mui/material";

function NavBar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          HomeStock
        </Typography>
        <Box>
          <Button
            color="inherit"
            component={NavLink}
            to="/"
            sx={{
               "&.active": {
                borderBottom: "2px solid white",
               },
            }}
          >
            Home
          </Button>

          <Button
            color="inherit"
            component={NavLink}
            to="/addItem"
            sx={{
               "&.active": {
                borderBottom: "2px solid white",
               },
            }}
          >
            Add Item
          </Button>
          <Button variant="contained" color="primary">
            Add Item
          </Button>
          <Chip label="Low Stock" color="warning" />
        </Box>
        <Box sx={{ bgcolor: "background.paper", p: 2 }}>
          Card Content
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default NavBar
