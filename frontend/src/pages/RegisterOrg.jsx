import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Tabs,
  Tab,
  Alert,
} from "@mui/material";
import GroupIcon from "@mui/icons-material/Group";
import api from "../api/api";

export default function RegisterOrg() {
  const [orgName, setOrgName] = useState("");
  const [adminName, setAdminName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async () => {
    try {
      setErr("");
      const res = await api.post("/auth/register", {
        orgName,
        adminName,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch (e) {
      setErr(e?.response?.data?.error || "Registration failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box textAlign="center" mb={2}>
          <GroupIcon sx={{ fontSize: 60, color: "#2563eb" }} />
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
            HRMS
          </Typography>
          <Typography sx={{ color: "#64748b", mb: 3 }}>
            Create your organization
          </Typography>
        </Box>

        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Tabs
            value={1}
            centered
            sx={{ mb: 3 }}
            onChange={(e, v) => v === 0 && (window.location.href = "/login")}
          >
            <Tab label="Login" />
            <Tab label="Sign Up" />
          </Tabs>

          {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

          <TextField
            fullWidth
            label="Organisation Name"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Admin Name"
            value={adminName}
            onChange={(e) => setAdminName(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Button fullWidth variant="contained" size="large" onClick={submit}>
            Create Account
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
