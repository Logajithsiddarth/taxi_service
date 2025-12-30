import React from 'react';
import { ADMIN_PHONE, ADMIN_PHONE_DISPLAY, getWhatsAppUrl } from '../config/contact';
import './FloatingButtons.css';

const FloatingButtons = () => {
  return (
    <div className="floating-buttons">
      {/* WhatsApp Button - Left Side */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-btn-whatsapp"
        aria-label="WhatsApp"
      >
        <span className="floating-btn-icon">💬</span>
        <span className="floating-btn-text">WhatsApp</span>
      </a>

      {/* Call Button - Right Side */}
      <a
        href={`tel:${ADMIN_PHONE}`}
        className="floating-btn floating-btn-call"
        aria-label="Call"
      >
        <span className="floating-btn-icon">📞</span>
        <span className="floating-btn-text">Call</span>
      </a>
    </div>
  );
};

export default FloatingButtons;









