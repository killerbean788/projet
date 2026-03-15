import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap';
import API from "../api/axios";

const AddNoteModal = ({ show, onHide, coursId, coursNom }) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        inscription_id: '',
        valeur: '',
        type: 'Devoir'
    });

    // Charger les étudiants du cours au moment de l'ouverture
    useEffect(() => {
        if (show && coursId) {
            setError(null);
            API.get(`/cours/${coursId}/inscriptions`)
                .then(res => setStudents(res.data))
                .catch(err => {
                    console.error("Erreur chargement:", err);
                    setError("Impossible de charger la liste des étudiants.");
                });
        }
    }, [show, coursId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await API.post('/notes/ajouter', formData);
            alert("Note enregistrée !");
            setFormData({ ...formData, valeur: '' }); // On garde le type mais on vide la note
            onHide();
        } catch (err) {
            console.error("Erreur enregistrement:", err);
            setError("Erreur lors de l'enregistrement. Vérifiez si la note existe déjà.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Saisie : {coursNom}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    {error && <Alert variant="danger">{error}</Alert>}
                    
                    <Form.Group className="mb-3">
                        <Form.Label className="fw-bold">Étudiant</Form.Label>
                        <Form.Select 
                            required 
                            value={formData.inscription_id}
                            onChange={(e) => setFormData({...formData, inscription_id: e.target.value})}
                        >
                            <option value="">Choisir un étudiant...</option>
                            {students.map(ins => (
                                <option key={ins.id} value={ins.id}>
                                    {ins.etudiant.nom} {ins.etudiant.prenom}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-bold">Note / 20</Form.Label>
                                <Form.Control 
                                    type="number" step="0.25" min="0" max="20" required
                                    value={formData.valeur}
                                    onChange={(e) => setFormData({...formData, valeur: e.target.value})}
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-bold">Type</Form.Label>
                                <Form.Select 
                                    value={formData.type}
                                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                                >
                                    <option value="Devoir">Devoir</option>
                                    <option value="Examen">Examen</option>
                                </Form.Select>
                            </Form.Group>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onHide}>Annuler</Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? <Spinner size="sm" /> : "Valider"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default AddNoteModal;