import React from 'react';
import { useContact } from '../context/ContactContext';
import './PublicCard.css';

const PublicCard: React.FC = () => {
  const { contact, isLoading } = useContact();

  if (isLoading) {
    return (
      <div className="public-card-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#64748b' }}>
        <p>Loading contact card...</p>
      </div>
    );
  }

  return (
    <div className="public-card-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-image" style={{ overflow: 'hidden', backgroundColor: contact.profilePicUrl ? 'transparent' : '' }}>
          {contact.profilePicUrl ? (
            <img src={contact.profilePicUrl} alt={`${contact.firstName} ${contact.lastName}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
             <span className="material-symbols-outlined" style={{ fontSize: '48px', color: '#cbd5e1' }}>person</span>
          )}
        </div>
        <h1 className="profile-name">{contact.firstName} {contact.lastName}</h1>
        <p className="profile-title">{contact.title}</p>
        {contact.location && (
          <p className="profile-location">
            <span className="material-symbols-outlined">location_on</span>
            {contact.location}
          </p>
        )}
      </div>

      {/* Action Links */}
      <div className="action-links">
        {contact.email && (
          <a href={`mailto:${contact.email}`} className="action-card">
            <div className="action-icon">
              <span className="material-symbols-outlined line-icon">mail</span>
            </div>
            <div className="action-content">
              <h3 className="action-title">Email</h3>
              <p className="action-subtitle">{contact.email}</p>
            </div>
            <span className="material-symbols-outlined arrow-icon">chevron_right</span>
          </a>
        )}

        {contact.linkedin && (
          <a href={`https://${contact.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="action-card">
            <div className="action-icon">
              <span className="material-symbols-outlined line-icon">work</span>
            </div>
            <div className="action-content">
              <h3 className="action-title">LinkedIn</h3>
              <p className="action-subtitle">/{contact.linkedin.split('/').pop() || 'profile'}</p>
            </div>
            <span className="material-symbols-outlined arrow-icon">chevron_right</span>
          </a>
        )}

        {contact.portfolio && (
          <a href={contact.portfolio.startsWith('http') ? contact.portfolio : `https://${contact.portfolio}`} target="_blank" rel="noopener noreferrer" className="action-card">
            <div className="action-icon">
              <span className="material-symbols-outlined line-icon">language</span>
            </div>
            <div className="action-content">
              <h3 className="action-title">Portfolio</h3>
              <p className="action-subtitle">{contact.portfolio.replace(/^https?:\/\//, '')}</p>
            </div>
            <span className="material-symbols-outlined arrow-icon">chevron_right</span>
          </a>
        )}
      </div>

      {/* Company Info */}
      <div className="company-info">
        <h3 className="company-name">{contact.company}</h3>
      </div>

      {/* Branding Footer */}
      <div className="branding-footer">
        Powered by <span className="brand-name">QuickContact</span>
      </div>

      {/* Floating Save Button */}
      <div className="floating-save-btn">
        <button className="btn btn-primary w-full">
          <span className="material-symbols-outlined">person_add</span>
          Save Contact
        </button>
      </div>
    </div>
  );
};

export default PublicCard;
