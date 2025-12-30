import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ADMIN_PHONE, ADMIN_PHONE_DISPLAY, getWhatsAppUrl } from '../config/contact';
import './ContactUs.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/contact`, formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
  };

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
    <div className="contact-us-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/home">Home</Link>
          <span className="breadcrumb-separator"> / </span>
          <span>Contact Us</span>
        </div>

        {/* Page Title */}
        <div className="page-header">
          <h1>Contact Us</h1>
        </div>

        {/* Contact Information Section */}
        <div className="contact-info-section">
          <div className="contact-info-card">
            <h3>Contact Number</h3>
            <p>{ADMIN_PHONE_DISPLAY}</p>
            <a 
              href={getWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="contact-whatsapp-link"
            >
              <span className="whatsapp-icon">💬</span>
              WhatsApp Us
            </a>
          </div>
          <div className="contact-info-card">
            <h3>Mail</h3>
            <p>support@droptaxibro.com</p>
          </div>
          <div className="contact-info-card">
            <h3>Our Address</h3>
            <p>62nd street 10th sector Kk Nagar Chennai 600078</p>
          </div>
        </div>

        {/* Company Description and Social Media */}
        <div className="company-section">
          <div className="company-left">
            <div className="company-logo-small">
              <div className="logo-text-top">PAY ONLY FOR DROP</div>
              <div className="logo-oval-small">
                <span className="logo-drop">DROP</span>
                <span className="logo-taxi-small">TAXI</span>
                <span className="logo-bro-small">BRO</span>
              </div>
            </div>
            <p className="company-description">
              DropTaxiBro provides safe, reliable, and affordable one-way taxi services 
              for hassle-free travel to your destination.
            </p>
            <div className="social-media-icons">
              <a href="#" className="social-icon" aria-label="Twitter">🐦</a>
              <a href="#" className="social-icon" aria-label="Facebook">f</a>
              <a href="#" className="social-icon" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div className="company-right">
            <h2 className="cities-heading">DROP TAXI CITIES</h2>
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
  );
};

export default ContactUs;
