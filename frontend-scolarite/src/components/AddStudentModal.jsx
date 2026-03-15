import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import API from "../api/axios"; // Utilise "import" et non "importer"

const AddStudentModal = ({ show, onHide, onSuccess }) => {
    const [filieres, setFilieres] = useState([]);
    const [formData, setFormData] = useState({ nom: '', prenom: '', matricule: '', filiere_id: '' });

    useEffect(() => {
        if (show) {
            API.get('/filieres').then(res => setFilieres(res.data));
        }
    }, [show]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/etudiants', formData);
            onSuccess(); // Rafraîchit le tableau
            onHide();    // Ferme la modal
        } catch (err) {
            alert("Erreur: " + err.response?.data?.message || "Erreur serveur");
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered size="lg" className="border-0">
            <Modal.Header closeButton className="border-0 bg-light">
                <Modal.Title className="fw-bold">Nouvelle Inscription</Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-4">
                <Form onSubmit={handleSubmit}>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Label>Nom</Form.Label>
                            <Form.Control required className="rounded-3" onChange={e => setFormData({...formData, nom: e.target.value})} />
                        </Col>
                        <Col md={6}>
                            <Form.Label>Prénom</Form.Label>
                            <Form.Control required className="rounded-3" onChange={e => setFormData({...formData, prenom: e.target.value})} />
                        </Col>
                    </Row>
                    <Row className="mb-4">
                        <Col md={6}>
                            <Form.Label>Matricule</Form.Label>
                            <Form.Control required className="rounded-3" placeholder="ETU-000" onChange={e => setFormData({...formData, matricule: e.target.value})} />
                        </Col>
                        <Col md={6}>
                            <Form.Label>Filière</Form.Label>
                            <Form.Select required className="rounded-3" onChange={e => setFormData({...formData, filiere_id: e.target.value})}>
                                <option value="">Choisir une filière...</option>
                                {filieres.map(f => <option key={f.id} value={f.id}>{f.nom}</option>)}
                            </Form.Select>
                        </Col>
                    </Row>
                    <Button type="submit" variant="primary" className="w-100 py-3 fw-bold rounded-3">
                        VALIDER L'INSCRIPTION
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default AddStudentModal;