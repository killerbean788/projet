import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Table, Card, Badge } from 'react-bootstrap';
import { Mail, Award } from 'lucide-react';

const Enseignants = () => {
    const [enseignants, setEnseignants] = useState([]);

    useEffect(() => {
        API.get('/enseignants').then(res => setEnseignants(res.data));
    }, []);

    return (
        <div className="p-4">
            <h2 className="fw-bold mb-4">Corps Enseignant</h2>
            <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                <Table hover responsive className="mb-0">
                    <thead className="bg-light text-muted">
                        <tr>
                            <th className="px-4 py-3">NOM COMPLET</th>
                            <th>SPÉCIALITÉ</th>
                            <th>EMAIL</th>
                        </tr>
                    </thead>
                    <tbody>
                        {enseignants.map(prof => (
                            <tr key={prof.id}>
                                <td className="px-4 py-3 fw-bold">{prof.nom} {prof.prenom}</td>
                                <td><Badge bg="info" className="fw-normal">{prof.specialite}</Badge></td>
                                <td className="text-muted"><Mail size={14} className="me-2"/>{prof.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Card>
        </div>
    );
};

export default Enseignants;