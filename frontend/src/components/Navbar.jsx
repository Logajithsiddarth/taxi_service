import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ADMIN_PHONE, ADMIN_PHONE_DISPLAY } from '../config/contact';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
          <div className="logo-circle">
            <div className="logo-text-small">PAY ONLY FOR DROP</div>
            <div className="logo-oval">
              <span className="logo-national">DROP</span>
              <span className="logo-taxi">TAXI</span>
              <span className="logo-bro">BRO</span>
            </div>
          </div>
        </Link>
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/home" 
            className={`nav-link ${location.pathname === '/' || location.pathname === '/home' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            HOME
          </Link>
          <Link 
            to="/about-us" 
            className={`nav-link ${location.pathname === '/about-us' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            ABOUT US
          </Link>
          <Link 
            to="/contact-us" 
            className={`nav-link ${location.pathname === '/contact-us' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            CONTACT US
          </Link>
          <Link 
            to="/tariff" 
            className={`nav-link ${location.pathname === '/tariff' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            TARIFF
          </Link>
          <Link 
            to="/terms" 
            className={`nav-link ${location.pathname === '/terms' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            TERMS
          </Link>
          <Link 
            to="/privacy" 
            className={`nav-link ${location.pathname === '/privacy' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            PRIVACY
          </Link>
        </div>
        <a href={`tel:${ADMIN_PHONE}`} className="btn-call-nav">
          CALL {ADMIN_PHONE_DISPLAY}
        </a>
        <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

