import React, { useState } from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import { UserPlus, Users, PieChart as ChartIcon } from 'lucide-react';
import AddStudentModal from '../components/AddStudentModal';
import FilierePieChart from '../components/FilierePieChart'; // Si tu l'as déjà

const AdminDashboard = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="p-5">
            <h2 className="fw-bold mb-4">Tableau de Bord</h2>
            
            <Row className="g-4 mb-5">
                {/* Stats */}
                <Col md={8}>
                    <Card className="border-0 shadow-sm p-4 rounded-4">
                        <h5 className="text-muted mb-4">Répartition par Filière</h5>
                        <div style={{ height: '300px' }}>
                            <FilierePieChart />
                        </div>
                    </Card>
                </Col>

                {/* Actions Rapides */}
                <Col md={4}>
                    <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
                        <h5 className="fw-bold mb-4">Actions Rapides</h5>
                        <div className="d-grid gap-3">
                            <Button 
                                variant="primary" 
                                size="lg" 
                                className="py-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                                onClick={() => setShowModal(true)}
                            >
                                <UserPlus size={20} /> Inscrire un étudiant
                            </Button>
                            
                            <Button variant="outline-secondary" className="py-2">
                                Générerle bulletin de notes
                            </Button>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Modal appelée depuis le Dashboard */}
            <AddStudentModal 
                show={showModal} 
                onHide={() => setShowModal(false)} 
                onSuccess={() => window.location.reload()} // Ou redirection vers /etudiants
            />
        </div>
    );
};

export default AdminDashboard;