// src/components/Layout/Shell.jsx
import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";

export default function Shell({ children }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0f172a" }}>
      {/* Left side: dark sidebar */}
      <Sidebar />

      {/* Right side: main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f8fafc",
          px: { xs: 2, md: 6 },
          py: { xs: 3, md: 5 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
