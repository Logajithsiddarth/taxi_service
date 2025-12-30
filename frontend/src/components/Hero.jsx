import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MapView from './MapView';
import './Hero.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Hero = ({ onBookingSuccess, selectedRoute, onRouteSelected }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    pickupLocation: '',
    dropoffLocation: '',
    travelDate: '',
    travelTime: '',
    passengers: 1
  });
  const [estimatedPrice, setEstimatedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const popularRoutes = [
    { from: 'Delhi', to: 'Agra' },
    { from: 'Mumbai', to: 'Pune' },
    { from: 'Bangalore', to: 'Mysore' },
    { from: 'Delhi', to: 'Jaipur' },
    { from: 'Chennai', to: 'Pondicherry' },
    { from: 'Hyderabad', to: 'Vijayawada' }
  ];

  const calculatePrice = async (pickup, dropoff) => {
    if (!pickup || !dropoff) return;
    
    try {
      const response = await axios.post(`${API_URL}/calculate-price`, {
        pickupLocation: pickup,
        dropoffLocation: dropoff
      });
      setEstimatedPrice(response.data);
    } catch (error) {
      console.error('Error calculating price:', error);
    }
  };

  // Handle route selection from PopularRoutes
  useEffect(() => {
    if (selectedRoute) {
      setFormData(prev => ({
        ...prev,
        pickupLocation: selectedRoute.from,
        dropoffLocation: selectedRoute.to
      }));
      calculatePrice(selectedRoute.from, selectedRoute.to);
      if (onRouteSelected) {
        setTimeout(() => onRouteSelected(), 100);
      }
    }
  }, [selectedRoute]);

  const handleRouteSelect = (route) => {
    setFormData({
      ...formData,
      pickupLocation: route.from,
      dropoffLocation: route.to
    });
    calculatePrice(route.from, route.to);
  };

  const handleLocationChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (field === 'pickupLocation' || field === 'dropoffLocation') {
      const pickup = field === 'pickupLocation' ? value : formData.pickupLocation;
      const dropoff = field === 'dropoffLocation' ? value : formData.dropoffLocation;
      if (pickup && dropoff) {
        calculatePrice(pickup, dropoff);
      } else {
        setEstimatedPrice(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const bookingTime = formData.travelDate && formData.travelTime 
        ? `${formData.travelDate}T${formData.travelTime}`
        : new Date().toISOString();

      await axios.post(`${API_URL}/bookings`, {
        ...formData,
        bookingTime
      });

      setShowSuccess(true);
      setFormData({
        customerName: '',
        phone: '',
        email: '',
        pickupLocation: '',
        dropoffLocation: '',
        travelDate: '',
        travelTime: '',
        passengers: 1
      });
      setEstimatedPrice(null);
      
      setTimeout(() => {
        setShowSuccess(false);
        if (onBookingSuccess) onBookingSuccess();
      }, 3000);
    } catch (error) {
      alert(error.response?.data?.error || 'Error creating booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1>Book Your Ride with DropTaxiBro</h1>
          <p>Safe, Reliable, and Affordable Taxi Services Across India</p>
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>24/7 Available</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Best Prices</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Verified Drivers</span>
            </div>
          </div>
        </div>
        
        <div className="booking-form-wrapper">
          <div className="booking-form-card">
            <h2>Book Your Ride</h2>
            {showSuccess && (
              <div className="success-message">
                ✓ Booking confirmed! We'll contact you shortly.
              </div>
            )}
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10 digit mobile number"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Email (Optional)</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Pickup Location *</label>
                  <input
                    type="text"
                    required
                    value={formData.pickupLocation}
                    onChange={(e) => handleLocationChange('pickupLocation', e.target.value)}
                    placeholder="From"
                  />
                </div>
                <div className="form-group">
                  <label>Drop-off Location *</label>
                  <input
                    type="text"
                    required
                    value={formData.dropoffLocation}
                    onChange={(e) => handleLocationChange('dropoffLocation', e.target.value)}
                    placeholder="To"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Travel Date</label>
                  <input
                    type="date"
                    value={formData.travelDate}
                    onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label>Travel Time</label>
                  <input
                    type="time"
                    value={formData.travelTime}
                    onChange={(e) => setFormData({ ...formData, travelTime: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Passengers</label>
                  <select
                    value={formData.passengers}
                    onChange={(e) => setFormData({ ...formData, passengers: parseInt(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>

              {estimatedPrice && (
                <div className="price-estimate">
                  <div className="price-label">Estimated Price:</div>
                  <div className="price-amount">₹{estimatedPrice.price}</div>
                  <div className="price-details">
                    Distance: {estimatedPrice.distance} km | Duration: {estimatedPrice.duration}
                  </div>
                </div>
              )}

              {formData.pickupLocation && formData.dropoffLocation && (
                <MapView 
                  pickupLocation={formData.pickupLocation}
                  dropoffLocation={formData.dropoffLocation}
                />
              )}

              <button type="submit" className="btn-book" disabled={loading}>
                {loading ? 'Booking...' : 'Book Now'}
              </button>
            </form>

            <div className="popular-routes">
              <p className="popular-routes-title">Popular Routes:</p>
              <div className="routes-list">
                {popularRoutes.map((route, index) => (
                  <button
                    key={index}
                    className="route-tag"
                    onClick={() => handleRouteSelect(route)}
                  >
                    {route.from} → {route.to}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

