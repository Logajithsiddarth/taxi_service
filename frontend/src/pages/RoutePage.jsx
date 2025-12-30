import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import BookingForm from '../components/BookingForm';
import RouteMap from '../components/RouteMap';
import { slugToCityName } from '../data/cityRoutes';
import { ADMIN_PHONE } from '../config/contact';
import './RoutePage.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const RoutePage = () => {
  const { fromCity, toCity } = useParams();
  const navigate = useNavigate();
  const [routeInfo, setRouteInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pricing, setPricing] = useState(null);

  // Handle route calculation from map
  const handleRouteCalculated = (routeData) => {
    if (routeData && routeData.distance > 0) {
      setRouteInfo(prev => ({
        ...prev,
        distance: routeData.distance,
        distanceKm: routeData.distanceKm,
        duration: routeData.duration
      }));
      calculatePricing(routeData.distance);
    }
  };

  useEffect(() => {
    if (fromCity && toCity) {
      fetchRouteInfo();
    }
  }, [fromCity, toCity]);

  const fetchRouteInfo = async () => {
    try {
      setLoading(true);
      const properFromCity = slugToCityName(fromCity);
      const properToCity = slugToCityName(toCity);

      // Get distance and duration from backend
      const response = await axios.post(`${API_URL}/calculate-price`, {
        pickupLocation: properFromCity,
        dropoffLocation: properToCity
      });

      if (response.data && response.data.distance) {
        const distance = Math.round(response.data.distance * 10) / 10; // Round to 1 decimal
        
        // Format duration properly
        let formattedDuration = '0 hrs';
        if (response.data.durationText) {
          formattedDuration = response.data.durationText;
        } else if (response.data.duration) {
          // If duration is a number (minutes), convert it
          if (typeof response.data.duration === 'number') {
            const totalMinutes = response.data.duration;
            const hours = Math.floor(totalMinutes / 60);
            const minutes = Math.round(totalMinutes % 60);
            if (hours === 0) {
              formattedDuration = `${minutes} minutes`;
            } else if (minutes === 0) {
              formattedDuration = `${hours} hours`;
            } else {
              formattedDuration = `${hours} hours ${minutes} minutes`;
            }
          } else {
            formattedDuration = response.data.duration;
          }
        }
        
        const distanceKm = Math.round(distance);
        setRouteInfo({
          from: properFromCity,
          to: properToCity,
          distance: distance,
          duration: formattedDuration,
          distanceKm: distanceKm
        });

        // Calculate pricing based on distance
        calculatePricing(distance);
      } else {
        // If no data, try to calculate from map coordinates
        console.warn('No distance data from API, attempting fallback calculation');
        setRouteInfo({
          from: properFromCity,
          to: properToCity,
          distance: 0,
          duration: 'Calculating...',
          distanceKm: 0
        });
        // Will be updated when map loads
      }
    } catch (error) {
      console.error('Error fetching route info:', error);
      // Fallback values - will try to calculate from map
      const fallbackFrom = slugToCityName(fromCity);
      const fallbackTo = slugToCityName(toCity);
      setRouteInfo({
        from: fallbackFrom,
        to: fallbackTo,
        distance: 0,
        duration: 'Calculating...',
        distanceKm: 0
      });
      // Initialize pricing with 0
      calculatePricing(0);
    } finally {
      setLoading(false);
    }
  };

  const calculatePricing = (distance) => {
    if (!distance || distance === 0) {
      // Set pricing to 0 if no distance
      setPricing({
        sedan: { ratePerKm: 14, tripFare: 0, vehicleType: 'SEDAN' },
        etios: { ratePerKm: 14, tripFare: 0, vehicleType: 'ETIOS' },
        suv: { ratePerKm: 19, tripFare: 0, vehicleType: 'SUV' },
        innova: { ratePerKm: 20, tripFare: 0, vehicleType: 'INNOVA' }
      });
      return;
    }

    const pricingData = {
      sedan: {
        ratePerKm: 14,
        tripFare: Math.round(distance * 14),
        vehicleType: 'SEDAN'
      },
      etios: {
        ratePerKm: 14,
        tripFare: Math.round(distance * 14),
        vehicleType: 'ETIOS'
      },
      suv: {
        ratePerKm: 19,
        tripFare: Math.round(distance * 19),
        vehicleType: 'SUV'
      },
      innova: {
        ratePerKm: 20,
        tripFare: Math.round(distance * 20),
        vehicleType: 'INNOVA'
      }
    };

    setPricing(pricingData);
  };

  if (loading) {
    return <div className="route-loading">Loading route information...</div>;
  }

  if (!routeInfo) {
    return <div className="route-error">Route not found</div>;
  }

  return (
    <div className="route-page">
      {/* Map Section */}
      <section className="route-map-section">
        <div className="route-map-container">
          <RouteMap 
            fromCity={routeInfo.from} 
            toCity={routeInfo.to}
            onRouteCalculated={handleRouteCalculated}
          />
        </div>
      </section>

      {/* Route Information Banner */}
      <section className="route-banner">
        <div className="container">
          <h1 className="route-banner-title">
            Convenient and Affordable {routeInfo.from} to {routeInfo.to} Taxi Drops - Book with Us Now
          </h1>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="route-booking-section">
        <div className="container">
          <div className="route-booking-container">
            <h2 className="route-booking-title">Book your outstation cabs</h2>
            <p className="route-booking-subtitle">Easy One-Way Taxi Booking for Your Next Drop</p>
            <BookingForm 
              defaultPickup={routeInfo.from} 
              defaultDrop={routeInfo.to}
            />
          </div>
        </div>
      </section>

      {/* Route Information Sections */}
      <section className="route-info-section">
        <div className="container">
          <div className="route-info-content">
            <h2 className="route-info-title">The Convenience of a One-Way Taxi Service:</h2>
            <p className="route-info-text">
              Are you planning a trip from {routeInfo.from} to {routeInfo.to} and looking for a hassle-free travel option? 
              Look no further than our one-way taxi service at DropTaxiBro! With our safe, reliable, and affordable 
              transportation solutions, you can sit back and relax during your journey. Book your drop taxi from {routeInfo.from} 
              to {routeInfo.to} or any other city in South India.
            </p>

            <h2 className="route-info-title">Safe and Reliable Outstation Taxi Services:</h2>
            <p className="route-info-text">
              At DropTaxiBro, we understand the importance of safety and reliability. All our drivers are experienced, 
              licensed, and follow necessary safety protocols to ensure a comfortable and secure journey from {routeInfo.from} 
              to {routeInfo.to}.
            </p>

            <h2 className="route-info-title">Distance and Approximate Travel Estimation</h2>
            <div className="route-stats">
              <div className="route-stat-item">
                <span className="stat-label">Distance:</span>
                <span className="stat-value">{routeInfo.distanceKm > 0 ? `${routeInfo.distanceKm} km` : '0 km'}</span>
              </div>
              <div className="route-stat-item">
                <span className="stat-label">Approximate Travel Time:</span>
                <span className="stat-value">{routeInfo.duration || '0 hrs'}</span>
              </div>
            </div>
            <p className="route-info-note">
              Note: Travel time may vary due to traffic conditions, weather, and other factors.
            </p>

            {/* Pricing Table - Always show, calculate based on distance */}
            <div className="pricing-table-container">
              <h2 className="route-info-title">Pricing</h2>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Vehicle Type</th>
                    <th>Rate/KM</th>
                    <th>Trip Fare</th>
                    <th>Additional Charge</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>SEDAN</td>
                    <td>Rs.14/KM</td>
                    <td>Rs.{pricing ? pricing.sedan.tripFare : (routeInfo.distanceKm * 14)}</td>
                    <td>One Way Toll</td>
                  </tr>
                  <tr>
                    <td>ETIOS</td>
                    <td>Rs.14/KM</td>
                    <td>Rs.{pricing ? pricing.etios.tripFare : (routeInfo.distanceKm * 14)}</td>
                    <td>One Way Toll</td>
                  </tr>
                  <tr>
                    <td>SUV</td>
                    <td>Rs.19/KM</td>
                    <td>Rs.{pricing ? pricing.suv.tripFare : (routeInfo.distanceKm * 19)}</td>
                    <td>One Way Toll</td>
                  </tr>
                  <tr>
                    <td>INNOVA</td>
                    <td>Rs.20/KM</td>
                    <td>Rs.{pricing ? pricing.innova.tripFare : (routeInfo.distanceKm * 20)}</td>
                    <td>One Way Toll</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="route-info-title">Affordable Pricing with Transparent Billing:</h2>
            <p className="route-info-text">
              At DropTaxiBro, we believe in transparent pricing with no hidden charges. You can get an instant quote 
              for the {routeInfo.from} to {routeInfo.to} drop taxi service and will only pay for the distance traveled. 
              We also offer a variety of payment options for your convenience.
            </p>

            <h2 className="route-info-title">Booking Your {routeInfo.from} to {routeInfo.to} Drop Taxi with Ease:</h2>
            <p className="route-info-text">
              Booking your one-way taxi service with us is a breeze! You can easily book your drop taxi online or by 
              calling our customer support team. We offer flexible booking options, and you can also track your taxi 
              in real-time.
            </p>

            <h2 className="route-info-title">Why Choose Our Company for Your Travel Needs?</h2>
            <p className="route-info-text">
              At DropTaxiBro, we are committed to providing our customers with a hassle-free and reliable travel experience. 
              Our fleet of well-maintained vehicles, experienced drivers, and transparent pricing make us the perfect choice 
              for your travel needs.
            </p>
            <p className="route-info-text">
              So, what are you waiting for? Book your {routeInfo.from} to {routeInfo.to} drop taxi with us today, and enjoy 
              a comfortable and secure journey to your destination. We also offer a range of outstation taxi services to 
              various destinations in South India, so you can travel hassle-free wherever you go!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoutePage;

