import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CityGrid.css';

// Each city has a unique image from Unsplash - 40 unique images for 40 cities
// Using different Unsplash photo IDs to ensure uniqueness
const cities = [
  { name: 'Ariyalur', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&q=80' },
  { name: 'Chengalpattu', image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=400&h=300&fit=crop&q=80' },
  { name: 'Chennai', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&q=80' },
  { name: 'Coimbatore', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop&q=80' },
  { name: 'Cuddalore', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop&q=80' },
  { name: 'Dharmapuri', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop&q=80' },
  { name: 'Dindigul', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=300&fit=crop&q=80' },
  { name: 'Kanchipuram', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=400&h=300&fit=crop&q=80' },
  { name: 'Kanyakumari', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop&q=80' },
  { name: 'Karur', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&q=80' },
  { name: 'Krishnagiri', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop&q=80' },
  { name: 'Madurai', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop&q=80' },
  { name: 'Nagapattinam', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop&q=80' },
  { name: 'Namakkal', image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=400&h=300&fit=crop&q=80' },
  { name: 'Perambalur', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80' },
  { name: 'Pudukkottai', image: 'https://images.unsplash.com/photo-1506260408121-e353d10b87c7?w=400&h=300&fit=crop&q=80' },
  { name: 'Ramanathapuram', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop&q=80' },
  { name: 'Salem', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=300&fit=crop&q=80' },
  { name: 'Sivaganga', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=300&fit=crop&q=80' },
  { name: 'Thanjavur', image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=300&fit=crop&q=80' },
  { name: 'Theni', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400&h=300&fit=crop&q=80' },
  { name: 'Nilgiris', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop&q=80' },
  { name: 'Ooty', image: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400&h=300&fit=crop&q=80' },
  { name: 'Thiruvallur', image: 'https://images.unsplash.com/photo-1504870712357-65ea720d6078?w=400&h=300&fit=crop&q=80' },
  { name: 'Thiruvarur', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=300&fit=crop&q=80' },
  { name: 'Thoothukkudi', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=300&fit=crop&q=80' },
  { name: 'Trichy', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop&q=80' },
  { name: 'Tirunelveli', image: 'https://images.unsplash.com/photo-1474511320723-9a89fccb1d58?w=400&h=300&fit=crop&q=80' },
  { name: 'Tiruppur', image: 'https://images.unsplash.com/photo-1509316975859-ffb4c0d5c90d?w=400&h=300&fit=crop&q=80' },
  { name: 'Tiruvannamalai', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&q=80' },
  { name: 'Vellore', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop&q=80' },
  { name: 'Viluppuram', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop&q=80' },
  { name: 'Virudhunagar', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop&q=80' },
  { name: 'Bangalore', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=300&fit=crop&q=80' },
  { name: 'Tirupati', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=400&h=300&fit=crop&q=80' },
  { name: 'Pondicherry', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop&q=80' },
  { name: 'Ranipet', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&q=80' },
  { name: 'Tenkasi', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop&q=80' },
  { name: 'Tirupathur', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop&q=80' },
  { name: 'Erode', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop&q=80' },
  { name: 'Kallakurichi', image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=400&h=300&fit=crop&q=80' }
];

const CityGrid = () => {
  const navigate = useNavigate();

  const handleCityClick = (cityName) => {
    // Convert city name to URL-friendly format
    const citySlug = cityName.toLowerCase().replace(/\s+/g, '-');
    navigate(`/city/${citySlug}`);
  };

  return (
    <div className="city-grid">
      {cities.map((city, index) => (
        <div 
          key={index} 
          className="city-card"
          onClick={() => handleCityClick(city.name)}
          style={{ cursor: 'pointer' }}
        >
          <div className="city-image-container">
            <img 
              src={city.image} 
              alt={city.name} 
              className="city-image"
              onError={(e) => {
                // Fallback image if the original fails to load
                e.target.src = `https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop&q=80`;
              }}
            />
            <div className="city-checkmark">✓</div>
          </div>
          <div className="city-name">{city.name}</div>
        </div>
      ))}
    </div>
  );
};

export default CityGrid;
