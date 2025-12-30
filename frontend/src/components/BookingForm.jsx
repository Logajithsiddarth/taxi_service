import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './BookingForm.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const BookingForm = ({ defaultPickup = '', defaultDrop = '' }) => {
  const [formData, setFormData] = useState({
    bookingType: 'one-way',
    name: '',
    mobile: '',
    pickupLocation: defaultPickup,
    dropLocation: defaultDrop,
    pickupTime: '12:00 AM',
    pickupDate: '',
    returnDate: '',
    vehicleType: ''
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [tripEstimation, setTripEstimation] = useState(null);
  const [showEstimation, setShowEstimation] = useState(false);
  
  // Location autocomplete states
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [dropSuggestions, setDropSuggestions] = useState([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropSuggestions, setShowDropSuggestions] = useState(false);
  const pickupInputRef = useRef(null);
  const dropInputRef = useRef(null);
  const suggestionsTimeoutRef = useRef(null);

  // Update pickup and drop locations when defaults change
  useEffect(() => {
    if (defaultPickup) {
      setFormData(prev => ({ ...prev, pickupLocation: defaultPickup }));
    }
    if (defaultDrop) {
      setFormData(prev => ({ ...prev, dropLocation: defaultDrop }));
    }
  }, [defaultPickup, defaultDrop]);

  // Fetch location suggestions from Nominatim
  const fetchLocationSuggestions = async (query, setSuggestions) => {
    if (!query || query.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&countrycodes=in`,
        {
          headers: {
            'User-Agent': 'TaxiBookingApp/1.0'
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        setSuggestions(data.map(item => item.display_name));
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  // Handle pickup location input with debounce
  const handlePickupLocationChange = (value) => {
    setFormData(prev => ({ ...prev, pickupLocation: value }));
    setShowPickupSuggestions(true);
    
    if (suggestionsTimeoutRef.current) {
      clearTimeout(suggestionsTimeoutRef.current);
    }
    
    suggestionsTimeoutRef.current = setTimeout(() => {
      fetchLocationSuggestions(value, setPickupSuggestions);
    }, 300);
  };

  // Handle drop location input with debounce
  const handleDropLocationChange = (value) => {
    setFormData(prev => ({ ...prev, dropLocation: value }));
    setShowDropSuggestions(true);
    
    if (suggestionsTimeoutRef.current) {
      clearTimeout(suggestionsTimeoutRef.current);
    }
    
    suggestionsTimeoutRef.current = setTimeout(() => {
      fetchLocationSuggestions(value, setDropSuggestions);
    }, 300);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ''))) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }

    if (!formData.pickupLocation.trim()) {
      newErrors.pickupLocation = 'Pickup location is required';
    }

    if (!formData.dropLocation.trim()) {
      newErrors.dropLocation = 'Drop location is required';
    }

    if (!formData.pickupTime || formData.pickupTime === '12:00 AM') {
      newErrors.pickupTime = 'Enter valid Pickup Time';
    }

    if (!formData.pickupDate) {
      newErrors.pickupDate = 'Pickup date is required';
    }

    if (formData.bookingType === 'round-trip' && !formData.returnDate) {
      newErrors.returnDate = 'Return date is required';
    }

    if (!formData.vehicleType || formData.vehicleType === 'Select vehicle type') {
      newErrors.vehicleType = 'Please select a vehicle type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Get vehicle rate per km
  const getVehicleRate = (vehicleType) => {
    const rates = {
      'Hatchback': 12,
      'Sedan': 14,
      'SUV': 19,
      'Premium Sedan': 16,
      'Premium SUV': 20,
      'ETIOS': 14,
      'INNOVA': 20
    };
    return rates[vehicleType] || 14;
  };

  // Format duration
  const formatDuration = (minutes) => {
    if (!minutes) return '0 hrs';
    const days = Math.floor(minutes / (24 * 60));
    const hours = Math.floor((minutes % (24 * 60)) / 60);
    const mins = minutes % 60;
    
    let result = '';
    if (days > 0) {
      result += `${days} day${days > 1 ? 's' : ''} `;
    }
    if (hours > 0) {
      result += `${hours} hour${hours > 1 ? 's' : ''} `;
    }
    if (mins > 0 && days === 0) {
      result += `${mins} minute${mins > 1 ? 's' : ''}`;
    }
    return result.trim() || '0 hrs';
  };

  // Convert 12-hour time to 24-hour format
  const convertTo24Hour = (time12h) => {
    if (!time12h) return '00:00';
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    
    if (hours === '12') {
      hours = '00';
    }
    
    if (modifier === 'PM') {
      hours = parseInt(hours, 10) + 12;
    }
    
    return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
  };

  // Handle GET TRAVEL FARE
  const handleGetTravelFare = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setShowEstimation(false);
    setErrors({});

    try {
      // Calculate distance and duration
      const response = await axios.post(`${API_URL}/calculate-price`, {
        pickupLocation: formData.pickupLocation,
        dropoffLocation: formData.dropLocation
      });

      if (response.data) {
        const distance = response.data.distance || 0;
        const durationMinutes = response.data.duration || 0;
        const ratePerKm = getVehicleRate(formData.vehicleType);
        
        // For round trip, double the distance
        const totalDistance = formData.bookingType === 'round-trip' ? distance * 2 : distance;
        const totalDuration = formData.bookingType === 'round-trip' ? durationMinutes * 2 : durationMinutes;
        const totalFare = Math.round(totalDistance * ratePerKm);

        setTripEstimation({
          totalDistance: Math.round(totalDistance),
          totalDuration: formatDuration(totalDuration),
          ratePerKm: ratePerKm,
          selectedCarType: formData.vehicleType,
          totalFare: totalFare,
          driverAllowance: 'Included'
        });

        setShowEstimation(true);
      }
    } catch (error) {
      console.error('Error calculating fare:', error);
      setErrors({ general: 'Error calculating fare. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const timeOptions = [
    '12:00 AM', '12:30 AM', '1:00 AM', '1:30 AM', '2:00 AM', '2:30 AM',
    '3:00 AM', '3:30 AM', '4:00 AM', '4:30 AM', '5:00 AM', '5:30 AM',
    '6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM',
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM'
  ];

  const vehicleTypes = [
    'Select vehicle type',
    'ETIOS',
    'Sedan',
    'SUV',
    'INNOVA',
    'Hatchback',
    'Premium Sedan',
    'Premium SUV'
  ];

  // Set default date to today
  const today = new Date().toISOString().split('T')[0];
  
  useEffect(() => {
    if (!formData.pickupDate) {
      setFormData(prev => ({ ...prev, pickupDate: today }));
    }
    if (formData.bookingType === 'round-trip' && !formData.returnDate && formData.pickupDate) {
      setFormData(prev => ({ ...prev, returnDate: prev.pickupDate }));
    }
  }, [formData.bookingType, formData.pickupDate]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickupInputRef.current && !pickupInputRef.current.contains(event.target)) {
        setShowPickupSuggestions(false);
      }
      if (dropInputRef.current && !dropInputRef.current.contains(event.target)) {
        setShowDropSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="booking-form-card">
      {showSuccess && (
        <div className="booking-confirmation-popup">
          <div className="confirmation-content">
            <div className="confirmation-icon">✓</div>
            <h2 className="confirmation-title">Booking Confirmed!</h2>
            <p className="confirmation-message">
              Your booking has been confirmed successfully. We have notified the admin and you will be contacted shortly.
            </p>
            <p className="confirmation-details">
              Booking ID: #{Date.now().toString().slice(-6)}
            </p>
            <button 
              className="btn-close-confirmation"
              onClick={() => setShowSuccess(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
      {errors.general && (
        <div className="error-message">{errors.general}</div>
      )}
      <form onSubmit={handleGetTravelFare} className="booking-form">
        {/* Booking Type */}
        <div className="form-group booking-type-group">
          <label>Booking Type</label>
          <div className="radio-buttons">
            <label className="radio-label">
              <input
                type="radio"
                name="bookingType"
                value="one-way"
                checked={formData.bookingType === 'one-way'}
                onChange={(e) => setFormData({ ...formData, bookingType: e.target.value })}
              />
              <span>One Way</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="bookingType"
                value="round-trip"
                checked={formData.bookingType === 'round-trip'}
                onChange={(e) => setFormData({ ...formData, bookingType: e.target.value })}
              />
              <span>Round Trip</span>
            </label>
          </div>
        </div>

        {/* Name */}
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Full name"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        {/* Mobile */}
        <div className="form-group">
          <label>Mobile No</label>
          <input
            type="tel"
            required
            value={formData.mobile}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '').slice(0, 10);
              setFormData({ ...formData, mobile: value });
            }}
            placeholder="Mobile Number"
            className={errors.mobile ? 'error' : ''}
          />
          {errors.mobile && <span className="field-error">{errors.mobile}</span>}
        </div>

        {/* Pickup Location */}
        <div className="form-group" ref={pickupInputRef}>
          <label>Enter Pickup Location:</label>
          <input
            type="text"
            required
            value={formData.pickupLocation}
            onChange={(e) => handlePickupLocationChange(e.target.value)}
            onFocus={() => {
              if (formData.pickupLocation.length >= 2) {
                setShowPickupSuggestions(true);
              }
            }}
            placeholder="Pickup"
            className={errors.pickupLocation ? 'error' : ''}
          />
          {errors.pickupLocation && <span className="field-error">{errors.pickupLocation}</span>}
          {showPickupSuggestions && pickupSuggestions.length > 0 && (
            <div className="suggestions-dropdown">
              {pickupSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, pickupLocation: suggestion }));
                    setShowPickupSuggestions(false);
                    setPickupSuggestions([]);
                  }}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drop Location */}
        <div className="form-group" ref={dropInputRef}>
          <label>Enter Drop Location:</label>
          <input
            type="text"
            required
            value={formData.dropLocation}
            onChange={(e) => handleDropLocationChange(e.target.value)}
            onFocus={() => {
              if (formData.dropLocation.length >= 2) {
                setShowDropSuggestions(true);
              }
            }}
            placeholder="Drop"
            className={errors.dropLocation ? 'error' : ''}
          />
          {errors.dropLocation && <span className="field-error">{errors.dropLocation}</span>}
          {showDropSuggestions && dropSuggestions.length > 0 && (
            <div className="suggestions-dropdown">
              {dropSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, dropLocation: suggestion }));
                    setShowDropSuggestions(false);
                    setDropSuggestions([]);
                  }}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pickup Time and Date */}
        <div className="form-row">
          <div className="form-group">
            <label>Pick-Up Time</label>
            <select
              value={formData.pickupTime}
              onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
              className={errors.pickupTime ? 'error' : ''}
            >
              {timeOptions.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
            {errors.pickupTime && <span className="field-error">{errors.pickupTime}</span>}
          </div>
          <div className="form-group">
            <label>Pick-Up Date</label>
            <input
              type="date"
              required
              value={formData.pickupDate}
              onChange={(e) => {
                const newDate = e.target.value;
                setFormData({ 
                  ...formData, 
                  pickupDate: newDate,
                  returnDate: formData.bookingType === 'round-trip' && 
                    (!formData.returnDate || formData.returnDate < newDate) 
                    ? newDate 
                    : formData.returnDate
                });
              }}
              min={today}
              className={errors.pickupDate ? 'error' : ''}
            />
            {errors.pickupDate && <span className="field-error">{errors.pickupDate}</span>}
          </div>
          {formData.bookingType === 'round-trip' && (
            <div className="form-group">
              <label>Return Date</label>
              <input
                type="date"
                required
                value={formData.returnDate}
                onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                min={formData.pickupDate || today}
                className={errors.returnDate ? 'error' : ''}
              />
              {errors.returnDate && <span className="field-error">{errors.returnDate}</span>}
            </div>
          )}
        </div>

        {/* Vehicle Type */}
        <div className="form-group">
          <label>Select Car:</label>
          <select
            value={formData.vehicleType}
            onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
            required
            className={errors.vehicleType ? 'error' : ''}
          >
            {vehicleTypes.map((type, index) => (
              <option key={index} value={type === 'Select vehicle type' ? '' : type}>
                {type}
              </option>
            ))}
          </select>
          {errors.vehicleType && <span className="field-error">{errors.vehicleType}</span>}
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-get-fare" disabled={loading}>
          {loading ? 'Processing...' : 'GET TRAVEL FARE'}
        </button>
      </form>

      {/* Trip Estimation */}
      {showEstimation && tripEstimation && (
        <div className="trip-estimation">
          <h3 className="estimation-title">Trip Estimation</h3>
          <div className="estimation-price">Rs.{tripEstimation.totalFare}</div>
          <div className="estimation-details">
            <div className="estimation-row">
              <span className="estimation-label">Total Distance:</span>
              <span className="estimation-value">{tripEstimation.totalDistance} KM</span>
            </div>
            <div className="estimation-row">
              <span className="estimation-label">Total Duration:</span>
              <span className="estimation-value">{tripEstimation.totalDuration}</span>
            </div>
            <div className="estimation-row">
              <span className="estimation-label">Rate Per Km:</span>
              <span className="estimation-value">Rs. {tripEstimation.ratePerKm}</span>
            </div>
            <div className="estimation-row">
              <span className="estimation-label">Selected Car Type:</span>
              <span className="estimation-value">{tripEstimation.selectedCarType}</span>
            </div>
            <div className="estimation-row">
              <span className="estimation-label">Driver Allowance:</span>
              <span className="estimation-value">{tripEstimation.driverAllowance}</span>
            </div>
          </div>
          <div className="estimation-note">
            Note <span className="note-highlight">Toll Gate and State Permit</span> are extra
          </div>
          <button 
            className="btn-confirm-booking"
            onClick={async (e) => {
              e.preventDefault();
              setLoading(true);
              
              try {
                // Convert pickup time to 24-hour format
                const time24 = convertTo24Hour(formData.pickupTime);
                const bookingTime = formData.pickupDate && time24
                  ? `${formData.pickupDate}T${time24}` 
                  : new Date().toISOString();

                const response = await axios.post(`${API_URL}/bookings`, {
                  customerName: formData.name,
                  phone: formData.mobile,
                  email: '',
                  pickupLocation: formData.pickupLocation,
                  dropoffLocation: formData.dropLocation,
                  bookingTime,
                  bookingType: formData.bookingType,
                  returnDate: formData.bookingType === 'round-trip' ? formData.returnDate : null,
                  vehicleType: formData.vehicleType,
                  distance: tripEstimation.totalDistance,
                  price: tripEstimation.totalFare,
                  passengers: 1
                });

                // Show confirmation popup
                setShowSuccess(true);
                setShowEstimation(false);
                setTripEstimation(null);
                
                // Reset form after 3 seconds
                setTimeout(() => {
                  setShowSuccess(false);
                  setFormData({
                    bookingType: 'one-way',
                    name: '',
                    mobile: '',
                    pickupLocation: defaultPickup,
                    dropLocation: defaultDrop,
                    pickupTime: '12:00 AM',
                    pickupDate: today,
                    returnDate: '',
                    vehicleType: ''
                  });
                }, 5000);
              } catch (error) {
                console.error('Booking error:', error);
                setErrors({ general: error.response?.data?.error || 'Error creating booking. Please try again.' });
              } finally {
                setLoading(false);
              }
            }}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'CONFIRM BOOKING'}
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
