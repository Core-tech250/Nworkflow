import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './index.css';
import './login.css';

const Login: React.FC = () => {
    const navigate = useNavigate();

    // ==============================
    // 🔹 STATE
    // ==============================
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // ==============================
    // 🔹 HANDLE LOGIN
    // ==============================
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        console.log("🔥 Login button clicked");

        // Basic validation
        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                }),
            });

            // 🔍 Debug response
            console.log("Response status:", res.status);

            const data = await res.json();
            console.log("Response data:", data);

            // ==============================
            // 🔹 HANDLE RESPONSE
            // ==============================
            if (res.ok && data.success) {
                // Save user
                localStorage.setItem("user", JSON.stringify(data.user));

                // Redirect to the correct dashboard based on role
                const userRole = data.user?.role;
                if (userRole === 'employer') {
                    navigate("/dashboard/recruiter");
                } else {
                    navigate("/dashboard/job-seeker");
                }

            } else {
                alert(data.message || "Invalid Credentials ❌");
            }

        } catch (error) {
            console.error("❌ Login Error:", error);
            alert("Server not responding ❌");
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
                        <button className="btn-primary" onClick={() => navigate('/signup')}>Sign up</button>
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
                        <p className="login-label">KINETIC RECRUITMENT</p>
                        <h1 className="login-title kinetic-gradient-text">
                            Find Your Future
                        </h1>
                        <h1 className="login-title login-title-white">
                            Workflo
                        </h1>
                        <p className="login-desc">
                            The next high-stakes chapter of your professional journey starts with a single, energetic flow.
                        </p>
                    </div>
                </section>

                {/* LOGIN FORM */}
                <section className="login-card-container">
                    <div className="login-card">
                        <div className="blur-accent"></div>

                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <header className="login-card-header">
                                <h2 className="login-card-title">Welcome back</h2>
                                <p className="login-card-subtitle">Enter your professional credentials</p>
                            </header>

                            {/* ✅ CONNECTED FORM */}
                            <form onSubmit={handleLogin}>

                                <div className="form-group">
                                    <label className="input-label">Email Address</label>
                                    <input
                                        className="input-field"
                                        type="email"
                                        placeholder="name@company.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <div className="input-header">
                                        <label className="input-label">Password</label>
                                        <a className="forgot-link" href="#">Forgot?</a>
                                    </div>

                                    <input
                                        className="input-field"
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <div>
                                    <button 
                                        className="btn-submit" 
                                        type="submit" 
                                        disabled={loading}
                                    >
                                        {loading ? "Logging in..." : "Login"}
                                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                                            arrow_forward
                                        </span>
                                    </button>
                                </div>

                                {/* Divider */}
                                <div className="divider-container">
                                    <div className="divider-line"></div>
                                    <span className="divider-text">or continue with</span>
                                    <div className="divider-line"></div>
                                </div>

                                {/* Social */}
                                <div className="social-buttons">
                                    <button className="btn-social" type="button">
                                        <img className="social-icon" alt="Google" src="https://lh3.googleusercontent.com/aida-public/..." />
                                        <span>Google</span>
                                    </button>

                                    <button className="btn-social" type="button">
                                        <span className="material-symbols-outlined">terminal</span>
                                        <span>GitHub</span>
                                    </button>
                                </div>

                            </form>

                            <footer className="login-footer">
                                Don't have an account?
                                <Link to="/signup"> Join workflo</Link>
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

export default Login;