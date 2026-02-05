import { Box, Typography, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

function Header() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
      }}
    >
      <Box>
        <Typography variant="body2" color="text.secondary" >
          Hello Aishwarya!
        </Typography>
        <Typography variant="h5">
            HomeStock
          </Typography>
      </Box>
      <IconButton
          color="primary"
          sx={{
            bgcolor: "primary.main",
            color: "#fff",
            "&:hover": { bgcolor: "primary.dark" }, 
        }}
      >
        <AddIcon />
      </IconButton>
    </Box>
  )
}

export default Header
