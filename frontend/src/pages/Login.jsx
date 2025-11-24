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

export default function Login() {
  const [tab, setTab] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async () => {
    try {
      setErr("");
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", res.data.name);
      window.location.href = "/";
    } catch (e) {
      setErr(e?.response?.data?.error || "Login failed");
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
            Human Resource Management System
          </Typography>
        </Box>

        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3,
            backdropFilter: "blur(10px)",
          }}
        >
          <Tabs value={tab} onChange={(e, v) => setTab(v)} centered sx={{ mb: 3 }}>
            <Tab label="Login" />
            <Tab label="Sign Up" onClick={() => (window.location.href = "/register")} />
          </Tabs>

          <Typography variant="h5" sx={{ mb: 2 }}>
            Welcome Back
          </Typography>
          <Typography sx={{ color: "#64748b", mb: 3 }}>
            Enter your credentials to access your account
          </Typography>

          {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

          <TextField
            fullWidth
            label="Email"
            placeholder="you@company.com"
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
            Login
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
