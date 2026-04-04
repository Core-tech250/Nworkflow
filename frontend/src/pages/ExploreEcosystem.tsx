import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

interface Job {
    id: number;
    title: string;
    company_name: string;
    category: string;
    work_mode: string;
}

const ExploreEcosystem: React.FC = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    
    // Add filtering states
    const [category, setCategory] = useState('');
    const [workMode, setWorkMode] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            setLoading(true);
            try {
                let url = '/api/ExploreEcosystem?';
                if (category) url += `category=${encodeURIComponent(category)}&`;
                if (workMode && workMode !== 'All') url += `mode=${encodeURIComponent(workMode)}`;
                
                const response = await fetch(url);
                const data = await response.json();
                if (Array.isArray(data)) {
                    setJobs(data);
                } else {
                    console.error("API returned non-array:", data);
                    setJobs([]);
                }
            } catch (error) {
                console.error("Error fetching jobs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, [category, workMode]);

    const handleApply = (jobId: number) => {
        // Save the selected jobId to localStorage or context so ApplyModal knows which job.
        localStorage.setItem("selected_job_id", jobId.toString());
        navigate('/apply');
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>
            <nav className="navbar">
                <div className="navbar-container max-w-7xl" style={{ width: '100%', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="logo-text">
                        <span>Work<span className="logo-accent">flo</span></span>
                    </div>
                </div>
            </nav>
            
            <section className="hero-section max-w-7xl text-center" style={{ textAlign: 'center', margin: '0 auto' }}>
                <span className="badge" style={{ margin: '0 auto 1.5rem auto' }}><span className="badge-text" style={{ color: 'var(--theme-primary)' }}>Discover Opportunities</span></span>
                <h1 className="hero-title" style={{ fontSize: '4rem', paddingBottom: '1rem' }}>Explore The Ecosystem</h1>
                <p className="hero-desc" style={{ margin: '0 auto', maxWidth: '40rem' }}>
                    Browse digital ateliers and find your next role with precision and elegance.
                </p>
            </section>

            <main className="max-w-7xl" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '3rem', paddingBottom: '5rem', margin: '0 auto' }}>
                <aside style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-light)', height: 'fit-content' }}>
                    <h3 className="feature-title" style={{ fontSize: '1rem' }}>Filters</h3>
                    
                    <div style={{ marginTop: '1.5rem' }}>
                        <label className="input-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dim)' }}>Category</label>
                        <select 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', backgroundColor: 'var(--bg-dark)', color: 'white', border: '1px solid var(--border-light)', borderRadius: '0.5rem', fontFamily: 'inherit' }}>
                            <option value="">All Categories</option>
                            <option value="IT & Software">IT & Software</option>
                            <option value="Design">Design</option>
                            <option value="Core Engineering">Core Engineering</option>
                            <option value="Management">Management</option>
                        </select>
                    </div>
                    
                    <div style={{ marginTop: '1.5rem' }}>
                        <label className="input-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dim)' }}>Job Mode</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button 
                                onClick={() => setWorkMode(workMode === 'Full Time' ? '' : 'Full Time')}
                                className={workMode === 'Full Time' ? 'btn-hero-primary' : 'btn-hero-secondary'} 
                                style={{ padding: '0.5rem', fontSize: '0.8rem', flex: 1, ...(workMode === 'Full Time' ? { background: 'var(--theme-primary)', border: 'none' } : {}) }}>
                                Full Time
                            </button>
                            <button 
                                onClick={() => setWorkMode(workMode === 'Remote' ? '' : 'Remote')}
                                className={workMode === 'Remote' ? 'btn-hero-primary' : 'btn-hero-secondary'} 
                                style={{ padding: '0.5rem', fontSize: '0.8rem', flex: 1, backgroundColor: workMode === 'Remote' ? 'var(--theme-primary)' : 'rgba(255,255,255,0.05)', borderColor: 'var(--theme-primary)' }}>
                                Remote
                            </button>
                        </div>
                    </div>
                </aside>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {loading ? (
                        <p style={{ color: 'var(--text-dimmer)' }}>Loading opportunities...</p>
                    ) : jobs.length === 0 ? (
                        <p style={{ color: 'var(--text-dimmer)' }}>No opportunities found.</p>
                    ) : (
                        jobs.map((job, index) => (
                            <div key={job.id} className="feature-card" style={{ display: 'flex', flexDirection: 'column' }}>
                                <div style={{ width: '3rem', height: '3rem', backgroundColor: index % 2 === 0 ? 'var(--theme-primary)' : 'var(--blue-primary)', borderRadius: '0.5rem', marginBottom: '1.5rem' }}></div>
                                <h3 className="feature-title" style={{ marginBottom: '0.25rem' }}>{job.title}</h3>
                                <p className="feature-desc" style={{ color: 'var(--text-white)', fontWeight: 'bold', marginBottom: '0.5rem' }}>{job.company_name}</p>
                                <p className="feature-desc" style={{ color: 'var(--text-dimmer)', marginBottom: '1.5rem' }}>{job.category} • {job.work_mode}</p>
                                <div style={{ marginTop: 'auto' }}>
                                    <button className="btn-primary" style={{ width: '100%', padding: '0.75rem', textAlign: 'center' }} onClick={() => handleApply(job.id)}>Apply Now</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
};

export default ExploreEcosystem;

