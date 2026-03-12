import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="logo">QuickContact</div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#" onClick={e => e.preventDefault()}>Pricing</a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <h1>Share your contact details in a snap</h1>
        <p className="subtitle">
          The simplest way to exchange professional information. Create your custom QR code and start networking smarter today. No apps required for recipients.
        </p>
        
        <div className="trust-badge">
          <div className="avatars">
            <span className="material-symbols-outlined">account_circle</span>
            <span className="material-symbols-outlined">account_circle</span>
            <span className="material-symbols-outlined">account_circle</span>
          </div>
          <span>Trusted by 10,000+ professionals</span>
        </div>

        <button className="btn btn-primary" onClick={() => navigate('/create')}>
          <span className="material-symbols-outlined">qr_code_scanner</span>
          Scan to Save
        </button>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <h2 className="section-title">Networking made simple</h2>
        <p className="section-subtitle">Designed for modern professionals who value speed and elegance in every interaction.</p>
        
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon"><span className="material-symbols-outlined">bolt</span></div>
            <h3>Instant Sharing</h3>
            <p>Just show your QR code and others can scan it with their camera. No data typing required.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><span className="material-symbols-outlined">app_blocking</span></div>
            <h3>No App Required</h3>
            <p>People don't need to download anything to save your contact info. It opens in any browser.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><span className="material-symbols-outlined">update</span></div>
            <h3>Always Up-to-Date</h3>
            <p>Update your phone number or title anytime without having to print new QR codes.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat">
          <h4>500k+</h4>
          <p>Scans Daily</p>
        </div>
        <div className="stat">
          <h4>10k+</h4>
          <p>Active Users</p>
        </div>
        <div className="stat">
          <h4>150+</h4>
          <p>Countries</p>
        </div>
        <div className="stat">
          <h4>4.9/5</h4>
          <p>User Rating</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to upgrade your business card?</h2>
        <p>Join thousands of professionals sharing their contacts digitally. It's free to start and takes less than 60 seconds.</p>
        <button className="btn btn-primary" onClick={() => navigate('/create')}>
          Create Your Card
        </button>
        <p className="micro-text">No credit card required. Cancel anytime.</p>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-logo">QuickContact</div>
        <div className="footer-links">
          <a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a>
          <a href="#" onClick={e => e.preventDefault()}>Terms of Service</a>
          <a href="#" onClick={e => e.preventDefault()}>Help Center</a>
          <a href="#" onClick={e => e.preventDefault()}>Contact</a>
        </div>
        <div className="footer-copyright">
          © 2026 QuickContact Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
