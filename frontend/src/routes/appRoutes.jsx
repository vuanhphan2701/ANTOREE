import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Notes from '../pages/Notes';
import Login from '../pages/Login';
import Register from '../pages/Register';
import PublicNote from '../pages/PublicNote';
import Navbar from '../components/layout/Navbar';

export default function AppRoutes() {
  const token = localStorage.getItem('token');

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/notes" element={token ? <Notes /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/public/notes/:token" element={<PublicNote />} />
      </Routes>
    </>
  );
}
