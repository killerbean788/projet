import React, { useEffect, useState } from 'react';
import API from '../api/axios';

const StatCards = () => {
    const [stats, setStats] = useState({ total_etudiants: 0, total_enseignants: 0, total_cours: 0 });

    useEffect(() => {
        API.get('/admin/stats').then(res => setStats(res.data));
    }, []);

    const cardStyle = {
        background: '#fff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        flex: '1',
        margin: '10px',
        textAlign: 'center'
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={cardStyle}>
                <h3 style={{ color: '#3b82f6' }}>{stats.total_etudiants}</h3>
                <p>Étudiants</p>
            </div>
            <div style={cardStyle}>
                <h3 style={{ color: '#10b981' }}>{stats.total_enseignants}</h3>
                <p>Enseignants</p>
            </div>
            <div style={cardStyle}>
                <h3 style={{ color: '#f59e0b' }}>{stats.total_cours}</h3>
                <p>Cours</p>
            </div>
        </div>
    );
};

export default StatCards;