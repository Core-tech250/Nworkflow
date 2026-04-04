/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, 
  Settings, 
  Banknote, 
  Network, 
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

import './index.css';
import DotGrid from './DotGrid';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="max-w-7xl navbar-container">
        <div className="logo-text">
          <span className="logo-text">Work<span className="logo-accent">flo</span></span>
        </div>

        {/* Desktop Links */}
        <div className="desktop-links">
          <a href="#features" className="nav-link">
            Features
            <span className="nav-link-underline"></span>
          </a>
          <a href="#solutions" className="nav-link">Solutions</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>

        <div className="desktop-actions">
          <button className="btn-login" onClick={() => navigate('/login')}>Log in</button>
          <button className="btn-primary">
            Join now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mobile-menu"
        >
          <a href="#features" className="mobile-nav-link">Features</a>
          <a href="#solutions" className="mobile-nav-link">Solutions</a>
          <a href="#pricing" className="mobile-nav-link">Pricing</a>
          <hr className="mobile-divider" />
          <button className="mobile-login" onClick={() => { navigate('/login'); setIsOpen(false); }}>Log in</button>
          <button className="btn-primary btn-primary-mobile">
            Join now
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, linkText, iconColorClass }: { icon: any, title: string, description: string, linkText: string, iconColorClass: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="feature-card"
  >
    <div className={`feature-icon-wrapper ${iconColorClass}`}>
      <Icon className="feature-icon" />
    </div>
    <h3 className="feature-title">{title}</h3>
    <p className="feature-desc">
      {description}
    </p>
    <a href="#" className="feature-link">
      {linkText} <ArrowRight className="feature-link-icon" />
    </a>
  </motion.div>
);

export default function App() {
  const navigate = useNavigate();
  return (
    <div className="app-container">
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
        <DotGrid
          dotSize={6}
          gap={16}
          baseColor="#2d292cff"
          activeColor="#3b82f6"
          proximity={120}
          resistance={750}
          returnDuration={1.5}
        />
      </div>
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl hero-section">
        <div className="hero-grid">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge">
              <div className="badge-dot" />
              <span className="badge-text">The Future of Talent</span>
            </div>
            
            <h1 className="hero-title">
              Elevate your job <br />
              Work<span className="title-accent-container">flo</span>.
            </h1>

            <p className="hero-desc">
              Stop platform hunting. Start working. <br />Workflo is the one-stop platform designed for modern job seekers.
            </p>

            <div className="hero-actions">
              <button className="btn-hero-primary">
                Try Now
              </button>
              <button className="btn-hero-secondary" onClick={() => navigate('/jobs')}>
                View Careers
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hero-image-container"
          >
            {/* Pixel Art Character */}
            <div className="hero-image-wrapper">
              <img 
                src="src/img/man.png"
                alt="Pixel Art Professional" 
                className="hero-image"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Momentum Badge */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="momentum-badge"
            >
              <div className="momentum-icon-wrapper">
                <Zap className="momentum-icon" />
              </div>
              <div>
                <p className="momentum-label">Current Momentum</p>
                <p className="momentum-value">98.4% Match Rate</p>
              </div>
            </motion.div>

            {/* Decorative elements */}
            <div className="hero-glow" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="max-w-7xl features-grid">
          <FeatureCard 
            icon={Settings}
            title="AI Matching"
            description="Our neural engines don't just read resumes; they decode your professional trajectory and latent potential."
            linkText="Explore Engine"
            iconColorClass="icon-theme"
          />
          <FeatureCard 
            icon={Banknote}
            title="Salary Insights"
            description="Real-time data transparency across global markets. Know your exact worth before the first interview begins."
            linkText="Check Market"
            iconColorClass="icon-blue"
          />
          <FeatureCard 
            icon={Network}
            title="Direct Networking"
            description="Bypass the gatekeepers. Connect instantly with technical leads and founders through our verified conduit."
            linkText="Join Network"
            iconColorClass="icon-purple"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-bg" />
        
        <div className="cta-content">
          <h2 className="cta-title">
            READY TO UPGRADE YOUR <br />
            <span className="cta-accent">WORKFLOW?</span>
          </h2>
          
          <p className="cta-desc">
            Thousands of high-performance professionals are finding their next conduit through Workflo. Your precision career starts here.
          </p>

          <button className="btn-cta">
            Join now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="max-w-7xl footer-content">
          <div className="logo-text">
            <span className="logo-text">Work<span className="logo-accent">flo</span></span>
          </div>

          <div className="footer-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Contact</a>
            <a href="#" className="footer-link">Twitter</a>
            <a href="#" className="footer-link">Linkedin</a>
          </div>

          <p className="footer-copyright">
            © 2024 WORKFLO. KINETIC PRECISION FOR YOUR CAREER.
          </p>
        </div>
      </footer>
    </div>
  );
}
