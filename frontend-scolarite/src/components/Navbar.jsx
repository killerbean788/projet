import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, UserCircle, LogIn, UserPlus } from 'lucide-react';

const AppNavbar = ({ onLogout }) => {
  const navigate = useNavigate();
  
  // On vérifie si un token existe pour savoir si l'utilisateur est connecté
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('user_name') || 'Utilisateur';

  const handleLogout = () => {
    localStorage.clear();
    if (typeof onLogout === 'function') {
      onLogout();
    }
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg border-bottom bg-white sticky-top px-4" style={{ height: '70px', zIndex: 1000 }}>
      <div className="container-fluid">
        <Link to="/" className="navbar-brand fw-bold text-primary text-decoration-none">
            UNIVERSITÉ NUMÉRIQUE
        </Link>
        
        <div className="d-flex align-items-center gap-3">
          {token ? (
            /* --- AFFICHAGE SI CONNECTÉ --- */
            <>
              <div className="d-flex align-items-center gap-2 bg-light px-3 py-1 rounded-pill">
                <UserCircle size={20} className="text-primary" />
                <span className="small fw-bold">{userName}</span>
              </div>
              
              <button onClick={handleLogout} className="btn btn-outline-danger btn-sm rounded-pill d-flex align-items-center gap-2">
                <LogOut size={16} />
                Déconnexion
              </button>
            </>
          ) : (
            /* --- AFFICHAGE SI DÉCONNECTÉ (Tes nouveaux boutons) --- */
            <>
              <Link to="/login" className="btn btn-outline-primary btn-sm rounded-pill d-flex align-items-center gap-2">
                <LogIn size={16} />
                Connexion
              </Link>
              
              <Link to="/register" className="btn btn-primary btn-sm rounded-pill d-flex align-items-center gap-2 text-white">
                <UserPlus size={16} />
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;