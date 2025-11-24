import React, { useEffect, useState } from "react";
import {
  Button,
  Paper,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Divider,
  Box,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import api from "../api/api";
import TeamForm from "../components/Teams/TeamForm";

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const fetchTeams = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const deleteTeam = async (id) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;
    await api.delete(`/teams/${id}`);
    fetchTeams();
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Teams
      </Typography>

      <Button
        variant="contained"
        sx={{ mb: 3 }}
        onClick={() => {
          setEdit(null);
          setOpen(true);
        }}
      >
        Add Team
      </Button>

      {/* TEAM CARDS */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {teams.map((team) => (
          <Card key={team.id} sx={{ borderRadius: 3, p: 1 }}>
            <CardContent>
              <Typography variant="h6">{team.name}</Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                {team.description || "No description provided"}
              </Typography>

              <Divider sx={{ my: 1 }} />

              <Typography variant="caption" color="text.secondary">
                Team ID: {team.id}
              </Typography>
            </CardContent>

            <CardActions sx={{ justifyContent: "flex-end" }}>
              <IconButton
                color="primary"
                onClick={() => {
                  setEdit(team);
                  setOpen(true);
                }}
              >
                <EditIcon />
              </IconButton>

              <IconButton color="error" onClick={() => deleteTeam(team.id)}>
                <DeleteIcon />
              </IconButton>
            </CardActions>
          </Card>
        ))}

        {teams.length === 0 && (
          <Paper sx={{ p: 3, textAlign: "center" }}>
            No teams found. Create one!
          </Paper>
        )}
      </Box>

      <TeamForm open={open} setOpen={setOpen} onSaved={fetchTeams} edit={edit} />
    </Container>
  );
}

