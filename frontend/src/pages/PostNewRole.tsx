import React from 'react';
import '../index.css';

const PostNewRole: React.FC = () => {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>
             <nav className="navbar">
                <div className="navbar-container max-w-7xl" style={{ width: '100%', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="logo-text">
                        <span>Work<span className="logo-accent">flo</span></span>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl" style={{ paddingTop: '8rem', paddingBottom: '5rem', maxWidth: '48rem', margin: '0 auto' }}>
                <h1 className="hero-title" style={{ paddingBottom: '0.5rem', margin: 0 }}>Post a New Role</h1>
                <p className="hero-desc" style={{ marginBottom: '3rem' }}>Define the exact specifications for your next great hire.</p>

                <form style={{ backgroundColor: 'var(--bg-card)', padding: '2.5rem', borderRadius: '1rem', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="input-label" style={{ color: 'var(--text-dim)' }}>Job Title</label>
                        <input type="text" placeholder="e.g. Senior Product Designer" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label className="input-label" style={{ color: 'var(--text-dim)' }}>Department</label>
                            <input type="text" placeholder="e.g. Design" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                        </div>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label className="input-label" style={{ color: 'var(--text-dim)' }}>Job Mode</label>
                            <select style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }}>
                                <option>Remote</option>
                                <option>On-site</option>
                                <option>Hybrid</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label className="input-label" style={{ color: 'var(--text-dim)' }}>Salary Range (Lakhs)</label>
                            <input type="text" placeholder="e.g. 20 - 30 LPA" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                        </div>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label className="input-label" style={{ color: 'var(--text-dim)' }}>Experience Level</label>
                            <input type="text" placeholder="e.g. 5+ Years" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit' }} />
                        </div>
                    </div>

                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="input-label" style={{ color: 'var(--text-dim)' }}>Job Description</label>
                        <textarea rows={6} placeholder="Detailed role description..." style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border-light)', color: 'white', borderRadius: '0.5rem', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', marginTop: '1rem' }}>
                        <button type="button" className="btn-hero-secondary">SAVE DRAFT</button>
                        <button type="button" className="btn-primary">PUBLISH JOB POSTING</button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default PostNewRole;
