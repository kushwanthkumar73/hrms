import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import RegisterOrg from './pages/RegisterOrg';
import Dashboard from './pages/Dashboard';
import EmployeesPage from './pages/EmployeesPage';
import TeamsPage from './pages/TeamsPage';
import LogsPage from './pages/LogsPage';
import Layout from './components/Layout/AppBar';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<RegisterOrg/>} />
        <Route path="/" element={<PrivateRoute><Layout><Dashboard/></Layout></PrivateRoute>} />
        <Route path="/employees" element={<PrivateRoute><Layout><EmployeesPage/></Layout></PrivateRoute>} />
        <Route path="/teams" element={<PrivateRoute><Layout><TeamsPage/></Layout></PrivateRoute>} />
        <Route path="/logs" element={<PrivateRoute><Layout><LogsPage/></Layout></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

