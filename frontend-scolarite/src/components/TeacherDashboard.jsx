/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import API from '../api/axios';

const TeacherDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [etudiants, setEtudiants] = useState([]);
    const [notes, setNotes] = useState({}); // Pour stocker les notes par étudiant localement
    const [message, setMessage] = useState("");

    // Charger les cours de l'enseignant au montage
    useEffect(() => {
        API.get('/mes-cours')
            .then(res => {
                setCourses(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Erreur API cours:", err);
                setLoading(false);
            });
    }, []);

    // Charger les étudiants quand un cours est sélectionné
    useEffect(() => {
        if (selectedCourse) {
            setLoading(true);
            API.get(`/cours/${selectedCourse.id}/etudiants`)
                .then(res => {
                    setEtudiants(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Erreur API étudiants:", err);
                    setLoading(false);
                });
        }
    }, [selectedCourse]);

    const handleNoteChange = (etudiantId, valeur) => {
        setNotes({ ...notes, [etudiantId]: valeur });
    };

    const validerNote = async (etudiantId) => {
        const valeur = notes[etudiantId];
        if (!valeur || valeur < 0 || valeur > 20) {
            alert("Veuillez saisir une note valide entre 0 et 20");
            return;
        }

        try {
            const response = await API.post('/notes/enregistrer', {
                etudiant_id: etudiantId,
                cours_id: selectedCourse.id,
                valeur: valeur
            });
            setMessage(`✅ Note enregistrée pour l'étudiant #${etudiantId}`);
            setTimeout(() => setMessage(""), 3000);
        } catch (err) {
            console.error("Erreur API enregistrement:", err);
            setMessage("❌ Erreur lors de l'enregistrement");
        }
    };

    if (loading && !selectedCourse) return <div className="text-center p-5">Chargement...</div>;

    return (
        <div className="section fade-in">
            <div className="section-header border-bottom pb-3 mb-4 d-flex justify-content-between align-items-center">
                <h2>🏫 Espace Enseignant</h2>
                {selectedCourse && (
                    <button className="btn btn-outline-secondary" onClick={() => setSelectedCourse(null)}>
                        ← Retour aux cours
                    </button>
                )}
            </div>

            {message && <div className="alert alert-info">{message}</div>}

            {!selectedCourse ? (
                <div className="row g-4">
                    {courses.map(course => (
                        <div key={course.id} className="col-md-6">
                            <div className="card shadow-sm p-4 border-0 h-100">
                                <h5 className="fw-bold">{course.libelle}</h5>
                                <p className="text-muted small">Code: {course.code}</p>
                                <button className="btn btn-primary mt-auto" onClick={() => setSelectedCourse(course)}>
                                    📝 Saisir les Notes
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card border-0 shadow-sm p-4">
                    <h4>Saisie : {selectedCourse.libelle}</h4>
                    <table className="table mt-4">
                        <thead className="table-light">
                            <tr>
                                <th>Nom de l'étudiant</th>
                                <th>Note / 20</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {etudiants.length > 0 ? etudiants.map(etudiant => (
                                <tr key={etudiant.id}>
                                    <td>{etudiant.prenom} {etudiant.nom}</td>
                                    <td>
                                        <input 
                                            type="number" 
                                            className="form-control w-75" 
                                            value={notes[etudiant.id] || ""}
                                            onChange={(e) => handleNoteChange(etudiant.id, e.target.value)}
                                            placeholder="0.00"
                                            max="20" min="0"
                                        />
                                    </td>
                                    <td>
                                        <button className="btn btn-success btn-sm" onClick={() => validerNote(etudiant.id)}>
                                            Enregistrer
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="3" className="text-center">Aucun étudiant inscrit à ce cours.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TeacherDashboard;