import React, { useEffect, useState } from 'react';
import { Table, Spinner } from 'react-bootstrap';
import API from '../api/axios';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/etudiants')
      .then((res) => {
        setStudents(res.data || []);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center py-4">
        <Spinner animation="border" size="sm" className="me-2" />
        Chargement des étudiants...
      </div>
    );
  }

  return (
    <Table hover responsive className="mb-0">
      <thead className="bg-light">
        <tr>
          <th>Matricule</th>
          <th>Nom</th>
          <th>Prénom</th>
          <th>Filière</th>
        </tr>
      </thead>
      <tbody>
        {students.length > 0 ? (
          students.map((e) => (
            <tr key={e.id}>
              <td>{e.matricule}</td>
              <td>{e.nom}</td>
              <td>{e.prenom}</td>
              <td>{e.filiere?.nom}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center py-4">
              Aucun étudiant trouvé.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default StudentList;

