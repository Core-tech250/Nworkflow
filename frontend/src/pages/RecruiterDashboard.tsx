import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

interface User {
    first_name: string;
    last_name?: string;
    email_id: string;
    role: string;
}

const RecruiterDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);

    // ── Guard: must be logged-in employer ───────────────────
    useEffect(() => {
        const raw = localStorage.getItem('user');
        if (!raw) { navigate('/login'); return; }
        const parsed: User = JSON.parse(raw);
        if (parsed.role === 'job_seeker') { navigate('/dashboard/job-seeker'); return; }
        setUser(parsed);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    const displayName = user.first_name + (user.last_name ? ` ${user.last_name}` : '');

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>

            {/* ── NAVBAR ── */}
            <nav className="navbar">
                <div className="navbar-container max-w-7xl" style={{ width: '100%', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="logo-text">
                        <span>Work<span className="logo-accent">flo</span>{' '}
                            <span style={{ fontWeight: 400, opacity: 0.7 }}>Recruiter</span>
                        </span>
                    </div>

                    <div className="desktop-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                            👋 {displayName}
                        </span>
                        <button
                            className="btn-hero-secondary"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                        >
                            Schedule Meeting
                        </button>
                        <button
                            className="btn-primary"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                            onClick={() => navigate('/post-job')}
                        >
                            Post New Job
                        </button>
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

                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <p style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--blue-secondary, #00a2ff)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                            RECRUITER DASHBOARD
                        </p>
                        <h1 className="hero-title" style={{ paddingBottom: 0, margin: '0 0 0.25rem 0' }}>
                            Workspace, <span style={{ background: 'linear-gradient(135deg,#3b82f6,#00a2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{user.first_name}.</span>
                        </h1>
                        <p style={{ color: 'var(--text-dim)', fontSize: '1rem', margin: 0 }}>{user.email_id}</p>
                    </div>
                    <span className="badge" style={{ marginBottom: 0, alignSelf: 'center' }}>
                        <span className="badge-dot" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                        <span className="badge-text" style={{ color: 'var(--theme-primary)' }}>Recruiter Pro Elite Tier</span>
                    </span>
                </div>

                {/* Stats */}
                <div className="features-grid" style={{ marginBottom: '3rem' }}>
                    {[
                        { label: 'Applications Reviewed', value: '42', color: 'var(--theme-primary)' },
                        { label: 'Pending Review', value: '18', color: 'white' },
                        { label: 'Interviews Scheduled', value: '12', color: 'var(--blue-primary)' },
                        { label: 'Active Job Posts', value: '5', color: '#22c55e' },
                    ].map(({ label, value, color }) => (
                        <div key={label} className="feature-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <h3 className="feature-title" style={{ fontSize: '1rem', color: 'var(--text-dim)', marginBottom: 0 }}>{label}</h3>
                            <p style={{ margin: 0, fontSize: '3rem', fontWeight: 800, lineHeight: 1, color }}>{value}</p>
                        </div>
                    ))}
                </div>

                {/* Two-col main content */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

                    {/* Pulse graph */}
                    <div className="feature-card">
                        <h2 className="feature-title">Candidate Activity Pulse</h2>
                        <div style={{ padding: '2rem', border: '1px dashed var(--border-light)', borderRadius: '0.5rem', textAlign: 'center', height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <p className="feature-desc" style={{ margin: 0, opacity: 0.5 }}>[ Pulse Graph: Applications vs Interviews ]</p>
                        </div>
                    </div>

                    {/* Activity feed */}
                    <div className="feature-card">
                        <h2 className="feature-title" style={{ fontSize: '1.25rem' }}>Recent Activity Feed</h2>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)' }}>
                                <p className="feature-desc" style={{ margin: '0 0 0.25rem 0' }}><strong style={{ color: 'white' }}>Jordan Smith</strong> applied for Senior UX Researcher</p>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-dimmer)' }}>2 mins ago</span>
                            </li>
                            <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--border-light)' }}>
                                <p className="feature-desc" style={{ margin: '0 0 0.25rem 0' }}>Interview Completed with <strong style={{ color: 'white' }}>Sarah Chen</strong></p>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-dimmer)' }}>1 hour ago</span>
                            </li>
                            <li style={{ padding: '1rem 0' }}>
                                <p className="feature-desc" style={{ margin: '0 0 0.25rem 0' }}><strong style={{ color: 'white' }}>David Kim</strong> moved to technical round</p>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-dimmer)' }}>3 hours ago</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Quick actions */}
                <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button className="btn-hero-primary" onClick={() => navigate('/jobs')} style={{ fontSize: '0.9rem' }}>
                        Browse Candidates
                    </button>
                    <button className="btn-hero-secondary" style={{ fontSize: '0.9rem' }}>
                        View All Postings
                    </button>
                </div>
            </main>
        </div>
    );
};

export default RecruiterDashboard;
