// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0b6cff",
    },
    secondary: {
      main: "#ff6b6b",
    },
    background: {
      default: "#f6f8fb",
      paper: "#ffffff",
    },
  },
  typography: {
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    body1: { fontSize: 14 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 6px 18px rgba(12, 36, 75, 0.08)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#ffffff",
          color: "#222",
          boxShadow: "none",
          borderBottom: "1px solid rgba(15, 23, 42, 0.06)"
        }
      }
    }
  }
});

export default theme;

