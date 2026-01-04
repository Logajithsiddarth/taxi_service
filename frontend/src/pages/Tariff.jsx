import React from 'react';
import { Link } from 'react-router-dom';
import './Tariff.css';

const Tariff = () => {
  const tariffData = [
    {
      vehicleType: 'Sedan',
      subtitle: 'Best for Solo & Couples',
      oneWay: '₹14 / km',
      roundTrip: '₹13 / km',
      passengers: 'Up to 4 Passengers',
      luggage: '3 Luggage Bags',
      driverAllowance: '₹400 Driver Allowance',
      // White Sedan (Maruti Suzuki Dzire style) - front three-quarter view
      image: '/images/cars/sedan.png',
      fallbackImage: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=90',
      isBestChoice: false
    },
    {
      vehicleType: 'SUV',
      subtitle: 'Most Popular Choice',
      oneWay: '₹19 / km',
      roundTrip: '₹18 / km',
      passengers: 'Up to 5 Passengers',
      luggage: '4 Luggage Bags',
      driverAllowance: '₹400 Driver Allowance',
      image: '/images/cars/suv.png',
      fallbackImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=90',
      isBestChoice: true
    },
    {
      vehicleType: 'Innova Crysta',
      subtitle: 'Premium Comfort Ride',
      oneWay: '₹23 / km',
      roundTrip: '₹21 / km',
      passengers: 'Up to 6 Passengers',
      luggage: '5 Luggage Bags',
      driverAllowance: '₹500 Driver Allowance',
      image: '/images/cars/innova.png',
      fallbackImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0f2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=90',
      isBestChoice: false
    },
    {
      vehicleType: 'ETIOS',
      subtitle: 'Economical & Reliable',
      oneWay: '₹14 / km',
      roundTrip: '₹13 / km',
      passengers: 'Up to 4 Passengers',
      luggage: '3 Luggage Bags',
      driverAllowance: '₹400 Driver Allowance',
      image: '/images/cars/etios.png',
      fallbackImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=90',
      isBestChoice: false
    }
  ];

  const terms = [
    'Maximum 4 passenger capacity for Sedan',
    'Maximum 7 passenger capacity for SUV',
    'Minimum 130km coverage for one way trip',
    'Minimum 250km coverage for round trip.',
    'One day Round trip close by 11pm at ur pickup',
    'Waiting charges Rs.150 per hour in between ur trip.',
    'Food break, tea break, & rest room no waiting chrgs.',
    'Cancellation charges Rs.300 after driver arrived.',
    'Luggage load in carrier Rs.300 if Mention in QT.',
    'Note down starting and ending km is must.',
    'Permit charges and Driver Bata is same as quoted.',
    'Toll charges will be paid thru fastag by Driver.',
    'Payment transfer by online or by cash.',
    'EOT calculated running km, Toll by fastag & rest all.',
    'Toll fees, interstate Permit, Hill charges pet charges waiting charges (if any) are extra',
    'For Bangalore minimum 300km per day in Round trip',
    '1 day means 1 calendar day(from midnight 12 to next midnight 12)'
  ];

  return (
    <div className="tariff-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/home">Home</Link>
          <span className="breadcrumb-separator"> / </span>
          <span>Tariff</span>
        </div>

        {/* Main Heading */}
        <div className="page-header">
          <h1>Drop Taxi Tariff</h1>
        </div>

        {/* Tariff Cards */}
        <div className="tariff-cards-section">
          <h2 className="table-title">Drop Taxi Tariff</h2>
          <div className="tariff-cards-container">
            {tariffData.map((vehicle, index) => (
              <div 
                key={index} 
                className={`tariff-card ${vehicle.isBestChoice ? 'best-choice' : ''}`}
              >
                {vehicle.isBestChoice && (
                  <div className="best-choice-badge">
                    <span className="checkmark">✓</span>
                    <span>Best Choice</span>
                  </div>
                )}
                <div className="vehicle-image-container">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.vehicleType}
                    className="vehicle-image"
                    onError={(e) => {
                      // If local image fails, use fallback image
                      if (e.target.src !== vehicle.fallbackImage) {
                        e.target.src = vehicle.fallbackImage;
                      } else {
                        e.target.src = 'https://via.placeholder.com/400x300?text=' + vehicle.vehicleType;
                      }
                    }}
                  />
                </div>
                <div className="vehicle-details">
                  <h3 className="vehicle-title">{vehicle.vehicleType}</h3>
                  <p className="vehicle-subtitle">{vehicle.subtitle}</p>
                  <div className="pricing-box">
                    <div className="pricing-item">
                      <span className="pricing-label">One Way:</span>
                      <span className="pricing-value">{vehicle.oneWay}</span>
                    </div>
                    <div className="pricing-item">
                      <span className="pricing-label">Round Trip:</span>
                      <span className="pricing-value">{vehicle.roundTrip}</span>
                    </div>
                  </div>
                  <div className="vehicle-specs">
                    <div className="spec-item">
                      <span className="spec-icon">👥</span>
                      <span className="spec-text">{vehicle.passengers}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">🧳</span>
                      <span className="spec-text">{vehicle.luggage}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">🚗</span>
                      <span className="spec-text">{vehicle.driverAllowance}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="terms-section">
          <h2 className="terms-heading">Terms and conditions</h2>
          <h3 className="terms-subheading">Points before ur travel</h3>

          {/* Vehicle Assignment Info */}
          <div className="vehicle-assignment">
            <div className="assignment-item">
              <strong>Any Sedan:</strong> Swift Dzire Toyota Etios Tata Zest Hyundai Xcent Nissan sunny anyone will be assigned
            </div>
            <div className="assignment-item">
              <strong>Any SUV:</strong> Innova Xylo Ertiga any one will be assigned
            </div>
          </div>

          {/* Terms List */}
          <ul className="terms-list">
            {terms.map((term, index) => (
              <li key={index}>{term}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tariff;
