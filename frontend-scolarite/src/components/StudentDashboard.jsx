import React, { useState, useEffect } from 'react';
import { Container, Card, Table, Row, Col, Badge } from 'react-bootstrap';
import API from '../api/axios';

const StudentDashboard = () => {
    const [bulletin, setBulletin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // On récupère l'ID de l'étudiant connecté ; si absent, on tombe sur 1 (Lucas PETIT)
        const storedId =
            localStorage.getItem('studentId') ||
            localStorage.getItem('user_id') ||
            '1';

        API.get(`/etudiants/${storedId}/bulletin`)
            .then(res => {
                setBulletin(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Erreur API:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <Container className="mt-5 text-center">Chargement...</Container>;
    }

    const moyenne =
        bulletin?.stats?.moyenne ??
        bulletin?.moyenne_generale ??
        null;

    const etudiantNom =
        bulletin?.etudiant?.nom_complet ??
        bulletin?.etudiant ??
        localStorage.getItem('user_name') ??
        'Étudiant';

    const matricule = bulletin?.etudiant?.matricule ?? '';

    const absences = bulletin?.stats?.absences ?? '-';
    const sessions = bulletin?.stats?.sessions ?? '-';
    const credits = bulletin?.stats?.credits ?? '-';

    return (
        <Container className="mt-4">
            {/* En-tête type bulletin */}
            <Card className="border-0 shadow-sm mb-4">
                <Card.Body>
                    <Row className="align-items-center">
                        <Col>
                            <h5 className="fw-bold mb-1">INSTITUT UNIVERSITAIRE</h5>
                            <div className="text-muted small">
                                Année universitaire : {new Date().getFullYear()} - {new Date().getFullYear() + 1}
                            </div>
                        </Col>
                        <Col className="text-end">
                            <h5 className="fw-bold text-uppercase mb-0">
                                Bulletin de notes
                            </h5>
                            {moyenne != null && (
                                <div className="mt-2">
                                    <Badge bg="primary" pill>
                                        Moyenne générale : {moyenne} / 20
                                    </Badge>
                                </div>
                            )}
                        </Col>
                    </Row>

                    <hr />

                    <Row>
                        <Col md={6}>
                            <div><strong>Nom :</strong> {etudiantNom}</div>
                            {matricule && (
                                <div><strong>Matricule :</strong> {matricule}</div>
                            )}
                        </Col>
                        <Col md={6}>
                            <div><strong>Absences :</strong> {absences}</div>
                            <div><strong>Crédits ECTS :</strong> {credits}</div>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {/* Tableau des notes simplifié et plus propre */}
            <Card className="border-0 shadow-sm overflow-hidden">
                <Card.Header className="bg-white border-0">
                    <h5 className="mb-0 fw-bold">Détail des matières</h5>
                </Card.Header>
                <Table hover responsive className="mb-0">
                    <thead className="bg-light">
                        <tr>
                            <th>Matière</th>
                            <th className="text-center">Note / 20</th>
                            <th className="text-center">Coeff</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bulletin?.resultats?.length > 0 ? (
                            bulletin.resultats.map((r, i) => (
                                <tr key={i}>
                                    <td>{r.matiere}</td>
                                    <td className="text-center fw-bold">{r.note}</td>
                                    <td className="text-center">{r.coeff}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="text-center py-4">
                                    Aucune note enregistrée pour le moment.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
                <Card.Footer className="bg-light d-flex justify-content-between">
                    <div className="small text-muted">
                        Cours / jour : <strong>{sessions}</strong>
                    </div>
                    <div className="small text-muted">
                        Moyenne générale :{' '}
                        <strong>{moyenne != null ? `${moyenne} / 20` : 'N/A'}</strong>
                    </div>
                </Card.Footer>
            </Card>
        </Container>
    );
};

export default StudentDashboard;