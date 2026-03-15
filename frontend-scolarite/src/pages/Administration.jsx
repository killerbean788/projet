import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { ShieldCheck, FileText, Calendar } from 'lucide-react';

const Administration = () => {
    return (
        <div className="p-4">
            <h2 className="fw-bold mb-4">Panneau d'Administration</h2>
            <Row>
                <Col md={4}>
                    <Card className="border-0 shadow-sm p-4 text-center rounded-4">
                        <FileText size={40} className="text-primary mx-auto mb-3" />
                        <h5>Bulletins</h5>
                        <p className="text-muted small">Générer les moyennes et mentions semestrielles.</p>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm p-4 text-center rounded-4">
                        <Calendar size={40} className="text-success mx-auto mb-3" />
                        <h5>Emplois du Temps</h5>
                        <p className="text-muted small">Gérer les occupations des salles et des cours.</p>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Administration;