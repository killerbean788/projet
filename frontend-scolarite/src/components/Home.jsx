import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, GraduationCap, ArrowRight, ShieldCheck, Zap, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';
import API from '../api/axios';

const Home = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ etudiants: null, enseignants: null, cours: null });

    useEffect(() => {
        API.get('/admin/stats')
            .then((res) => {
                setStats(res.data || {});
            })
            .catch(() => { });
    }, []);

    const goLogin = () => navigate('/login');
    const goRegister = () => navigate('/register');

    // Variants pour Framer Motion
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                background: 'radial-gradient(circle at top left, #f1f5f9 0, #e2e8f0 50%, #cbd5e1 100%)',
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            {/* Éléments de fond décoratifs */}
            <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%', filter: 'blur(40px)', zIndex: 0 }}></div>
            <div style={{ position: 'absolute', bottom: '10%', right: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(79,70,229,0.1) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%', filter: 'blur(60px)', zIndex: 0 }}></div>

            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Navbar */}
                <motion.header
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '24px 40px',
                    }}
                >
                    <div className="d-flex align-items-center gap-2" style={{ cursor: 'pointer' }}>
                        <div
                            className="bg-gradient-primary shadow"
                            style={{
                                width: 36,
                                height: 36,
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontSize: 16,
                                fontWeight: 800,
                            }}
                        >
                            EM
                        </div>
                        <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.5px' }} className="text-dark">EduManager</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                        <button
                            className="btn btn-link text-decoration-none text-muted fw-medium border-0"
                            style={{ transition: 'color 0.2s' }}
                            onMouseOver={(e) => e.target.style.color = '#0ea5e9'}
                            onMouseOut={(e) => e.target.style.color = '#6c757d'}
                            onClick={goLogin}
                        >
                            Connexion
                        </button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn bg-gradient-primary rounded-pill px-4 py-2 border-0 shadow-sm fw-semibold"
                            onClick={goRegister}
                        >
                            S&apos;inscrire
                        </motion.button>
                    </div>
                </motion.header>

                {/* Hero Section */}
                <main className="container-fluid px-4 px-md-5 my-5">
                    <section className="row align-items-center mt-4 mb-5 pb-5">
                        <motion.div
                            className="col-lg-6 mb-5 mb-lg-0 pe-lg-5"
                            variants={staggerContainer}
                            initial="hidden"
                            animate="visible"
                        >
                            <motion.span variants={fadeUp} className="badge bg-white text-primary mb-4 px-3 py-2 rounded-pill shadow-sm border" style={{ fontSize: '0.85rem' }}>
                                <Zap size={14} className="me-1 d-inline" /> Nouvelle plateforme de gestion
                            </motion.span>

                            <motion.h1 variants={fadeUp} className="fw-bolder text-dark mb-4" style={{ fontSize: '3.5rem', lineHeight: 1.1, letterSpacing: '-1px' }}>
                                L&apos;éducation de demain, <br />
                                <span className="text-gradient">dès aujourd&apos;hui.</span>
                            </motion.h1>

                            <motion.p variants={fadeUp} className="text-secondary fs-5 mb-5" style={{ maxWidth: 540, lineHeight: 1.6 }}>
                                Pilotez la scolarité avec une fluidité absolue. Suivi des notes, gestion des emplois du temps et communication instantanée dans un espace unifié et sécurisé.
                            </motion.p>

                            <motion.div variants={fadeUp} className="d-flex flex-wrap gap-3">
                                <motion.button
                                    whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(14, 165, 233, 0.4)' }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn bg-gradient-primary rounded-pill px-5 py-3 d-flex align-items-center gap-2 border-0 fw-bold fs-6 shadow"
                                    onClick={goLogin}
                                >
                                    Se connecter <ArrowRight size={20} />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.8)' }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn btn-light rounded-pill px-4 py-3 border fw-semibold text-dark shadow-sm"
                                    onClick={goRegister}
                                >
                                    Créer un compte
                                </motion.button>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="col-lg-6 position-relative"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        >
                            {/* Glassmorphism Dashboard Preview */}
                            <div className="glass-card p-4 mx-auto" style={{ maxWidth: '500px' }}>
                                <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                                    <div className="fw-bold text-dark d-flex align-items-center gap-2">
                                        <div className="bg-primary bg-opacity-10 p-2 rounded-3">
                                            <ShieldCheck size={20} className="text-primary" />
                                        </div>
                                        Aperçu Global
                                    </div>
                                    <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2 border border-success border-opacity-25">
                                        <div className="spinner-grow spinner-grow-sm me-2" role="status" style={{ width: '0.5rem', height: '0.5rem' }}></div>
                                        Système Actif
                                    </span>
                                </div>

                                <div className="row g-4 text-center">
                                    {[
                                        { label: 'Étudiants Inscrits', value: stats.etudiants ?? '...', icon: <Users size={24} className="text-primary mb-2" /> },
                                        { label: 'Corps Enseignant', value: stats.enseignants ?? '...', icon: <GraduationCap size={24} className="text-success mb-2" /> },
                                        { label: 'Cours Dispensés', value: stats.cours ?? '...', icon: <BookOpen size={24} className="text-warning mb-2" /> }
                                    ].map((stat, idx) => (
                                        <div className="col-4" key={idx}>
                                            <motion.div
                                                whileHover={{ y: -5 }}
                                                className="bg-white bg-opacity-50 p-3 rounded-4 border shadow-sm h-100 d-flex flex-column align-items-center justify-content-center"
                                            >
                                                {stat.icon}
                                                <div className="h3 fw-bolder text-dark mb-1">{stat.value}</div>
                                                <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>{stat.label}</div>
                                            </motion.div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 p-3 bg-white bg-opacity-70 rounded-4 border">
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <span className="text-dark fw-semibold" style={{ fontSize: '0.9rem' }}>Charge système</span>
                                        <span className="text-primary fw-bold" style={{ fontSize: '0.9rem' }}>24%</span>
                                    </div>
                                    <div className="progress" style={{ height: '6px' }}>
                                        <div className="progress-bar bg-gradient-primary w-25" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </section>

                    {/* Section Rôles avec Scroll Animation */}
                    <motion.section
                        className="py-5 my-5"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        <motion.div variants={fadeUp} className="text-center mb-5 pb-3">
                            <span className="text-primary fw-bold text-uppercase tracking-wider" style={{ letterSpacing: '2px', fontSize: '0.85rem' }}>Fonctionnalités</span>
                            <h2 className="fw-bolder text-dark mt-2 mb-3" style={{ fontSize: '2.5rem', letterSpacing: '-0.5px' }}>
                                Une expérience sur-mesure
                            </h2>
                            <p className="text-secondary mx-auto" style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
                                L&apos;interface s&apos;adapte automatiquement à votre profil pour ne vous présenter que les outils dont vous avez réellement besoin.
                            </p>
                        </motion.div>

                        <div className="row g-4 px-lg-5">
                            {[
                                {
                                    title: "Étudiants",
                                    icon: <GraduationCap size={32} className="text-white" />,
                                    color: "linear-gradient(135deg, #0ea5e9, #3b82f6)",
                                    desc: "Consultez vos notes, téléchargez vos supports de cours et gérez vos absences en temps réel depuis votre smartphone ou PC.",
                                    features: ["Planning interactif", "Livret scolaire natif", "Espace stockage"]
                                },
                                {
                                    title: "Enseignants",
                                    icon: <Users size={32} className="text-white" />,
                                    color: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                                    desc: "Simplifiez la saisie des notes, gérez les présences de vos classes en quelques clics et diffusez rapidement vos documents.",
                                    features: ["Saisie rapide", "Cahier de textes", "Messagerie classe"]
                                },
                                {
                                    title: "Administration",
                                    icon: <BookOpen size={32} className="text-white" />,
                                    color: "linear-gradient(135deg, #f59e0b, #ef4444)",
                                    desc: "Pilotez l'établissement avec des tableaux de bord avancés. Gérez les inscriptions, les filières et l'affectation des salles.",
                                    features: ["Analytics avancés", "Gestion globale", "Exports PDF/Excel"]
                                }
                            ].map((role, idx) => (
                                <motion.div variants={fadeUp} className="col-md-4" key={idx}>
                                    <div className="glass-card p-4 h-100 position-relative overflow-hidden">
                                        {/* Décoration d'angle */}
                                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: role.color, opacity: 0.1, borderRadius: '50%' }}></div>

                                        <div className="mb-4 d-inline-block p-3 rounded-4 shadow-sm" style={{ background: role.color }}>
                                            {role.icon}
                                        </div>
                                        <h4 className="fw-bold text-dark mb-3">{role.title}</h4>
                                        <p className="text-secondary mb-4" style={{ lineHeight: 1.6 }}>{role.desc}</p>

                                        <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                            {role.features.map((feat, i) => (
                                                <li key={i} className="d-flex align-items-center gap-2 text-dark fw-medium" style={{ fontSize: '0.95rem' }}>
                                                    <ShieldCheck size={16} style={{ color: role.title === 'Administration' ? '#ef4444' : role.title === 'Enseignants' ? '#6366f1' : '#0ea5e9' }} />
                                                    {feat}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Section Infrastructure */}
                    <motion.section
                        className="py-5 mb-4"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                    >
                        <div className="glass-effect rounded-5 p-4 p-md-5 overflow-hidden position-relative">
                            <div className="row g-5 align-items-center position-relative" style={{ zIndex: 1 }}>
                                <div className="col-lg-5 text-center text-lg-start">
                                    <div className="d-inline-flex align-items-center justify-content-center p-3 bg-white rounded-circle shadow-sm mb-4">
                                        <Cloud size={32} className="text-primary" />
                                    </div>
                                    <h3 className="fw-bolder text-dark mb-3" style={{ fontSize: '2rem' }}>Architecture Cloud-Native</h3>
                                    <p className="text-secondary mb-4 fs-6" style={{ lineHeight: 1.6 }}>
                                        Vos données sont précieuses. EduManager repose sur une infrastructure haute disponibilité garantissant sécurité, sauvegardes continues et accessibilité 24/7.
                                    </p>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn btn-dark rounded-pill px-4 py-2"
                                        onClick={goRegister}
                                    >
                                        Découvrir l&apos;infrastructure
                                    </motion.button>
                                </div>
                                <div className="col-lg-7">
                                    <div className="row g-3">
                                        {[
                                            { t: "Zéro Papier", d: "Digitalisation complète des processus administratifs." },
                                            { t: "Sécurité", d: "Chiffrement de bout en bout et authentification forte." },
                                            { t: "Haute Dispo", d: "Serveurs redondants assurant 99.9% de disponibilité." },
                                            { t: "Support Réactif", d: "Équipe technique dédiée disponible en permanence." }
                                        ].map((item, i) => (
                                            <div className="col-md-6" key={i}>
                                                <div className="bg-white bg-opacity-75 p-4 rounded-4 border h-100">
                                                    <h6 className="fw-bold text-dark">{item.t}</h6>
                                                    <p className="text-muted small mb-0">{item.d}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.section>
                </main>

                {/* Footer Minimaliste */}
                <footer className="py-4 mt-auto border-top border-secondary border-opacity-25" style={{ background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(10px)' }}>
                    <div className="container-fluid px-4 px-md-5 d-flex flex-wrap justify-content-between align-items-center gap-3">
                        <div className="d-flex align-items-center gap-2 fw-bold text-dark">
                            <GraduationCap className="text-primary" size={20} />
                            EduManager {new Date().getFullYear()}
                        </div>
                        <div className="d-flex gap-4 small fw-medium text-secondary">
                            <span style={{ cursor: 'pointer' }} className="hover-primary">Confidentialité</span>
                            <span style={{ cursor: 'pointer' }} className="hover-primary">Conditions</span>
                            <span style={{ cursor: 'pointer' }} className="hover-primary">Contact</span>
                        </div>
                    </div>
                </footer>
            </div>

            <style jsx="true">{`
                .hover-primary:hover { color: #0ea5e9 !important; }
            `}</style>
        </div>
    );
};

export default Home;