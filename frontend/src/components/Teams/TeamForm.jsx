import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
} from "@mui/material";
import api from "../../api/api";

export default function TeamForm({ open, setOpen, onSaved, edit }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (edit) {
      setName(edit.name || "");
      setDesc(edit.description || "");
    } else {
      setName("");
      setDesc("");
    }
  }, [edit, open]);

  const save = async () => {
    if (edit) {
      await api.put(`/teams/${edit.id}`, {
        name,
        description: desc,
      });
    } else {
      await api.post("/teams", {
        name,
        description: desc,
      });
    }

    onSaved();
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogTitle>{edit ? "Edit Team" : "Add Team"}</DialogTitle>

      <DialogContent sx={{ display: "grid", gap: 2, minWidth: 400, mt: 1 }}>
        <TextField
          label="Team Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
        <TextField
          label="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)}>Cancel</Button>
        <Button variant="contained" onClick={save}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
