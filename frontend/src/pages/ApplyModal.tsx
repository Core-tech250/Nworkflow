import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const ApplyModal: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleApply = async () => {
        setLoading(true);
        const userStr = localStorage.getItem("user");
        let userId = 1; // fallback
        if (userStr) {
            try {
                const userObj = JSON.parse(userStr);
                userId = userObj.id || userObj.user_id || 1;
            } catch(e) {}
        }
        
        const jobIdStr = localStorage.getItem("selected_job_id") || "1";
        const jobId = parseInt(jobIdStr, 10);

        try {
            const res = await fetch("/api/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user_id: userId, job_id: jobId })
            });
            const data = await res.json();
            if (data.success) {
                alert("Application Submitted Successfully ✅");
                navigate("/jobs");
            } else {
                alert(data.error || "Failed to submit application");
            }
        } catch (error) {
            console.error("Error submitting application", error);
            alert("Error submitting application");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'rgba(5, 5, 5, 0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
            <div style={{ backgroundColor: 'var(--bg-card)', padding: '3rem', borderRadius: '1rem', border: '1px solid var(--border-light)', width: '100%', maxWidth: '36rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                
                <h2 className="hero-title" style={{ fontSize: '2rem', paddingBottom: '0.5rem', margin: 0 }}>Your Identity</h2>
                <p className="feature-desc" style={{ margin: 0 }}>Review your application profile before submitting your credentials.</p>

                <div style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ padding: '1rem', border: '1px solid var(--border-light-hover)', borderRadius: '0.5rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                        <label className="input-label" style={{ color: 'var(--text-dimmer)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name</label>
                        <p style={{ margin: '0.25rem 0 0 0', fontWeight: 'bold', fontSize: '1.125rem', color: 'white' }}>Alex Rivers</p>
                    </div>
                    <div style={{ padding: '1rem', border: '1px solid var(--border-light-hover)', borderRadius: '0.5rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                        <label className="input-label" style={{ color: 'var(--text-dimmer)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
                        <p style={{ margin: '0.25rem 0 0 0', fontWeight: 'bold', fontSize: '1.125rem', color: 'white' }}>alex.rivers@example.com</p>
                    </div>
                    <div style={{ padding: '1rem', border: '1px solid var(--border-light-hover)', borderRadius: '0.5rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                        <label className="input-label" style={{ color: 'var(--text-dimmer)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Position</label>
                        <p style={{ margin: '0.25rem 0 0 0', fontWeight: 'bold', fontSize: '1.125rem', color: 'white' }}>Senior Product Designer</p>
                    </div>
                </div>

                <div style={{ marginBottom: '2.5rem' }}>
                    <h3 className="feature-title" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Selected Materials</h3>
                    <div style={{ border: '1px solid var(--theme-secondary)', borderRadius: '0.5rem', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'rgba(59, 130, 246, 0.05)' }}>
                        <input type="radio" checked readOnly style={{ accentColor: 'var(--theme-primary)', width: '1.25rem', height: '1.25rem' }} />
                        <div>
                            <p style={{ margin: 0, fontWeight: 'bold', color: 'white' }}>Product_Lead_2024.pdf</p>
                            <p className="feature-desc" style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem' }}>Updated 2 days ago</p>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button onClick={handleApply} disabled={loading} className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>
                        {loading ? 'SUBMITTING...' : 'SUBMIT APPLICATION'}
                    </button>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn-hero-secondary" style={{ flex: 1, padding: '0.75rem', fontSize: '0.85rem' }}>UPLOAD NEW</button>
                        <button className="btn-hero-secondary" style={{ flex: 1, padding: '0.75rem', fontSize: '0.85rem' }}>MODIFY PROFILE</button>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default ApplyModal;
