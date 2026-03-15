import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import API from "../api/axios";

const MarkAbsenceModal = ({ show, onHide, onSuccess }) => {
    const [etudiants, setEtudiants] = useState([]);
    const [cours, setCours] = useState([]);
    const [formData, setFormData] = useState({
        etudiant_id: '',
        cours_id: '',
        date: new Date().toISOString().split('T')[0],
        justifiee: false,
        motif: ''
    });

    useEffect(() => {
        if (show) {
            // 1. Charger les étudiants
            API.get('/etudiants')
                .then(res => setEtudiants(res.data))
                .catch(err => console.error("Erreur étudiants:", err));

            // 2. Charger les cours via le planning
            API.get('/planning')
                .then(res => {
                    if (res.data && res.data.length > 0) {
                        // Extraction sécurisée des cours uniques
                        const uniqueCours = Array.from(new Set(res.data.map(p => JSON.stringify(p.cours))))
                                                 .map(c => JSON.parse(c));
                        setCours(uniqueCours);
                    }
                })
                .catch(err => console.error("Erreur planning:", err));
        }
    }, [show]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Envoi des données à Laravel
            await API.post('/absences/marquer', formData);
            
            alert("Absence enregistrée avec succès !");
            
            // Appels sécurisés des fonctions de retour
            if (typeof onSuccess === 'function') onSuccess();
            if (typeof onHide === 'function') onHide();
            
        } catch (err) {
            console.error("Détails erreur API:", err.response?.data);
            alert("Erreur: " + (err.response?.data?.message || "Impossible d'enregistrer l'absence"));
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Signaler une Absence</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit}>
                    {/* Sélection Étudiant */}
                    <Form.Group className="mb-3">
                        <Form.Label>Étudiant</Form.Label>
                        <Form.Select 
                            required 
                            value={formData.etudiant_id}
                            onChange={e => setFormData({...formData, etudiant_id: e.target.value})}
                        >
                            <option value="">Sélectionner l'étudiant...</option>
                            {etudiants.map(e => (
                                <option key={e.id} value={e.id}>{e.nom} {e.prenom}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    {/* Sélection Cours */}
                    <Form.Group className="mb-3">
                        <Form.Label>Cours concerné</Form.Label>
                        <Form.Select 
                            required 
                            value={formData.cours_id}
                            onChange={e => setFormData({...formData, cours_id: e.target.value})}
                        >
                            <option value="">Sélectionner le cours...</option>
                            {cours.map(c => (
                                <option key={c.id} value={c.id}>{c.libelle}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Date</Form.Label>
                            <Form.Control 
                                type="date" 
                                value={formData.date} 
                                onChange={e => setFormData({...formData, date: e.target.value})} 
                            />
                        </Col>
                        <Col className="d-flex align-items-end">
                            <Form.Check 
                                type="switch" 
                                label="Justifiée ?" 
                                id="justified-switch"
                                checked={formData.justifiee}
                                onChange={e => setFormData({...formData, justifiee: e.target.checked})}
                            />
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Motif (si justifiée)</Form.Label>
                        <Form.Control 
                            as="textarea" 
                            rows={2} 
                            placeholder="Ex: Certificat médical..."
                            value={formData.motif}
                            onChange={e => setFormData({...formData, motif: e.target.value})} 
                        />
                    </Form.Group>

                    <Button type="submit" variant="danger" className="w-100 fw-bold">
                        ENREGISTRER L'ABSENCE
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default MarkAbsenceModal;