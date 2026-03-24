import React from 'react';
import {Link} from 'react-router-dom';
import './index.css';
import './login.css';

const Login: React.FC = () => {
    return (
        <div className="login-page">
            {/* TopNavBar mapped from existing index.css classes */}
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
                        <button className="btn-primary">Sign up</button>
                    </div>
                    <button className="mobile-menu-btn">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </nav>

            <main className="login-main">
                {/* Left Side: Editorial Branding */}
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

                {/* Right Side: Login Card */}
                <section className="login-card-container">
                    <div className="login-card">
                        <div className="blur-accent"></div>

                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <header className="login-card-header">
                                <h2 className="login-card-title">Welcome back</h2>
                                <p className="login-card-subtitle">Enter your professional credentials</p>
                            </header>

                            <form>
                                <div className="form-group">
                                    <label className="input-label" htmlFor="email">Email Address</label>
                                    <input className="input-field" id="email" placeholder="name@company.com" type="email" />
                                </div>

                                <div className="form-group">
                                    <div className="input-header">
                                        <label className="input-label" htmlFor="password" style={{ margin: 0 }}>Password</label>
                                        <a className="forgot-link" href="#">Forgot?</a>
                                    </div>
                                    <input className="input-field" id="password" placeholder="••••••••" type="password" />
                                </div>

                                <div>
                                    <button className="btn-submit" type="submit">
                                        Login
                                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
                                    </button>
                                </div>

                                <div className="divider-container">
                                    <div className="divider-line"></div>
                                    <span className="divider-text">or continue with</span>
                                    <div className="divider-line"></div>
                                </div>

                                <div className="social-buttons">
                                    <button className="btn-social" type="button">
                                        <img className="social-icon" alt="Google logo icon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZO1pL-UaQMhU4L3ixQTs_YxLXf2nRMB7T8PvtMTOXf-9GBtO5XFxgd6GeKp21Omft11w2OzBlWvOVcDlpXYn57Iqrl-ZHveK5-jMMua0_5uxrZkfWmDWe60lh-evc1V7ZwCfLTrLpgoUWs9wDtj4nfGkblNc2hbilldR1OF4va_uFNuYbISb5oU5zMWUDpFh8c7wdGziCXvXyIu2wqX4dXzdRiwM5qGBU87l58dg1MtN4bqW5NqEA-PvwMElozrUj-GQsPIbiW7GU" />
                                        <span>Google</span>
                                    </button>
                                    <button className="btn-social" type="button">
                                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>terminal</span>
                                        <span>GitHub</span>
                                    </button>
                                </div>
                            </form>

                            <footer className="login-footer">
                                Don't have an account? 
                                <a href="#">Join workflo</a>
                            </footer>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer using index.css classes */}
            <footer className="footer" style={{ padding: '1.5rem', marginTop: 'auto', borderTop: '1px solid var(--border-light)', backgroundColor: 'black' }}>
                <div className="max-w-7xl footer-content" style={{ width: '100%' }}>
                    <div className="logo-text" style={{ fontSize: '1.125rem' }}>
                        <span style={{ color: 'white' }}>workflo</span>
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Privacy</a>
                        <a href="#" className="footer-link">Terms</a>
                        <a href="#" className="footer-link">Cookies</a>
                    </div>
                    <p className="footer-copyright">
                        © 2024 workflo. Kinetic Professional Recruitment.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Login;
