// src/components/Layout/SideBar.jsx
import React from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import GroupsIcon from "@mui/icons-material/Groups";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";
import { FaBuilding } from "react-icons/fa";

import { useNavigate, useLocation } from "react-router-dom";

export default function SideBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", path: "/", icon: <DashboardIcon /> },
    { label: "Employees", path: "/employees", icon: <PeopleIcon /> },
    { label: "Teams", path: "/teams", icon: <GroupsIcon /> },
    { label: "Activity Logs", path: "/logs", icon: <HistoryIcon /> },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        width: 260,
        minHeight: "100vh",
        bgcolor: "#020617",
        color: "white",
        display: "flex",
        flexDirection: "column",
        p: 2,
      }}
    >

      {/* LOGO SECTION */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          mb: 4,
          px: 1,
        }}
      >
        <Box
          sx={{
            width: 45,
            height: 45,
            borderRadius: 2,
            bgcolor: "#1e293b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaBuilding size={24} color="#38bdf8" />
        </Box>

        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: 18 }}>HRMS</Typography>
          <Typography sx={{ fontSize: 12, color: "#64748b" }}>
            Human Resources
          </Typography>
        </Box>
      </Box>

      {/* MENU */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.label}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                px: 2,
                py: 1.2,
                mb: 1,
                bgcolor: active ? "#0f172a" : "transparent",
                "&:hover": { bgcolor: "#1e293b" },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 32,
                  color: active ? "#38bdf8" : "#cbd5f5",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 15,
                  fontWeight: active ? 700 : 500,
                  sx: { color: active ? "#e5e7eb" : "#cbd5f5" },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {/* LOGOUT BUTTON */}
      <ListItemButton
        onClick={logout}
        sx={{
          borderRadius: 2,
          px: 2,
          py: 1.2,
          bgcolor: "transparent",
          "&:hover": { bgcolor: "#1e293b" },
          mt: 2,
        }}
      >
        <ListItemIcon sx={{ minWidth: 32, color: "#f87171" }}>
          <LogoutIcon />
        </ListItemIcon>
        <ListItemText
          primary="Logout"
          primaryTypographyProps={{
            fontSize: 15,
            fontWeight: 700,
            sx: { color: "#fca5a5" },
          }}
        />
      </ListItemButton>

      <Typography
        sx={{
          mt: 2,
          fontSize: 11,
          color: "#6b7280",
          textAlign: "left",
          ml: 1,
        }}
      >
        v1.0 • Built by You
      </Typography>
    </Box>
  );
}
