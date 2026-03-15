/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import { Modal, Button, Table, Badge, Spinner } from 'react-bootstrap';
import { FileText, Printer } from 'lucide-react';
import API from "../api/axios";

const ViewBulletinModal = ({ show, onHide, studentId }) => {
    // 1. DÉCLARATIONS DES ÉTATS (Au sommet, sans exception)
    const [bulletin, setBulletin] = useState(null);
    const [loading, setLoading] = useState(false);

    // 2. RÉCUPÉRATION DES DONNÉES
    useEffect(() => {
        let isMounted = true; // Sécurité pour éviter les fuites de mémoire

        if (show && studentId) {
            setLoading(true);
            API.get(`/etudiants/${studentId}/bulletin`)
                .then((res) => {
                    if (isMounted) {
                        setBulletin(res.data);
                        setLoading(false);
                    }
                })
                .catch((err) => {
                    if (isMounted) {
                        console.error("Erreur bulletin:", err);
                        setLoading(false);
                    }
                });
        }

        return () => { isMounted = false; };
    }, [show, studentId]);

    // 3. FONCTION D'IMPRESSION
    const handlePrint = () => {
        window.print();
    };

    return (
        <Modal show={show} onHide={onHide} size="lg" centered>
            <Modal.Header closeButton className="bg-light">
                <Modal.Title className="d-flex align-items-center gap-2">
                    <FileText className="text-primary" />
                    <span>Relevé de Notes Officiel</span>
                </Modal.Title>
            </Modal.Header>

            <Modal.Body id="printable-bulletin">
                {loading ? (
                    <div className="text-center p-5">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-2 text-muted">Chargement des données...</p>
                    </div>
                ) : bulletin ? (
                    <div className="p-2">
                        {/* Infos Étudiant */}
                        <div className="d-flex justify-content-between mb-4 border-bottom pb-3">
                            <div>
                                <h4 className="mb-0 fw-bold">{bulletin.etudiant || 'N/A'}</h4>
                                <p className="text-muted mb-0 small">Matricule : {bulletin.matricule || 'N/A'}</p>
                                <Badge bg="primary" className="mt-1">{bulletin.filiere || 'N/A'}</Badge>
                            </div>
                            <div className="text-end">
                                <h6 className="text-uppercase text-muted small mb-0">Année Académique</h6>
                                <p className="fw-bold mb-0">2025-2026</p>
                            </div>
                        </div>

                        {/* Tableau */}
                        <Table bordered hover responsive className="align-middle">
                            <thead className="table-light">
                                <tr className="small">
                                    <th>MATIÈRE</th>
                                    <th className="text-center">COEF</th>
                                    <th className="text-center">NOTE / 20</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bulletin.resultats && bulletin.resultats.map((res, index) => (
                                    <tr key={index}>
                                        <td className="fw-medium">{res.cours}</td>
                                        <td className="text-center">{res.coefficient}</td>
                                        <td className="text-center fw-bold">{res.moyenne}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="table-primary border-top-2">
                                    <td colSpan="2" className="text-end fw-bold py-3 text-uppercase small">Moyenne Générale :</td>
                                    <td className="text-center fw-bold py-3 fs-5">
                                        {bulletin.moyenne_generale || '0.00'}
                                    </td>
                                </tr>
                            </tfoot>
                        </Table>

                        {/* Bas de page */}
                        <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-light rounded border border-white">
                            <div>
                                <span className="small text-muted text-uppercase me-2">Mention :</span>
                                <Badge bg={(bulletin.moyenne_generale >= 10) ? "success" : "danger"} className="px-3 py-2">
                                    {bulletin.mention || 'N/A'}
                                </Badge>
                            </div>
                            <div className="text-muted small">
                                Édité le {new Date().toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center p-5 text-muted">
                        Aucune donnée disponible.
                    </div>
                )}
            </Modal.Body>

            <Modal.Footer>
                <Button variant="outline-secondary" onClick={handlePrint} disabled={loading || !bulletin}>
                    <Printer size={18} className="me-2" /> Imprimer
                </Button>
                <Button variant="primary" onClick={onHide}>Fermer</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ViewBulletinModal;