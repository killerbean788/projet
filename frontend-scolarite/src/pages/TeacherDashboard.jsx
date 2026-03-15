import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import { BookOpen, UserCheck, BarChart3 } from 'lucide-react';
import API from '../api/axios';
import SaisieNotesEnseignant from './SaisieNotesEnseignant';

const TeacherDashboard = () => {
    const [mesCours, setMesCours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCours, setSelectedCours] = useState(null);

    useEffect(() => {
        // On récupère les cours assignés à cet enseignant
        API.get('/enseignant/mes-cours')
            .then(res => {
                setMesCours(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Erreur cours:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

    return (
        <Container className="py-5">
            <h2 className="mb-4 fw-bold">Tableau de Bord Enseignant</h2>
            
            {!selectedCours ? (
                <Row>
                    <h5 className="text-muted mb-4">Sélectionnez une matière pour saisir les notes :</h5>
                    {mesCours.map(cours => (
                        <Col md={4} key={cours.id} className="mb-4">
                            <Card className="h-100 shadow-sm border-0 hover-shadow" style={{ cursor: 'pointer' }} onClick={() => setSelectedCours(cours)}>
                                <Card.Body className="text-center p-4">
                                    <div className="rounded-circle bg-primary bg-opacity-10 p-3 d-inline-block mb-3">
                                        <BookOpen className="text-primary" size={32} />
                                    </div>
                                    <Card.Title className="fw-bold">{cours.nom}</Card.Title>
                                    <Card.Text className="text-muted">
                                        Filière : {cours.filiere?.nom || 'Générale'}<br/>
                                        Coefficient : {cours.coefficient}
                                    </Card.Text>
                                    <Button variant="outline-primary" className="w-100 mt-2">
                                        Gérer les notes
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <div>
                    <Button variant="link" className="mb-3 text-decoration-none p-0" onClick={() => setSelectedCours(null)}>
                        &larr; Retour à la liste des cours
                    </Button>
                    <SaisieNotesEnseignant 
                        coursId={selectedCours.id} 
                        coursNom={selectedCours.nom} 
                        coefficientCours={selectedCours.coefficient} 
                    />
                </div>
            )}
        </Container>
    );
};

export default TeacherDashboard;