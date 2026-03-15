/* eslint-disable react-refresh/only-export-components */
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('lucas.petit@etud.univ.fr');
    const [password, setPassword] = useState('password');
    const [activeRole, setActiveRole] = useState('etudiant'); // purement visuel pour l'instant
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8000/api/login', { email, password });

            const { token, role, user } = res.data;

            localStorage.setItem('token', token);
            if (role) {
                localStorage.setItem('role', role);
            }
            if (user?.id) {
                localStorage.setItem('user_id', user.id);
                if (role === 'etudiant') {
                    localStorage.setItem('studentId', user.id.toString());
                }
            }
            const fullName = [user?.prenom, user?.nom].filter(Boolean).join(' ');
            if (fullName) {
                localStorage.setItem('user_name', fullName);
            }

            if (typeof onLoginSuccess === 'function') {
                onLoginSuccess();
            }

            const targetRole = role || 'etudiant';
            navigate(`/${targetRole}/dashboard`);
        } catch (err) {
            console.error(err);
            alert('Identifiants incorrects');
        }
    };

    const roleButtonClass = (role) =>
        `btn btn-sm rounded-pill px-3 ${activeRole === role ? 'btn-primary' : 'btn-light border-0 text-muted'}`;

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                fontFamily:
                    "'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            }}
        >
            {/* Colonne gauche : formulaire */}
            <div
                className="d-flex flex-column justify-content-between"
                style={{ flex: 1, padding: '32px 48px', backgroundColor: '#f9fafb' }}
            >
                <div>
                    <button
                        type="button"
                        className="btn btn-link p-0 mb-4 text-muted small"
                        onClick={() => navigate('/')}
                    >
                        ← Retour à l&apos;accueil
                    </button>

                    <div className="mb-4">
                        <div
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 14,
                                background: '#4f46e5',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                marginBottom: 16,
                                fontWeight: 700,
                            }}
                        >
                            EM
                        </div>
                        <h2 className="fw-bold mb-1">Bon retour !</h2>
                        <p className="text-muted mb-4">
                            Heureux de vous revoir sur EduManager.
                        </p>
                    </div>

                    <div className="mb-4">
                        <div className="small text-muted mb-2">
                            Se connecter en tant que
                        </div>
                        <div className="btn-group gap-2 d-flex" role="group">
                            <button
                                type="button"
                                className={roleButtonClass('etudiant')}
                                onClick={() => setActiveRole('etudiant')}
                            >
                                Étudiant
                            </button>
                            <button
                                type="button"
                                className={roleButtonClass('enseignant')}
                                onClick={() => setActiveRole('enseignant')}
                            >
                                Enseignant
                            </button>
                            <button
                                type="button"
                                className={roleButtonClass('admin')}
                                onClick={() => setActiveRole('admin')}
                            >
                                Admin
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleLogin} className="mt-3" style={{ maxWidth: 380 }}>
                        <div className="mb-3">
                            <label className="form-label small text-muted">Adresse email</label>
                            <input
                                type="email"
                                className="form-control form-control-lg rounded-3"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="exemple@ecole.fr"
                            />
                        </div>
                        <div className="mb-2">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                                <label className="form-label small text-muted mb-0">
                                    Mot de passe
                                </label>
                                <span className="small text-primary" style={{ cursor: 'pointer' }}>
                                    Oublié ?
                                </span>
                            </div>
                            <input
                                type="password"
                                className="form-control form-control-lg rounded-3"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-100 rounded-3 mt-3 fw-semibold"
                        >
                            Accéder à mon portail
                        </button>
                        <p className="small text-muted mt-3">
                            Pas encore de compte ?{' '}
                            <Link to="/register" className="text-primary fw-semibold">
                                Inscrivez-vous
                            </Link>
                        </p>
                    </form>
                </div>
            </div>

            {/* Colonne droite : panneau coloré */}
            <div
                className="d-none d-md-flex flex-column justify-content-between text-white"
                style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                    padding: '48px 40px',
                }}
            >
                <div />
                <div>
                    <h3 className="fw-bold mb-3" style={{ maxWidth: 420 }}>
                        &quot;Ma vie d&apos;étudiant est tellement plus simple maintenant.&quot;
                    </h3>
                    <p className="mb-0 small text-white-50">
                        — Akakpo Dieudonnée, Ingénieur
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;