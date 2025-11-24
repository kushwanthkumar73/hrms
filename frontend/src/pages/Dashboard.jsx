import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  CircularProgress,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import GroupsIcon from "@mui/icons-material/Groups";
import HistoryIcon from "@mui/icons-material/History";
import BusinessIcon from "@mui/icons-material/Business";

import api from "../api/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get("/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error("Dashboard stats error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const StatCard = ({ title, value, icon, color }) => (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 18px 40px rgba(15,23,42,0.06)",
      }}
    >
      <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar
          sx={{
            bgcolor: color,
            width: 42,
            height: 42,
          }}
        >
          {icon}
        </Avatar>
        <Box>
          <Typography sx={{ fontSize: 14, color: "#6b7280", mb: 0.5 }}>
            {title}
          </Typography>
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: "#020617" }}>
            {value}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );

  if (loading || !stats) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Typography
        variant="h4"
        sx={{ fontWeight: 800, color: "#020617", mb: 1 }}
      >
        Dashboard
      </Typography>
      <Typography sx={{ fontSize: 16, color: "#6b7280", mb: 4 }}>
        Welcome back, <b>{stats.user || "User"}</b> – managing{" "}
        <b>{stats.employees}</b> employees across <b>{stats.teams}</b> teams.
      </Typography>

      {/* Stat cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Total Employees"
            value={stats.employees}
            icon={<PeopleIcon />}
            color="#dbeafe"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Total Teams"
            value={stats.teams}
            icon={<GroupsIcon />}
            color="#dcfce7"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Activity Logs (7 days)"
            value={stats.recentLogs}
            icon={<HistoryIcon />}
            color="#fef3c7"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Organisation"
            value={stats.organisation || "—"}
            icon={<BusinessIcon />}
            color="#e0f2fe"
          />
        </Grid>
      </Grid>
    </Box>
  );
}

