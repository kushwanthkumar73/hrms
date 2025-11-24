import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
} from '@mui/material';

import api from '../../api/api';

export default function EmployeeForm({ open, setOpen, onSaved, edit }) {
  const [first_name, setFirst] = useState('');
  const [last_name, setLast] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (edit) {
      setFirst(edit.first_name || '');
      setLast(edit.last_name || '');
      setEmail(edit.email || '');
      setPhone(edit.phone || '');
    } else {
      setFirst('');
      setLast('');
      setEmail('');
      setPhone('');
    }
  }, [edit, open]);

  const save = async () => {
    const body = { first_name, last_name, email, phone };

    if (edit) {
      // UPDATE
      await api.put(`/employees/${edit.id}`, body);
    } else {
      // CREATE
      await api.post('/employees', body);
    }

    onSaved();
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogTitle>{edit ? 'Edit Employee' : 'Add Employee'}</DialogTitle>

      <DialogContent sx={{ display: 'grid', gap: 2, minWidth: 400 }}>
        <TextField
          label="First Name"
          value={first_name}
          onChange={(e) => setFirst(e.target.value)}
        />
        <TextField
          label="Last Name"
          value={last_name}
          onChange={(e) => setLast(e.target.value)}
        />
        <TextField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)}>Cancel</Button>
        <Button onClick={save} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
