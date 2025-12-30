import React, { useState } from 'react';
import BookingForm from '../components/BookingForm';
import CityGrid from '../components/CityGrid';
import { ADMIN_PHONE, ADMIN_PHONE_DISPLAY, getWhatsAppUrl } from '../config/contact';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Travel with DropTaxiBro
            <span className="title-line-2">Taxi</span>
          </h1>
          <p className="hero-description">
            DropTaxiBro provides one way and round trip outstation taxi service at affordable price.
          </p>
          <div className="hero-buttons">
            <a href={`tel:${ADMIN_PHONE}`} className="btn-call">
              CALL {ADMIN_PHONE_DISPLAY}
            </a>
            <a 
              href={getWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <span className="whatsapp-icon">💬</span>
              WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="booking-section">
        <div className="container">
          <div className="booking-form-container">
            <h2 className="booking-title">Book your outstation cabs</h2>
            <p className="booking-subtitle">Easy One-Way Taxi Booking for Your Next Drop</p>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* City Grid Section */}
      <section className="cities-section">
        <div className="container">
          <h2 className="cities-title">
            <span className="sun-icon">☀️</span>
            Drop Taxi Cities
          </h2>
          <CityGrid />
        </div>
      </section>
    </div>
  );
};

export default HomePage;

