import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { getCityInfo, slugToCityName } from '../data/cityRoutes';
import { ADMIN_PHONE, ADMIN_PHONE_DISPLAY, getWhatsAppUrl } from '../config/contact';
import './CityPage.css';

const CityPage = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [cityInfo, setCityInfo] = useState(null);
  const [selectedPickup, setSelectedPickup] = useState('');

  useEffect(() => {
    if (cityName) {
      // Convert URL slug to proper city name
      const properCityName = slugToCityName(cityName);
      const info = getCityInfo(properCityName);
      if (info) {
        setCityInfo(info);
        setSelectedPickup(info.name);
      } else {
        // Redirect to home if city not found
        navigate('/');
      }
    }
  }, [cityName, navigate]);

  if (!cityInfo) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="city-page">
      {/* Hero Section */}
      <section className="city-hero-section">
        <div className="city-hero-content">
          <h1 className="city-hero-title">
            Quick and Efficient One-Way Taxi Service for You
          </h1>
          <p className="city-hero-description">
            Enjoy a hassle-free and secure one-way drop taxi service with our affordable and convenient cab booking options.
          </p>
          <div className="city-hero-buttons">
            <a href={`tel:${ADMIN_PHONE}`} className="btn-call-hero">
              CALL {ADMIN_PHONE_DISPLAY}
            </a>
            <a 
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-hero"
            >
              <span className="whatsapp-icon">💬</span>
              WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="city-booking-section">
        <div className="container">
          <div className="city-booking-form-container">
            <h2 className="city-booking-title">Book your outstation cabs</h2>
            <p className="city-booking-subtitle">Easy One-Way Taxi Booking for Your Next Drop</p>
            <BookingForm defaultPickup={selectedPickup} />
          </div>
        </div>
      </section>

      {/* All Routes Section */}
      <section className="city-routes-section">
        <div className="container">
          <h2 className="city-routes-title">
            {cityInfo.name.toUpperCase()} DROP TAXI
          </h2>
          <div className="city-routes-grid">
            {cityInfo.routes.map((route) => {
              const fromSlug = route.from.toLowerCase().replace(/\s+/g, '-');
              const toSlug = route.to.toLowerCase().replace(/\s+/g, '-');
              const uniqueKey = `${route.from}-${route.to}`;
              return (
                <a
                  key={uniqueKey}
                  href={`/route/${fromSlug}/${toSlug}`}
                  className="city-route-link"
                >
                  {route.routeText}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CityPage;

