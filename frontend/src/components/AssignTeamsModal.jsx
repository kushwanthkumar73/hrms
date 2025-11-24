// src/components/AssignTeamsModal.jsx
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
  DialogActions,
} from "@mui/material";
import api from "../api/api";

export default function AssignTeamsModal({ open, onClose, employee, onSaved }) {
  const [teams, setTeams] = useState([]);
  const [selectedTeams, setSelectedTeams] = useState([]);

  const loadTeams = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
    setSelectedTeams(employee?.Teams?.map((t) => t.id) || []);
  };

  useEffect(() => {
    if (open) loadTeams();
  }, [open]);

  const toggle = (id) => {
    setSelectedTeams((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const save = async () => {
    await api.put(`/employees/assign`, {
      employeeId: employee.id,
      teamIds: selectedTeams,
    });

    onSaved();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Assign Teams to {employee?.first_name}</DialogTitle>

      <DialogContent>
        <FormGroup>
          {teams.map((t) => (
            <FormControlLabel
              key={t.id}
              control={
                <Checkbox
                  checked={selectedTeams.includes(t.id)}
                  onChange={() => toggle(t.id)}
                />
              }
              label={t.name}
            />
          ))}
        </FormGroup>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={save}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}


