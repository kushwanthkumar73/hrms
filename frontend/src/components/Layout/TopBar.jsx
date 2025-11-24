// src/components/Layout/TopBar.jsx
import React from "react";
import { AppBar, Toolbar, IconButton, Box, Avatar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

export default function TopBar({ open, setOpen }) {
  const userName = localStorage.getItem("userName") || "You"; // if you saved it earlier

  return (
    <AppBar position="sticky" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
      <Toolbar sx={{ gap: 2 }}>
        <IconButton edge="start" onClick={() => setOpen(s => !s)} size="large">
          <MenuIcon />
        </IconButton>

        <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{
            display: "flex", alignItems: "center",
            bgcolor: "background.paper", px: 2, py: 0.5, borderRadius: 2
          }}>
            <SearchIcon fontSize="small" sx={{ mr: 1, color: "text.secondary" }} />
            <Typography variant="body2" color="text.secondary">Search (coming soon)</Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", md: "block" } }}>
            {userName}
          </Typography>
          <Avatar sx={{ bgcolor: "secondary.main" }}>{(userName || "U").charAt(0).toUpperCase()}</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
