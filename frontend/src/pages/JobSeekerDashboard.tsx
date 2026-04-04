import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

interface User {
    first_name: string;
    last_name?: string;
    email_id: string;
    role: string;
}

const JobSeekerDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);

    // ── Guard: must be logged-in job seeker ─────────────────
    useEffect(() => {
        const raw = localStorage.getItem('user');
        if (!raw) { navigate('/login'); return; }
        const parsed: User = JSON.parse(raw);
        if (parsed.role === 'employer') { navigate('/dashboard/recruiter'); return; }
        setUser(parsed);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null; // still resolving guard

    const displayName = user.first_name + (user.last_name ? ` ${user.last_name}` : '');

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>

            {/* ── NAVBAR ── */}
            <nav className="navbar">
                <div className="navbar-container max-w-7xl" style={{ width: '100%', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="logo-text">
                        <span>Work<span className="logo-accent">flo</span></span>
                    </div>

                    <div className="desktop-links">
                        <span className="nav-link" style={{ cursor: 'pointer' }}>Dashboard</span>
                        <span className="nav-link" style={{ cursor: 'pointer' }}>Applications</span>
                        <span className="nav-link" style={{ cursor: 'pointer' }}>My Profile</span>
                        <span className="nav-link" style={{ cursor: 'pointer' }}>Skill Assessment</span>
                    </div>

                    <div className="desktop-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                            👋 {displayName}
                        </span>
                        <button
                            className="btn-login"
                            onClick={handleLogout}
                            style={{ cursor: 'pointer' }}
                        >
                            Log out
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── MAIN ── */}
            <main className="max-w-7xl" style={{ paddingTop: '8rem', paddingBottom: '5rem', margin: '0 auto', padding: '8rem 2rem 5rem' }}>

                {/* Welcome */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <p style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--blue-secondary, #00a2ff)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                        JOB SEEKER DASHBOARD
                    </p>
                    <h1 className="hero-title" style={{ paddingBottom: '0.5rem', margin: 0 }}>
                        Welcome back, <span style={{ background: 'linear-gradient(135deg,#3b82f6,#00a2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{user.first_name}.</span>
                    </h1>
                    <p style={{ color: 'var(--text-dim)', fontSize: '1rem' }}>{user.email_id}</p>
                </div>

                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    {[
                        { label: 'Profile Strength', value: '88%', color: '#3b82f6' },
                        { label: 'Jobs Applied', value: '12', color: '#00a2ff' },
                        { label: 'Interviews', value: '3', color: '#a855f7' },
                        { label: 'Saved Jobs', value: '27', color: '#22c55e' },
                    ].map(({ label, value, color }) => (
                        <div key={label} className="feature-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <h3 className="feature-title" style={{ fontSize: '0.875rem', color: 'var(--text-dim)', marginBottom: 0 }}>{label}</h3>
                            <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 800, color }}>{value}</p>
                        </div>
                    ))}
                </div>

                {/* Two-col layout */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Activity Pulse */}
                    <div className="feature-card">
                        <h2 className="feature-title">Activity Pulse</h2>
                        <div style={{ padding: '2rem', border: '1px dashed var(--border-light)', borderRadius: '0.5rem', textAlign: 'center', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <p className="feature-desc" style={{ margin: 0, opacity: 0.5 }}>[ Sent Applications vs Views Chart ]</p>
                        </div>
                    </div>

                    {/* Expertise */}
                    <div className="feature-card">
                        <h2 className="feature-title">Your Expertise</h2>
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                            {['Figma', 'UI Design', 'React', 'Tailwind', 'Prototyping'].map((skill) => (
                                <span key={skill} className="badge">
                                    <span className="badge-dot" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                                    <span className="badge-text" style={{ color: 'white' }}>{skill}</span>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Career Progression */}
                    <div className="feature-card" style={{ padding: '2rem' }}>
                        <h2 className="feature-title">Career Progression</h2>
                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ borderLeft: '2px solid var(--theme-primary)', paddingLeft: '1rem' }}>
                                <h4 style={{ margin: 0, color: 'white' }}>Senior Product Designer</h4>
                                <p className="feature-desc" style={{ margin: 0 }}>Current Goal</p>
                            </div>
                            <div style={{ borderLeft: '2px solid var(--border-light)', paddingLeft: '1rem' }}>
                                <h4 style={{ margin: 0, color: 'var(--text-dim)' }}>Mid-Level Designer</h4>
                                <p className="feature-desc" style={{ margin: 0 }}>Completed 2022</p>
                            </div>
                        </div>
                    </div>

                    {/* Upcoming Events */}
                    <div className="feature-card" style={{ padding: '2rem' }}>
                        <h2 className="feature-title">Upcoming Events</h2>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid var(--border-light)' }}>
                                <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold' }}>Interview: Stripe</p>
                                <p className="feature-desc" style={{ margin: 0 }}>Oct 24, 2:00 PM</p>
                            </li>
                            <li style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid var(--border-light)' }}>
                                <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold' }}>Portfolio Review</p>
                                <p className="feature-desc" style={{ margin: 0 }}>Oct 26, 11:30 AM</p>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Quick actions */}
                <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button className="btn-hero-primary" onClick={() => navigate('/jobs')} style={{ fontSize: '0.9rem' }}>
                        Browse Jobs
                    </button>
                    <button className="btn-hero-secondary" style={{ fontSize: '0.9rem' }}>
                        Update Profile
                    </button>
                </div>
            </main>
        </div>
    );
};

export default JobSeekerDashboard;
