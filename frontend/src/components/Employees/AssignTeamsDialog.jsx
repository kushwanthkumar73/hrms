import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  List,
  ListItem,
  CircularProgress,
  Box
} from '@mui/material';
import api from '../../api/api';

export default function AssignTeamsDialog({ open, setOpen, employee, onSaved }) {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(new Set());

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    Promise.all([
      api.get('/teams'),
      api.get(`/employees/${employee?.id}`)
    ])
    .then(([tres, eres]) => {
      setTeams(tres.data || []);
      const empTeams = (eres.data && eres.data.Teams) ? eres.data.Teams.map(t=>t.id) : [];
      setSelected(new Set(empTeams));
    })
    .catch(err => {
      console.error(err);
      setSelected(new Set());
    })
    .finally(()=>setLoading(false));
  }, [open, employee]);

  const toggle = (teamId) => {
    const s = new Set(selected);
    if (s.has(teamId)) s.delete(teamId);
    else s.add(teamId);
    setSelected(s);
  };

  const save = async () => {
    if (!employee) return;
    setLoading(true);
    try {
      // Fetch current team membership again for safe diffing
      const empRes = await api.get(`/employees/${employee.id}`);
      const current = (empRes.data && empRes.data.Teams) ? empRes.data.Teams.map(t=>t.id) : [];
      const newSet = Array.from(selected);

      // compute toAssign and toUnassign
      const toAssign = newSet.filter(id => !current.includes(id));
      const toUnassign = current.filter(id => !newSet.includes(id));

      // perform assignments (sequentially to keep backend simple)
      for (const teamId of toAssign) {
        await api.post('/employees/assign', { employeeId: employee.id, teamId });
      }
      for (const teamId of toUnassign) {
        await api.post('/employees/unassign', { employeeId: employee.id, teamId });
      }

      onSaved && onSaved();
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert('Failed to save assignments. See console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
      <DialogTitle>Assign Teams - {employee?.first_name} {employee?.last_name}</DialogTitle>
      <DialogContent>
        {loading ? (
          <Box sx={{display:'flex', justifyContent:'center', p:2}}>
            <CircularProgress />
          </Box>
        ) : (
          <List>
            {teams.map(team => (
              <ListItem key={team.id} dense>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selected.has(team.id)}
                      onChange={() => toggle(team.id)}
                    />
                  }
                  label={`${team.name} ${team.description ? `— ${team.description}` : ''}`}
                />
              </ListItem>
            ))}
            {teams.length === 0 && <div style={{padding:12}}>No teams created yet.</div>}
          </List>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)} disabled={loading}>Cancel</Button>
        <Button onClick={save} variant="contained" disabled={loading}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}
