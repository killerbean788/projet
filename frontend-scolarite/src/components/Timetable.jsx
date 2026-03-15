import React, { useState, useEffect } from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import { Clock, MapPin, BookOpen } from 'lucide-react';
import API from '../api/axios';

const Timetable = () => {
    const [planning, setPlanning] = useState([]);

    useEffect(() => {
        API.get('/planning').then(res => setPlanning(res.data));
    }, []);

    // Helper pour formater le jour
    const getBadgeColor = (jour) => {
        const colors = { 'Lundi': 'primary', 'Mardi': 'success', 'Mercredi': 'warning', 'Jeudi': 'info', 'Vendredi': 'danger' };
        return colors[jour] || 'secondary';
    };

    return (
        <Card className="border-0 shadow-sm rounded-4">
            <Card.Body>
                <h4 className="fw-bold mb-4">Emploi du Temps Hebdomadaire</h4>
                <Table hover responsive className="align-middle">
                    <thead className="bg-light">
                        <tr>
                            <th>Jour</th>
                            <th>Horaire</th>
                            <th>Cours / Matière</th>
                            <th>Salle</th>
                        </tr>
                    </thead>
                    <tbody>
                        {planning.length > 0 ? planning.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <Badge bg={getBadgeColor(item.jour)} className="px-3 py-2">
                                        {item.jour}
                                    </Badge>
                                </td>
                                <td className="text-muted">
                                    <Clock size={14} className="me-1" />
                                    {item.heure_debut.substring(0, 5)} - {item.heure_fin.substring(0, 5)}
                                </td>
                                <td className="fw-bold">
                                    <BookOpen size={14} className="me-1 text-primary" />
                                    {item.cours?.libelle}
                                </td>
                                <td>
                                    <Badge bg="light" text="dark" className="border">
                                        <MapPin size={12} className="me-1" />
                                        {item.salle?.nom}
                                    </Badge>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="4" className="text-center p-4 text-muted">Aucun cours programmé</td></tr>
                        )}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    );
};

export default Timetable;