import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const PostNewRole: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [company, setCompany] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

    const [form, setForm] = useState({
        title: '',
        category: 'IT & Software',
        work_mode: 'On-site',
        location: '',
        min_experience: '',
        salary_min: '',
        salary_max: '',
        description: '',
    });

    useEffect(() => {
        const raw = localStorage.getItem('user');
        if (!raw) { navigate('/login'); return; }
        const parsed = JSON.parse(raw);
        if (parsed.role !== 'Employer') { navigate('/dashboard'); return; }
        setUser(parsed);

        // Fetch company info for this recruiter
        fetch(`/api/dashboard/recruiter/${parsed.id}`)
            .then(res => res.json())
            .then(data => {
                if (data.success && data.company) {
                    setCompany(data.company);
                }
            })
            .catch(err => console.error('Company fetch error:', err));
    }, [navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!form.title || !form.category || !form.location || !form.description) {
            setMessage({ text: 'Please fill all required fields!', type: 'error' });
            return;
        }
        if (!company) {
            setMessage({ text: 'No company found for your account!', type: 'error' });
            return;
        }

        setLoading(true);
        setMessage(null);

        try {
            const res = await fetch('/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    company_id: company.id,
                    title: form.title,
                    category: form.category,
                    work_mode: form.work_mode,
                    location: form.location,
                    min_experience: parseInt(form.min_experience) || 0,
                    salary_min: parseInt(form.salary_min) || 0,
                    salary_max: parseInt(form.salary_max) || 0,
                    description: form.description,
                }),
            });

            const data = await res.json();
            if (data.success) {
                setMessage({ text: '🎉 Job posted successfully!', type: 'success' });
                setForm({ title: '', category: 'IT & Software', work_mode: 'On-site', location: '', min_experience: '', salary_min: '', salary_max: '', description: '' });
            } else {
                setMessage({ text: data.message || 'Failed to post job', type: 'error' });
            }
        } catch (err) {
            setMessage({ text: 'Server error. Please try again.', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>
            <nav className="navbar">
                <div className="navbar-container max-w-7xl" style={{ width: '100%', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="logo-text">
                        <span>Work<span className="logo-accent">flo</span></span>
                    </div>
                    <div className="desktop-actions" style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn-hero-secondary" onClick={() => navigate('/dashboard/recruiter')} style={{ fontSize: '0.85rem' }}>
                            ← Back to Dashboard
                        </button>
                    </div>
                </div>
            </nav>

            <main style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '48rem', margin: '0 auto', padding: '8rem 2rem 5rem' }}>
                <h1 className="hero-title" style={{ paddingBottom: '0.5rem', margin: 0 }}>Post a New Role</h1>
                <p className="hero-desc" style={{ marginBottom: '3rem' }}>Define the exact specifications for your next great hire.</p>

                {company && (
                    <div style={{ marginBottom: '1.5rem', padding: '0.75rem 1rem', backgroundColor: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '0.5rem' }}>
                        <p style={{ margin: 0, color: '#3b82f6', fontSize: '0.875rem' }}>Posting as: <strong>{company.company_name}</strong></p>
                    </div>
                )}

                {message && (
                    <div style={{ marginBottom: '1.5rem', padding: '0.75rem 1rem', backgroundColor: message.type === 'success' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${message.type === 'success' ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`, borderRadius: '0.5rem' }}>
                        <p style={{ margin: 0, color: message.type === 'success' ? '#22c55e' : '#ef4444' }}>{message.text}</p>
                    </div>
                )}

                <div style={{ backgroundColor: 'var(--bg-card)', padding: '2.5rem', borderRadius: '1rem', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Job Title *</label>
                        <input name="title" value={form.title} onChange={handleChange} type="text" placeholder="e.g. Senior Product Designer" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Category *</label>
                            <select name="category" value={form.category} onChange={handleChange} style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }}>
                                <option>IT & Software</option>
                                <option>Design</option>
                                <option>Core Engineering</option>
                                <option>Management</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Work Mode</label>
                            <select name="work_mode" value={form.work_mode} onChange={handleChange} style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }}>
                                <option>Remote</option>
                                <option>On-site</option>
                                <option>Hybrid</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Location *</label>
                        <input name="location" value={form.location} onChange={handleChange} type="text" placeholder="e.g. Bangalore, India" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Min Experience (yrs)</label>
                            <input name="min_experience" value={form.min_experience} onChange={handleChange} type="number" placeholder="e.g. 3" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Min Salary (LPA)</label>
                            <input name="salary_min" value={form.salary_min} onChange={handleChange} type="number" placeholder="e.g. 10" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Max Salary (LPA)</label>
                            <input name="salary_max" value={form.salary_max} onChange={handleChange} type="number" placeholder="e.g. 20" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>Job Description *</label>
                        <textarea name="description" value={form.description} onChange={handleChange} rows={6} placeholder="Detailed role description..." style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', marginTop: '1rem' }}>
                        <button type="button" className="btn-hero-secondary" onClick={() => navigate('/dashboard/recruiter')}>
                            CANCEL
                        </button>
                        <button type="button" className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                            {loading ? 'POSTING...' : 'PUBLISH JOB POSTING'}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PostNewRole;
