// src/pages/Etudiants.jsx
import React, { useState } from 'react';
import StudentList from '../components/StudentList';
import AddStudentModal from '../components/AddStudentModal';
import { Button, Card } from 'react-bootstrap';
import { UserPlus } from 'lucide-react';

const Etudiants = () => {
  const [showModal, setShowModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => setRefreshKey(prev => prev + 1);

  return (
    <div className="p-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Gestion des Étudiants</h2>
        <Button onClick={() => setShowModal(true)} className="d-flex align-items-center gap-2">
          <UserPlus size={18} /> Inscrire un étudiant
        </Button>
      </div>

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <StudentList key={refreshKey} />
      </Card>

      <AddStudentModal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        onSuccess={handleRefresh} 
      />
    </div>
  );
};

export default Etudiants;