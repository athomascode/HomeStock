import { Box, Typography } from "@mui/material";
import logo from "../../assets/HSLogo.png";

export default function SideBarLogo() {
  return (
    <Box
      sx={{
        width: 36,
        height: 36,
        borderRadius: 0.5,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="HomeStock"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    </Box>
  );
}