import React, { useState, useEffect } from 'react';
import { Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { TrendingUp, Users, Award, AlertTriangle } from 'lucide-react';
import API from '../api/axios';

const StatsCours = ({ coursId }) => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        if (coursId) {
            API.get(`/notes/stats/${coursId}`).then(res => setStats(res.data));
        }
    }, [coursId]);

    if (!stats) return null;

    return (
        <Row className="mb-4">
            <Col md={3}>
                <Card className="border-0 shadow-sm text-center p-3">
                    <TrendingUp className="text-primary mx-auto mb-2" size={24} />
                    <div className="small text-muted text-uppercase">Moyenne Classe</div>
                    <h3 className="fw-bold mb-0">{stats.moyenne_classe} / 20</h3>
                </Card>
            </Col>
            <Col md={3}>
                <Card className="border-0 shadow-sm text-center p-3">
                    <Users className="text-info mx-auto mb-2" size={24} />
                    <div className="small text-muted text-uppercase">Effectif Noté</div>
                    <h3 className="fw-bold mb-0">{stats.total_eleves}</h3>
                </Card>
            </Col>
            <Col md={3}>
                <Card className="border-0 shadow-sm text-center p-3">
                    <Award className="text-success mx-auto mb-2" size={24} />
                    <div className="small text-muted text-uppercase">Note Max</div>
                    <h3 className="fw-bold mb-0 text-success">{stats.note_max}</h3>
                </Card>
            </Col>
            <Col md={3}>
                <Card className="border-0 shadow-sm text-center p-3">
                    <AlertTriangle className="text-warning mx-auto mb-2" size={24} />
                    <div className="small text-muted text-uppercase">Taux de Réussite</div>
                    <h3 className="fw-bold mb-0">{stats.reussite}%</h3>
                    <ProgressBar now={stats.reussite} variant="success" style={{height: '5px'}} className="mt-2" />
                </Card>
            </Col>
        </Row>
    );
};

export default StatsCours;