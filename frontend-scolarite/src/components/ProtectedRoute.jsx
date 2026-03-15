import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, roleRequired }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    if (!token) return <Navigate to="/login" replace />;

    if (roleRequired) {
        // L'administrateur a accès à tout
        if (userRole !== roleRequired && userRole !== 'admin') {
            return <Navigate to="/login" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;