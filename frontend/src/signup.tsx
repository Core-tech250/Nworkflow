import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './index.css';
import './login.css';
import './signup.css';

const Signup: React.FC = () => {
    const navigate = useNavigate();

    // ==============================
    // 🔹 STATE
    // ==============================
    const [firstName, setFirstName]       = useState('');
    const [lastName, setLastName]         = useState('');
    const [email, setEmail]               = useState('');
    const [mobile, setMobile]             = useState('');
    const [password, setPassword]         = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole]                 = useState<'job_seeker' | 'employer'>('job_seeker');
    const [loading, setLoading]           = useState(false);
    const [showPass, setShowPass]         = useState(false);
    const [showConfirm, setShowConfirm]   = useState(false);

    // ==============================
    // 🔹 HANDLE SIGNUP
    // ==============================
    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!firstName || !email || !mobile || !password || !confirmPassword) {
            alert('Please fill all required fields');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match ❌');
            return;
        }

        if (mobile.length < 7) {
            alert('Please enter a valid mobile number');
            return;
        }

        try {
            setLoading(true);

            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    first_name: firstName,
                    last_name: lastName,
                    email_id: email,
                    mobile_number: mobile,
                    password,
                    role,
                }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                // Persist user so dashboards can read it
                localStorage.setItem('user', JSON.stringify(data.user ?? {
                    first_name: firstName,
                    last_name: lastName,
                    email_id: email,
                    role,
                }));

                // Route to the correct dashboard
                if (role === 'employer') {
                    navigate('/dashboard/recruiter');
                } else {
                    navigate('/dashboard/job-seeker');
                }
            } else {
                alert(data.message || 'Signup failed ❌');
            }
        } catch (err) {
            console.error('❌ Signup Error:', err);
            alert('Server not responding ❌');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* NAVBAR */}
            <nav className="navbar">
                <div className="navbar-container" style={{ width: '100%', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="logo-text">
                        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
                            <span>Work<span className="logo-accent">flo</span></span>
                        </Link>
                    </div>

                    <div className="desktop-links">
                        <Link to="/" className="nav-link">About</Link>
                        <Link to="/" className="nav-link">Contact</Link>
                    </div>

                    <div className="desktop-actions">
                        <button className="btn-login" onClick={() => navigate('/login')}>Log in</button>
                    </div>

                    <button className="mobile-menu-btn">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </nav>

            <main className="login-main">

                {/* LEFT SIDE */}
                <section className="login-hero">
                    <div className="blur-primary"></div>
                    <div className="blur-secondary"></div>

                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <p className="login-label">JOIN THE ECOSYSTEM</p>
                        <h1 className="login-title kinetic-gradient-text">
                            Start Your
                        </h1>
                        <h1 className="login-title login-title-white">
                            Journey.
                        </h1>
                        <p className="login-desc">
                            Create your Workflo account and unlock a world of precision-matched opportunities — whether you're hiring or being hired.
                        </p>

                        {/* Role highlight callouts */}
                        <div className="signup-role-callouts">
                            <div className="role-callout">
                                <span className="role-callout-icon">🎯</span>
                                <span>Job Seekers get AI-matched roles instantly</span>
                            </div>
                            <div className="role-callout">
                                <span className="role-callout-icon">🏢</span>
                                <span>Employers reach verified top talent fast</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SIGNUP FORM */}
                <section className="login-card-container signup-card-container">
                    <div className="login-card signup-card">
                        <div className="blur-accent"></div>

                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <header className="login-card-header">
                                <h2 className="login-card-title">Create account</h2>
                                <p className="login-card-subtitle">Fill in your details to get started</p>
                            </header>

                            {/* ROLE TOGGLE */}
                            <div className="role-toggle-wrapper">
                                <button
                                    type="button"
                                    className={`role-toggle-btn ${role === 'job_seeker' ? 'role-active' : ''}`}
                                    onClick={() => setRole('job_seeker')}
                                >
                                    🎯 Job Seeker
                                </button>
                                <button
                                    type="button"
                                    className={`role-toggle-btn ${role === 'employer' ? 'role-active' : ''}`}
                                    onClick={() => setRole('employer')}
                                >
                                    🏢 Employer / Recruiter
                                </button>
                            </div>

                            <form onSubmit={handleSignup}>

                                {/* Name Row */}
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="input-label">
                                            First Name <span className="required-dot">*</span>
                                        </label>
                                        <input
                                            className="input-field"
                                            type="text"
                                            placeholder="Alex"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="input-label">Last Name</label>
                                        <input
                                            className="input-field"
                                            type="text"
                                            placeholder="Morgan"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="form-group">
                                    <label className="input-label">
                                        Email Address <span className="required-dot">*</span>
                                    </label>
                                    <input
                                        className="input-field"
                                        type="email"
                                        placeholder="name@company.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Mobile */}
                                <div className="form-group">
                                    <label className="input-label">
                                        Mobile Number <span className="required-dot">*</span>
                                    </label>
                                    <input
                                        className="input-field"
                                        type="tel"
                                        placeholder="+1 (555) 000-0000"
                                        value={mobile}
                                        onChange={(e) => setMobile(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="form-group">
                                    <label className="input-label">
                                        Password <span className="required-dot">*</span>
                                    </label>
                                    <div className="input-password-wrapper">
                                        <input
                                            className="input-field"
                                            type={showPass ? 'text' : 'password'}
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() => setShowPass(!showPass)}
                                            tabIndex={-1}
                                        >
                                            <span className="material-symbols-outlined">
                                                {showPass ? 'visibility_off' : 'visibility'}
                                            </span>
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="form-group">
                                    <label className="input-label">
                                        Confirm Password <span className="required-dot">*</span>
                                    </label>
                                    <div className="input-password-wrapper">
                                        <input
                                            className={`input-field ${confirmPassword && confirmPassword !== password ? 'input-error' : ''}`}
                                            type={showConfirm ? 'text' : 'password'}
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                            tabIndex={-1}
                                        >
                                            <span className="material-symbols-outlined">
                                                {showConfirm ? 'visibility_off' : 'visibility'}
                                            </span>
                                        </button>
                                    </div>
                                    {confirmPassword && confirmPassword !== password && (
                                        <p className="input-error-msg">Passwords do not match</p>
                                    )}
                                </div>

                                <div>
                                    <button
                                        className="btn-submit"
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? 'Creating account...' : 'Create Account'}
                                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                                            arrow_forward
                                        </span>
                                    </button>
                                </div>

                            </form>

                            <footer className="login-footer">
                                Already have an account?
                                <Link to="/login"> Sign in</Link>
                            </footer>
                        </div>
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="footer" style={{ padding: '1.5rem', marginTop: 'auto', borderTop: '1px solid var(--border-light)', backgroundColor: 'black' }}>
                <div className="max-w-7xl footer-content" style={{ width: '100%' }}>
                    <div className="logo-text">
                        <span style={{ color: 'white' }}>workflo</span>
                    </div>

                    <div className="footer-links">
                        <a href="#" className="footer-link">Privacy</a>
                        <a href="#" className="footer-link">Terms</a>
                        <a href="#" className="footer-link">Cookies</a>
                    </div>

                    <p className="footer-copyright">
                        © 2024 workflo.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Signup;
