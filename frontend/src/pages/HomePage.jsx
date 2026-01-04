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
      <section id="booking" className="booking-section">
        <div className="container">
          <div className="booking-form-container">
            <h2 className="booking-title">Book your outstation cabs</h2>
            <p className="booking-subtitle">Easy One-Way Taxi Booking for Your Next Drop</p>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Tariff Section */}
      <section className="tariff-section">
        <div className="container">
          <div className="tariff-header">
            <h2 className="tariff-title">Drop Taxi Outstation Tariff</h2>
            <p className="tariff-description">
              Choose from our well-maintained cars with transparent pricing, no hidden charges, and professional drivers.
            </p>
          </div>
          <div className="tariff-cards-container">
            <div className="tariff-card">
              <div className="vehicle-image-container">
                <img 
                  src="/images/cars/etios.png" 
                  alt="ETIOS"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="vehicle-details">
                <h3 className="vehicle-title">ETIOS</h3>
                <p className="vehicle-subtitle">Economical & Reliable</p>
                <div className="pricing-box">
                  <div className="pricing-item">
                    <span className="pricing-label">One Way:</span>
                    <span className="pricing-value">₹14 / km</span>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-label">Round Trip:</span>
                    <span className="pricing-value">₹13 / km</span>
                  </div>
                </div>
                <div className="vehicle-specs">
                  <div className="spec-item">
                    <span className="spec-icon">👥</span>
                    <span className="spec-text">Up to 4 Passengers</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🧳</span>
                    <span className="spec-text">3 Luggage Bags</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🚗</span>
                    <span className="spec-text">₹400 Driver Allowance</span>
                  </div>
                </div>
                <div className="vehicle-buttons">
                  <a href="#booking" className="btn-book-taxi">Book Taxi</a>
                  <a href={`tel:${ADMIN_PHONE}`} className="btn-call-taxi">Call {ADMIN_PHONE_DISPLAY}</a>
                </div>
              </div>
            </div>

            <div className="tariff-card">
              <div className="vehicle-image-container">
                <img 
                  src="/images/cars/sedan.png" 
                  alt="Sedan"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="vehicle-details">
                <h3 className="vehicle-title">Sedan</h3>
                <p className="vehicle-subtitle">Best for Solo & Couples</p>
                <div className="pricing-box">
                  <div className="pricing-item">
                    <span className="pricing-label">One Way:</span>
                    <span className="pricing-value">₹14 / km</span>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-label">Round Trip:</span>
                    <span className="pricing-value">₹13 / km</span>
                  </div>
                </div>
                <div className="vehicle-specs">
                  <div className="spec-item">
                    <span className="spec-icon">👥</span>
                    <span className="spec-text">Up to 4 Passengers</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🧳</span>
                    <span className="spec-text">3 Luggage Bags</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🚗</span>
                    <span className="spec-text">₹400 Driver Allowance</span>
                  </div>
                </div>
                <div className="vehicle-buttons">
                  <a href="#booking" className="btn-book-taxi">Book Taxi</a>
                  <a href={`tel:${ADMIN_PHONE}`} className="btn-call-taxi">Call {ADMIN_PHONE_DISPLAY}</a>
                </div>
              </div>
            </div>

            <div className="tariff-card best-choice">
              <div className="best-choice-badge">
                <span className="checkmark">✓</span>
                <span>Best Choice</span>
              </div>
              <div className="vehicle-image-container">
                <img 
                  src="/images/cars/suv.png" 
                  alt="SUV"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="vehicle-details">
                <h3 className="vehicle-title">SUV</h3>
                <p className="vehicle-subtitle">Most Popular Choice</p>
                <div className="pricing-box">
                  <div className="pricing-item">
                    <span className="pricing-label">One Way:</span>
                    <span className="pricing-value">₹19 / km</span>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-label">Round Trip:</span>
                    <span className="pricing-value">₹18 / km</span>
                  </div>
                </div>
                <div className="vehicle-specs">
                  <div className="spec-item">
                    <span className="spec-icon">👥</span>
                    <span className="spec-text">Up to 5 Passengers</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🧳</span>
                    <span className="spec-text">4 Luggage Bags</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🚗</span>
                    <span className="spec-text">₹400 Driver Allowance</span>
                  </div>
                </div>
                <div className="vehicle-buttons">
                  <a href="#booking" className="btn-book-taxi">Book Taxi</a>
                  <a href={`tel:${ADMIN_PHONE}`} className="btn-call-taxi">Call {ADMIN_PHONE_DISPLAY}</a>
                </div>
              </div>
            </div>

            <div className="tariff-card">
              <div className="vehicle-image-container">
                <img 
                  src="/images/cars/innova.png" 
                  alt="Innova Crysta"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0f2c?w=400&h=300&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="vehicle-details">
                <h3 className="vehicle-title">Innova Crysta</h3>
                <p className="vehicle-subtitle">Premium Comfort Ride</p>
                <div className="pricing-box">
                  <div className="pricing-item">
                    <span className="pricing-label">One Way:</span>
                    <span className="pricing-value">₹23 / km</span>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-label">Round Trip:</span>
                    <span className="pricing-value">₹21 / km</span>
                  </div>
                </div>
                <div className="vehicle-specs">
                  <div className="spec-item">
                    <span className="spec-icon">👥</span>
                    <span className="spec-text">Up to 6 Passengers</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🧳</span>
                    <span className="spec-text">5 Luggage Bags</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-icon">🚗</span>
                    <span className="spec-text">₹500 Driver Allowance</span>
                  </div>
                </div>
                <div className="vehicle-buttons">
                  <a href="#booking" className="btn-book-taxi">Book Taxi</a>
                  <a href={`tel:${ADMIN_PHONE}`} className="btn-call-taxi">Call {ADMIN_PHONE_DISPLAY}</a>
                </div>
              </div>
            </div>
          </div>
          <p className="tariff-disclaimer">
            * Toll charges, parking, and interstate permits are extra as applicable.
          </p>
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

