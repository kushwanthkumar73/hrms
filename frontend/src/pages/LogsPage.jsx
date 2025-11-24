import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Box,
} from "@mui/material";
import api from "../api/api";

export default function LogsPage() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await api.get("/logs");
      setLogs(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load logs.");
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const formatDate = (ts) => {
    if (!ts) return "";
    return new Date(ts).toLocaleString("en-IN", {
      hour12: true,
      timeStyle: "short",
      dateStyle: "medium",
    });
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Recent Activity Logs
      </Typography>

      <Paper sx={{ p: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Action</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Organisation</TableCell>
              <TableCell>Meta Info</TableCell>
              <TableCell>Timestamp</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                {/* Action */}
                <TableCell>
                  <Chip
                    label={log.action}
                    color="primary"
                    variant="outlined"
                    size="small"
                    sx={{ textTransform: "uppercase", fontSize: "0.75rem" }}
                  />
                </TableCell>

                {/* User */}
                <TableCell>
                  {log.User ? (
                    <Typography variant="body2">
                      {log.User.name || log.User.email}
                    </Typography>
                  ) : (
                    <Typography variant="caption" color="text.secondary">
                      System
                    </Typography>
                  )}
                </TableCell>

                {/* Organisation */}
                <TableCell>
                  {log.Organisation ? (
                    <Typography variant="body2">
                      {log.Organisation.name}
                    </Typography>
                  ) : (
                    "-"
                  )}
                </TableCell>

                {/* Meta */}
                <TableCell>
                  <Box
                    sx={{
                      background: "#f4f6f8",
                      p: 1,
                      borderRadius: 1,
                      fontSize: "0.75rem",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {log.meta
                      ? JSON.stringify(log.meta, null, 2)
                      : "No Meta Info"}
                  </Box>
                </TableCell>

                {/* Timestamp */}
                <TableCell>{formatDate(log.created_at)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

