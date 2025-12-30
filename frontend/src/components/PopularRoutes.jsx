import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PopularRoutes.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const PopularRoutes = ({ onRouteSelect }) => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPopularRoutes();
  }, []);

  const fetchPopularRoutes = async () => {
    try {
      const response = await axios.get(`${API_URL}/popular-routes`);
      setRoutes(response.data);
    } catch (error) {
      console.error('Error fetching routes:', error);
      // Fallback routes
      setRoutes([
        { from: 'Delhi', to: 'Agra', price: 2500, distance: 210, duration: '3.5 hrs' },
        { from: 'Mumbai', to: 'Pune', price: 3000, distance: 150, duration: '2.5 hrs' },
        { from: 'Bangalore', to: 'Mysore', price: 2800, distance: 145, duration: '3 hrs' },
        { from: 'Delhi', to: 'Jaipur', price: 3200, distance: 280, duration: '5 hrs' },
        { from: 'Chennai', to: 'Pondicherry', price: 2200, distance: 160, duration: '3 hrs' },
        { from: 'Hyderabad', to: 'Vijayawada', price: 2400, distance: 270, duration: '4.5 hrs' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="routes" className="popular-routes-section">
      <div className="container">
        <div className="section-header">
          <h2>Popular One Way Routes</h2>
          <p>Choose from our most popular intercity routes with best prices</p>
        </div>

        {loading ? (
          <div className="loading">Loading routes...</div>
        ) : (
          <div className="routes-grid">
            {routes.map((route, index) => (
              <div key={index} className="route-card">
                <div className="route-header">
                  <div className="route-path">
                    <div className="route-city">{route.from}</div>
                    <div className="route-arrow">→</div>
                    <div className="route-city">{route.to}</div>
                  </div>
                </div>
                <div className="route-details">
                  <div className="route-info">
                    <span className="info-label">Distance:</span>
                    <span className="info-value">{route.distance} km</span>
                  </div>
                  <div className="route-info">
                    <span className="info-label">Duration:</span>
                    <span className="info-value">{route.duration}</span>
                  </div>
                </div>
                <div className="route-price">
                  <span className="price-label">Starting from</span>
                  <span className="price-value">₹{route.price}</span>
                </div>
                <button 
                  className="btn-route"
                  onClick={() => {
                    if (onRouteSelect) {
                      onRouteSelect(route);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  Book This Route
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularRoutes;

