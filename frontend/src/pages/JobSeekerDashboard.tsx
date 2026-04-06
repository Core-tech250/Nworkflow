import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

interface User {
    id: number;
    first_name: string;
    last_name?: string;
    email_id: string;
    role: string;
    profile_strength?: number;
    profile_pic_url?: string;
    skills?: string;
}

interface DashboardData {
    app_stats: Record<string, number>;
    total_applications: number;
    interviews: any[];
    recent_applications: any[];
    assessments: any[];
}

const JobSeekerDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [dashData, setDashData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const raw = localStorage.getItem('user');
        if (!raw) { navigate('/login'); return; }
        const parsed: User = JSON.parse(raw);
        if (parsed.role === 'Employer') { navigate('/dashboard/recruiter'); return; }
        setUser(parsed);

        // Fetch dashboard data from backend
        fetch(`/api/dashboard/job-seeker/${parsed.id}`)
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setDashData(data);
                    // Update user with latest data from backend
                    setUser(data.user);
                }
            })
            .catch(err => console.error('Dashboard fetch error:', err))
            .finally(() => setLoading(false));
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    const displayName = user.first_name + (user.last_name ? ` ${user.last_name}` : '');
    const skills = user.skills ? user.skills.split(',').map(s => s.trim()) : [];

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
                        <button className="btn-login" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                            Log out
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── MAIN ── */}
            <main style={{ paddingTop: '8rem', paddingBottom: '5rem', margin: '0 auto', padding: '8rem 2rem 5rem', maxWidth: '80rem' }}>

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
                        { label: 'Profile Strength', value: loading ? '...' : `${user.profile_strength ?? 0}%`, color: '#3b82f6' },
                        { label: 'Jobs Applied', value: loading ? '...' : String(dashData?.total_applications ?? 0), color: '#00a2ff' },
                        { label: 'Interviews', value: loading ? '...' : String(dashData?.interviews?.length ?? 0), color: '#a855f7' },
                        { label: 'Shortlisted', value: loading ? '...' : String(dashData?.app_stats?.['Shortlisted'] ?? 0), color: '#22c55e' },
                    ].map(({ label, value, color }) => (
                        <div key={label} className="feature-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <h3 className="feature-title" style={{ fontSize: '0.875rem', color: 'var(--text-dim)', marginBottom: 0 }}>{label}</h3>
                            <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 800, color }}>{value}</p>
                        </div>
                    ))}
                </div>

                {/* Two-col layout */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Recent Applications */}
                    <div className="feature-card">
                        <h2 className="feature-title">Recent Applications</h2>
                        {loading ? (
                            <p className="feature-desc">Loading...</p>
                        ) : dashData?.recent_applications?.length ? (
                            <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {dashData.recent_applications.slice(0, 4).map((app: any) => (
                                    <li key={app.id} style={{ padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid var(--border-light)' }}>
                                        <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold', color: 'white' }}>{app.job_title}</p>
                                        <p className="feature-desc" style={{ margin: 0 }}>{app.company_name} · <span style={{ color: app.status === 'Shortlisted' ? '#22c55e' : app.status === 'Rejected' ? '#ef4444' : '#00a2ff' }}>{app.status}</span></p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="feature-desc" style={{ opacity: 0.5 }}>No applications yet</p>
                        )}
                    </div>

                    {/* Your Skills */}
                    <div className="feature-card">
                        <h2 className="feature-title">Your Expertise</h2>
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                            {skills.length > 0 ? skills.map((skill) => (
                                <span key={skill} className="badge">
                                    <span className="badge-dot" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                                    <span className="badge-text" style={{ color: 'white' }}>{skill}</span>
                                </span>
                            )) : (
                                <p className="feature-desc" style={{ opacity: 0.5 }}>No skills added yet</p>
                            )}
                        </div>
                    </div>

                    {/* Upcoming Interviews */}
                    <div className="feature-card" style={{ padding: '2rem' }}>
                        <h2 className="feature-title">Upcoming Interviews</h2>
                        {loading ? (
                            <p className="feature-desc">Loading...</p>
                        ) : dashData?.interviews?.length ? (
                            <ul style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {dashData.interviews.map((iv: any, i: number) => (
                                    <li key={i} style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid var(--border-light)' }}>
                                        <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold', color: 'white' }}>{iv.job_title} - {iv.company_name}</p>
                                        <p className="feature-desc" style={{ margin: 0 }}>{new Date(iv.interview_date).toLocaleString()} · {iv.interview_type}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="feature-desc" style={{ opacity: 0.5, marginTop: '1rem' }}>No upcoming interviews</p>
                        )}
                    </div>

                    {/* Skill Assessments */}
                    <div className="feature-card" style={{ padding: '2rem' }}>
                        <h2 className="feature-title">Skill Assessments</h2>
                        {loading ? (
                            <p className="feature-desc">Loading...</p>
                        ) : dashData?.assessments?.length ? (
                            <ul style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {dashData.assessments.map((sa: any, i: number) => (
                                    <li key={i} style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid var(--border-light)' }}>
                                        <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold', color: 'white' }}>{sa.test_name}</p>
                                        <p className="feature-desc" style={{ margin: 0 }}>Score: {sa.score_percentage}% · <span style={{ color: sa.status === 'Completed' ? '#22c55e' : '#f59e0b' }}>{sa.status}</span></p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="feature-desc" style={{ opacity: 0.5, marginTop: '1rem' }}>No assessments yet</p>
                        )}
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
