import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, ClipboardCheck, Users } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();
    // On récupère le rôle directement depuis la source de vérité
    const role = localStorage.getItem('role');
    
    const isActive = (path) => location.pathname === path;

    // Si pas de rôle, on n'affiche rien du tout pour éviter le flash
    if (!role) return null;

    return (
        <div className="sidebar-container" style={{
            width: '260px',
            minHeight: '90vh',
            background: '#2c3e50', // Fond sombre solide pour éviter le blanc sur blanc
            borderRadius: '20px',
            padding: '25px 15px',
            margin: '10px',
            color: 'white'
        }}>
            <div className="text-center mb-4">
                <h5 className="fw-bold text-uppercase" style={{fontSize: '0.9rem', opacity: 0.7}}>
                    Portail {role}
                </h5>
            </div>

            <nav className="nav flex-column gap-2">
                {(role === 'enseignant' || role === 'admin') && (
                    <Link to="/enseignant/dashboard" className={`nav-link d-flex align-items-center gap-3 p-3 rounded-3 text-white ${isActive('/enseignant/dashboard') ? 'bg-primary shadow' : 'opacity-75'}`}>
                        <ClipboardCheck size={20} /> <span>Saisie des Notes</span>
                    </Link>
                )}

                {(role === 'etudiant' || role === 'admin') && (
                    <Link to="/etudiant/dashboard" className={`nav-link d-flex align-items-center gap-3 p-3 rounded-3 text-white ${isActive('/etudiant/dashboard') ? 'bg-primary shadow' : 'opacity-75'}`}>
                        <GraduationCap size={20} /> <span>Mon Bulletin</span>
                    </Link>
                )}
                
                {role === 'admin' && (
                    <Link to="/etudiants" className={`nav-link d-flex align-items-center gap-3 p-3 rounded-3 text-white ${isActive('/etudiants') ? 'bg-primary shadow' : 'opacity-75'}`}>
                        <Users size={20} /> <span>Inscriptions</span>
                    </Link>
                )}
            </nav>
        </div>
    );
};

export default Sidebar;