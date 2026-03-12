import React from 'react';
import QRCode from 'react-qr-code';
import './QRCodeShare.css';

const QRCodeShare: React.FC = () => {
  const cardUrl = `${window.location.origin}/card`;

  return (
    <div className="qr-code-page">
      <header className="page-header">
        <h1>Share Contact</h1>
      </header>

      <div className="qr-container">
        <h2 className="qr-title">Your Digital Card</h2>
        <p className="qr-subtitle">Others can scan this code to instantly save your contact details to their phone.</p>
        
        <div className="qr-card">
          <div className="qr-wrapper">
            <QRCode 
              value={cardUrl} 
              size={200}
              fgColor="#111827"
              bgColor="#ffffff"
              level="M"
            />
          </div>
          <div className="qr-footer">
            <span className="material-symbols-outlined time-icon">schedule</span>
            <span className="time-text">Active Link: {cardUrl}</span>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn btn-secondary w-full qr-action-btn" onClick={() => navigator.clipboard.writeText(cardUrl)}>
            <span className="material-symbols-outlined">link</span>
            <div className="btn-text-content">
              <strong>Copy Link</strong>
              <small>Share URL directly</small>
            </div>
          </button>
          
          <button className="btn btn-secondary w-full qr-action-btn">
            <span className="material-symbols-outlined">bar_chart</span>
            <div className="btn-text-content">
              <strong>Analytics</strong>
              <small>View scan history</small>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRCodeShare;
