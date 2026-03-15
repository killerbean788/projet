/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const studentId = localStorage.getItem('studentId') || 1;
        axios.get(`http://localhost:8000/api/etudiants/${studentId}/bulletin`)
             .then(res => setData(res.data));
    }, []);

    if (!data) return <div className="p-10">Chargement...</div>;

    return (
        <div className="flex min-h-screen bg-[#F8F9FD]">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1A1A2E] text-white p-8 flex flex-col">
                <div className="text-2xl font-black text-blue-400 mb-12">AcademiaSync</div>
                <nav className="flex-1 space-y-4">
                    <NavItem label="Tableau de bord" active icon="📊" />
                    <NavItem label="Mes Notes" icon="📝" />
                    <NavItem label="Calendrier" icon="📅" />
                    <NavItem label="Mon Profil" icon="👤" />
                </nav>
            </aside>

            {/* Content */}
            <main className="flex-1 p-10">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-2xl font-black text-[#1A1A2E]">Bonjour, {data.etudiant.nom_complet} ! 👋</h1>
                        <p className="text-gray-400 font-medium">Matricule : {data.etudiant.matricule}</p>
                    </div>
                    <button className="bg-black text-white px-6 py-2 rounded-full font-bold text-sm shadow-md">LIVE SESSIONS</button>
                </header>

                {/* Widgets */}
                <div className="grid grid-cols-4 gap-6 mb-10">
                    <StatCard label="Moyenne" value={`${data.stats.moyenne}/20`} color="blue" />
                    <StatCard label="Absences" value={data.stats.absences} color="red" />
                    <StatCard label="Cours / Jour" value={data.stats.sessions} color="yellow" />
                    <StatCard label="Crédits ECTS" value={data.stats.credits} color="green" />
                </div>

                {/* Tableau */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold mb-6">Dernières Notes Saisies</h2>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 text-xs font-bold uppercase border-b pb-4">
                                <th className="pb-4">Matière</th>
                                <th className="pb-4 text-center">Note</th>
                                <th className="pb-4 text-center">Coefficient</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.resultats.map((res, i) => (
                                <tr key={i} className="border-b last:border-0 hover:bg-gray-50 transition">
                                    <td className="py-5 font-bold text-[#1A1A2E]">{res.matiere}</td>
                                    <td className="py-5 text-center font-black text-blue-600 text-lg">{res.note}</td>
                                    <td className="py-5 text-center font-medium text-gray-500">{res.coeff}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ label, value, color }) => (
    <div className="bg-white p-6 rounded-3xl border-b-4 border-blue-600 shadow-sm">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-2xl font-black text-[#1A1A2E]">{value}</p>
    </div>
);

const NavItem = ({ label, icon, active }) => (
    <div className={`flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition ${active ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>
        <span className="text-lg">{icon}</span>
        <span className="font-bold text-sm">{label}</span>
    </div>
);

export default Dashboard;