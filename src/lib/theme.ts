import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1fad4e",
      light: "#1fad4e1a", // Example light variant
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#f6f8f6",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0f172a", // slate-900
      secondary: "#64748b", // slate-500
    },
    success: {
      main: "#1fad4e",
    },
    warning: {
      main: "#f59e0b",
    },
    error: {
      main: "#e11d48",
    },
    info: {
      main: "#3b82f6",
    },
  },
  shape: {
    borderRadius: 4, // 1 is 4px. Use borderRadius: 3 for 12px (xl in tailwind)
  },
  typography: {
    fontFamily: "'Lexend', 'sans-serif'",
    fontSize: 13, // Reduced base font size to make overall text smaller
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      fontWeight: 400,
    },
    body2: {
      color: "#64748b",
      fontWeight: 500,
    },
    subtitle2: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
});

export default theme;