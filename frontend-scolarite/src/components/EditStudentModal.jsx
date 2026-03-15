import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner } from 'react-bootstrap';
import API from "../api/axios";

const EditStudentModal = ({ show, onHide, student, onSuccess }) => {
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        matricule: '',
        filiere_id: ''
    });
    const [filieres, setFilieres] = useState([]);
    const [loading, setLoading] = useState(false);

    // Charger les données de l'étudiant quand la modal s'ouvre
    useEffect(() => {
        if (student) {
            setFormData({
                nom: student.nom,
                prenom: student.prenom,
                matricule: student.matricule,
                filiere_id: student.filiere_id || ''
            });
        }
        
        // Charger les filières pour le menu déroulant
        API.get('/filieres').then(res => setFilieres(res.data)).catch(console.error);
    }, [student]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Requête PUT pour mettre à jour
            await API.put(`/etudiants/${student.id}`, formData);
            onSuccess(); // Rafraîchit la liste
        } catch (err) {
            console.error("Erreur MAJ:", err);
            alert("Erreur lors de la modification");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton className="border-0">
                <Modal.Title className="fw-bold">Modifier l'étudiant</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label className="small fw-bold">Nom</Form.Label>
                        <Form.Control 
                            value={formData.nom} 
                            onChange={e => setFormData({...formData, nom: e.target.value})} 
                            required 
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label className="small fw-bold">Prénom</Form.Label>
                        <Form.Control 
                            value={formData.prenom} 
                            onChange={e => setFormData({...formData, prenom: e.target.value})} 
                            required 
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label className="small fw-bold">Filière</Form.Label>
                        <Form.Select 
                            value={formData.filiere_id} 
                            onChange={e => setFormData({...formData, filiere_id: e.target.value})}
                        >
                            <option value="">Sélectionner...</option>
                            {filieres.map(f => <option key={f.id} value={f.id}>{f.nom}</option>)}
                        </Form.Select>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer className="border-0">
                    <Button variant="light" onClick={onHide}>Annuler</Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? <Spinner size="sm" /> : "Enregistrer les modifications"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default EditStudentModal;