import React from 'react';
import { Link } from 'react-router-dom';
import { ADMIN_PHONE, ADMIN_PHONE_DISPLAY, getWhatsAppUrl } from '../config/contact';
import './Footer.css';

const Footer = () => {
  const cities = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri',
    'Dindigul', 'Kanchipuram', 'Kanyakumari', 'Karur', 'Krishnagiri', 'Madurai',
    'Nagapattinam', 'Namakkal', 'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Salem',
    'Sivaganga', 'Thanjavur', 'Theni', 'Nilgiris', 'Ooty', 'Thiruvallur',
    'Thiruvarur', 'Thoothukkudi', 'Trichy', 'Tirunelveli', 'Tiruppur', 'Tiruvannamalai',
    'Vellore', 'Viluppuram', 'Virudhunagar', 'Bangalore', 'Tirupati', 'Pondicherry',
    'Ranipet', 'Tenkasi', 'Thoothukudi', 'Tirupathur', 'Tiruvallur', 'Tiruvarur',
    'Erode', 'Kallakurichi'
  ];

  return (
    <footer className="footer">
      {/* Call to Action Section */}
      <div className="footer-cta">
        <div className="container">
          <h2>Still looking for a drop taxi ?</h2>
          <div className="footer-cta-buttons">
            <a href={`tel:${ADMIN_PHONE}`} className="btn-cta-call">
              CALL {ADMIN_PHONE_DISPLAY}
            </a>
            <a 
              href={getWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-cta-whatsapp"
            >
              <span className="whatsapp-icon">💬</span>
              WHATSAPP
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Left Side - Logo and Description */}
            <div className="footer-left">
              <div className="footer-logo-circle">
                <div className="logo-text-top">NOT ONLY FOR RIDE</div>
                <div className="logo-text-curved">DROP</div>
                <div className="logo-text-straight">TAXI BRO</div>
              </div>
              <p className="footer-description">
                DropTaxiBro provides safe, reliable, and affordable one-way taxi services 
                for hassle-free travel to your destination.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon" aria-label="Twitter">🐦</a>
                <a href="#" className="social-icon" aria-label="Facebook">f</a>
                <a href="#" className="social-icon" aria-label="YouTube">▶</a>
              </div>
            </div>

            {/* Right Side - Cities List */}
            <div className="footer-right">
              <h3>DROP TAXI CITIES</h3>
              <div className="cities-columns">
                <div className="city-column">
                  {cities.slice(0, 11).map((city, index) => (
                    <div key={index} className="city-item">{city}</div>
                  ))}
                </div>
                <div className="city-column">
                  {cities.slice(11, 22).map((city, index) => (
                    <div key={index + 11} className="city-item">{city}</div>
                  ))}
                </div>
                <div className="city-column">
                  {cities.slice(22, 33).map((city, index) => (
                    <div key={index + 22} className="city-item">{city}</div>
                  ))}
                </div>
                <div className="city-column">
                  {cities.slice(33).map((city, index) => (
                    <div key={index + 33} className="city-item">{city}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-links">
              <Link to="/home">Home</Link>
              <Link to="/about-us">Explore</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy policy</Link>
            </div>
            <div className="footer-copyright">
              <p>&copy; 2024 DropTaxiBro, All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
