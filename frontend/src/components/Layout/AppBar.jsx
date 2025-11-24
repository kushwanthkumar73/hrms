import React, { useState } from "react";
import { AppBar, Toolbar, Typography, IconButton, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Sidebar from "./Sidebar";

export default function Shell({ children }) {
  const [open, setOpen] = useState(true);

  const toggleSidebar = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar open={open} />

      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="fixed" sx={{ background: "#1976D2", zIndex: 1300 }}>
          <Toolbar sx={{ gap: 2 }}>
            <IconButton color="inherit" onClick={toggleSidebar}>
              <MenuIcon />
            </IconButton>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              HRMS
            </Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ mt: 8, p: 3, background: "#fafafa", minHeight: "100vh" }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
