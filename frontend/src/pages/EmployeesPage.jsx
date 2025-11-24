// src/pages/EmployeesPage.jsx
import React, { useEffect, useState } from "react";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Container,
  Typography,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import GroupAddIcon from "@mui/icons-material/GroupAdd";

import api from "../api/api";
import EmployeeForm from "../components/Employees/EmployeeForm";
import AssignTeamsModal from "../components/AssignTeamsModal";

export default function EmployeesPage() {
  const [emps, setEmps] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const [assignOpen, setAssignOpen] = useState(false);
  const [assignEmployee, setAssignEmployee] = useState(null);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmps(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    await api.delete(`/employees/${id}`);
    fetchEmployees();
  };

  const openAssign = (employee) => {
    setAssignEmployee(employee);
    setAssignOpen(true);
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Employees
      </Typography>

      <Button
        variant="contained"
        sx={{ mb: 2 }}
        onClick={() => {
          setEdit(null);
          setOpen(true);
        }}
      >
        Add Employee
      </Button>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {emps.map((e) => (
              <TableRow key={e.id}>
                <TableCell>{e.id}</TableCell>
                <TableCell>{e.first_name} {e.last_name}</TableCell>
                <TableCell>{e.email}</TableCell>
                <TableCell>{e.phone}</TableCell>

                <TableCell align="right">
                  <IconButton color="primary" onClick={() => { setEdit(e); setOpen(true); }}>
                    <EditIcon />
                  </IconButton>

                  <IconButton color="error" onClick={() => deleteEmployee(e.id)}>
                    <DeleteIcon />
                  </IconButton>

                  <IconButton color="secondary" onClick={() => openAssign(e)}>
                    <GroupAddIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <EmployeeForm open={open} setOpen={setOpen} onSaved={fetchEmployees} edit={edit} />

      <AssignTeamsModal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        employee={assignEmployee}
        onSaved={fetchEmployees}
      />
    </Container>
  );
}
