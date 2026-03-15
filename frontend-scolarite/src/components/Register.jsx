import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';

const Register = () => {
    const [formData, setFormData] = useState({ nom: '', prenom: '', email: '', password: '', role: 'etudiant' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/register', formData);
            alert("Compte créé ! Connectez-vous.");
            navigate('/login');
        } catch (err) {
            console.error("Erreur inscription:", err);
            alert("Erreur lors de l'inscription");
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
            <div className="section fade-in" style={{ maxWidth: '450px', width: '100%', padding: '40px' }}>
                <h3 className="text-center fw-bold mb-4">Créer un compte</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="small fw-bold">Nom</label>
                        <input type="text" className="form-control" required onChange={e => setFormData({...formData, nom: e.target.value})} />
                    </div>
                    <div className="mb-3">
                        <label className="small fw-bold">Prénom</label>
                        <input type="text" className="form-control" required onChange={e => setFormData({...formData, prenom: e.target.value})} />
                    </div>
                    <div className="mb-3">
                        <label className="small fw-bold">Email</label>
                        <input type="email" className="form-control" required onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div className="mb-3">
                        <label className="small fw-bold">Mot de passe</label>
                        <input type="password" className="form-control" required onChange={e => setFormData({...formData, password: e.target.value})} />
                    </div>
                    <div className="mb-4">
                        <label className="small fw-bold">Je suis un :</label>
                        <select className="form-select" onChange={e => setFormData({...formData, role: e.target.value})}>
                            <option value="etudiant">Étudiant</option>
                            <option value="enseignant">Enseignant</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 fw-bold">S'inscrire</button>
                    <p className="text-center mt-3 small">Déjà inscrit ? <Link to="/login">Connexion</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Register;