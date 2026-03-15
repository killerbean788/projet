// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import AppNavbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Register from './components/Register'; 
import Home from './components/Home';         
import TeacherDashboard from './components/TeacherDashboard'; 
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Etudiants from './pages/Etudiants';

function App() {
  const [auth, setAuth] = useState({
    token: localStorage.getItem('token'),
    role: localStorage.getItem('role')
  });

  // Cette fonction sera passée au composant Login
  const updateAuth = () => {
    setAuth({
      token: localStorage.getItem('token'),
      role: localStorage.getItem('role')
    });
  };

  return (
    <Router>
      <div className="app">
        
        {/* Structure pour utilisateur CONNECTÉ */}
        {auth.token ? (
          <>
            <AppNavbar onLogout={updateAuth} />
            <div className="d-flex">
              <Sidebar role={auth.role} />
              {/* On ajoute un padding top pour ne pas être caché par la Navbar fixe */}
              <div className="main-content flex-grow-1" style={{ marginLeft: '280px', paddingTop: '70px', minHeight: '100vh' }}>
                <Routes>
                  <Route path="/enseignant/dashboard" element={
                    <ProtectedRoute roleRequired="enseignant">
                      <div className="section fade-in"><TeacherDashboard /></div>
                    </ProtectedRoute>
                  } />
                  <Route path="/etudiant/dashboard" element={
                    <ProtectedRoute roleRequired="etudiant">
                      <div className="section fade-in"><StudentDashboard /></div>
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/dashboard" element={
                    <ProtectedRoute roleRequired="admin"><AdminDashboard /></ProtectedRoute>
                  } />
                  <Route path="/etudiants" element={<Etudiants />} />
                  
                  {/* Redirections automatiques si déjà connecté */}
                  <Route path="/" element={<Navigate to={`/${auth.role}/dashboard`} replace />} />
                  <Route path="/login" element={<Navigate to={`/${auth.role}/dashboard`} replace />} />
                  <Route path="*" element={<Navigate to={`/${auth.role}/dashboard`} replace />} />
                </Routes>
              </div>
            </div>
          </>
        ) : (
          /* Structure pour utilisateur NON CONNECTÉ */
          <div className="auth-wrapper">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login onLoginSuccess={updateAuth} />} />
              <Route path="/register" element={<Register />} />
              {/* Toute autre route renvoie au login ou home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        )}

      </div>
    </Router>
  );
}

export default App;