/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import { Table, Form, Card, Alert, Badge, Spinner } from 'react-bootstrap';
import { CheckCircle, AlertCircle } from 'lucide-react';
import API from '../api/axios';

const SaisieNotesEnseignant = ({ coursId, coursNom, coefficientCours }) => {
    // 1. Initialisation des états
    const [etudiants, setEtudiants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState({ type: '', msg: '' });

    // 2. Chargement des données
    useEffect(() => {
        let isMounted = true; // Empêche les fuites de mémoire

        if (coursId) {
            setLoading(true);
            API.get('/etudiants')
                .then(res => {
                    if (isMounted) {
                        setEtudiants(res.data);
                        setLoading(false);
                    }
                })
                .catch(err => {
                    if (isMounted) {
                        console.error("Erreur API:", err);
                        setLoading(false);
                    }
                });
        }

        return () => { isMounted = false; };
    }, [coursId]);

    // 3. Action de sauvegarde
    const handleSaveNote = async (etudiantId, valeur) => {
        // Validation locale simple
        if (valeur === "" || valeur < 0 || valeur > 20) return;

        try {
            await API.post('/notes/ajouter', {
                etudiant_id: etudiantId,
                cours_id: coursId,
                valeur: valeur,
                coefficient: coefficientCours
            });
            
            setStatus({ type: 'success', msg: 'Note enregistrée !' });
            setTimeout(() => setStatus({ type: '', msg: '' }), 2000);
        } catch (err) {
            console.error("Erreur enregistrement:", err);
            setStatus({ type: 'danger', msg: 'Échec de la sauvegarde' });
        }
    };

    // Rendu conditionnel pour le chargement
    if (loading) {
        return (
            <div className="text-center p-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2">Chargement de la liste...</p>
            </div>
        );
    }

    return (
        <Card className="shadow-sm border-0 mt-4">
            <Card.Header className="bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
                <div>
                    <h5 className="mb-0 fw-bold">Saisie des Notes</h5>
                    <small className="text-muted">Matière : {coursNom || 'Non définie'}</small>
                </div>
                <Badge bg="info" className="px-3 py-2 text-dark">Coefficient : {coefficientCours}</Badge>
            </Card.Header>

            <Card.Body>
                {status.msg && (
                    <Alert variant={status.type} className="py-2 d-flex align-items-center gap-2">
                        {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                        {status.msg}
                    </Alert>
                )}

                <Table hover responsive className="align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Nom & Prénoms</th>
                            <th className="text-center" style={{ width: '160px' }}>Note / 20</th>
                            <th className="text-center">Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        {etudiants.length > 0 ? (
                            etudiants.map((etudiant) => (
                                <tr key={etudiant.id}>
                                    <td className="fw-medium text-uppercase">{etudiant.nom} {etudiant.prenom}</td>
                                    <td>
                                        <Form.Control 
                                            type="number"
                                            step="0.25"
                                            min="0"
                                            max="20"
                                            placeholder="00.00"
                                            className="text-center fw-bold border-primary-subtle"
                                            onBlur={(e) => handleSaveNote(etudiant.id, e.target.value)}
                                        />
                                    </td>
                                    <td className="text-center">
                                        <span className="badge bg-light text-muted border">Auto-save</span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="text-center p-4 text-muted">Aucun étudiant inscrit.</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    );
};

export default SaisieNotesEnseignant;