import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import API from '../api/axios';

const StudentDashboard = () => {
    const [bulletin, setBulletin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // ID 1 fixé pour le test, à remplacer par l'ID de l'utilisateur connecté
        API.get('/etudiants/1/bulletin')
            .then(res => {
                setBulletin(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <div className="text-center mt-5">Chargement...</div>;

    return (
        <Container className="py-5">
            <Row className="mb-4 align-items-center">
                <Col>
                    <h2 className="fw-bold mb-0">Mon Espace Étudiant</h2>
                    <p className="text-muted small text-uppercase ls-1">Session 2025-2026</p>
                </Col>
                <Col className="text-end">
                    <Badge bg="primary" className="p-2 fs-6">
                        <GraduationCap size={18} className="me-2"/>
                        {bulletin?.filiere}
                    </Badge>
                </Col>
            </Row>

            {/* Carte de Moyenne Générale */}
            <Row className="mb-4">
                <Col md={12}>
                    <Card className="border-0 shadow-sm bg-dark text-white p-4">
                        <Row className="align-items-center">
                            <Col md={8}>
                                <h4 className="mb-1 text-info">Félicitations, {bulletin?.etudiant} !</h4>
                                <p className="mb-0 text-white-50">Voici un récapitulatif de vos performances académiques.</p>
                            </Col>
                            <Col md={4} className="text-md-end mt-3 mt-md-0">
                                <div className="d-inline-block text-center border-start border-secondary ps-4">
                                    <h1 className="display-4 fw-bold mb-0">{bulletin?.moyenne_generale}</h1>
                                    <span className="small text-uppercase text-info">Moyenne Générale</span>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            {/* Détails des matières */}
            <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white py-3">
                    <h5 className="mb-0 fw-bold"><BookOpen size={20} className="me-2 text-primary"/>Mes Notes par Matière</h5>
                </Card.Header>
                <Table responsive hover className="mb-0 align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Matière</th>
                            <th className="text-center">Coefficient</th>
                            <th className="text-center">Note / 20</th>
                            <th className="text-center">Mention</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bulletin?.resultats.map((item, index) => (
                            <tr key={index}>
                                <td className="fw-medium">{item.matiere}</td>
                                <td className="text-center">{item.coeff}</td>
                                <td className="text-center fw-bold">{item.note}</td>
                                <td className="text-center">
                                    <Badge pill bg={item.note >= 10 ? 'success-subtle' : 'danger-subtle'} 
                                           className={item.note >= 10 ? 'text-success' : 'text-danger'}>
                                        {item.note >= 10 ? 'Validé' : 'À rattraper'}
                                    </Badge>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Card>
        </Container>
    );
};

export default StudentDashboard;