// Free map services using OpenStreetMap and OSRM
// No API keys required!

// OSRM (Open Source Routing Machine) - Free routing service
const OSRM_BASE_URL = 'https://router.project-osrm.org';

// Nominatim (OpenStreetMap Geocoding) - Free geocoding service
const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';

// Get distance and duration between two locations using OSRM (completely free)
export const getDistanceAndDuration = async (origin, destination) => {
  try {
    // First, get coordinates for both locations
    const originCoords = await getCoordinates(origin);
    const destCoords = await getCoordinates(destination);

    if (!originCoords || !destCoords) {
      console.log('Could not geocode locations, using fallback');
      return getFallbackDistance(origin, destination);
    }

    // Use OSRM to get route and distance
    const response = await fetch(
      `${OSRM_BASE_URL}/route/v1/driving/${originCoords.lng},${originCoords.lat};${destCoords.lng},${destCoords.lat}?overview=false&alternatives=false&steps=false`
    );

    if (!response.ok) {
      throw new Error('OSRM API error');
    }

    const data = await response.json();

    if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const distance = route.distance / 1000; // Convert meters to km
      const duration = route.duration / 60; // Convert seconds to minutes

      return {
        distance: Math.round(distance * 10) / 10, // Round to 1 decimal
        duration: Math.round(duration),
        durationText: formatDurationText(duration),
        distanceText: `${Math.round(distance)} km`,
        coordinates: {
          origin: originCoords,
          destination: destCoords
        }
      };
    } else {
      console.log('OSRM route not found, using fallback');
      return getFallbackDistance(origin, destination);
    }
  } catch (error) {
    console.error('Error calling OSRM API:', error.message);
    return getFallbackDistance(origin, destination);
  }
};

// Get coordinates for a location using Nominatim (free, no API key)
export const getCoordinates = async (address) => {
  try {
    // Add delay to respect Nominatim's rate limit (1 request per second)
    await new Promise(resolve => setTimeout(resolve, 1000));

    const response = await fetch(
      `${NOMINATIM_BASE_URL}/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
      {
        headers: {
          'User-Agent': 'TaxiBookingApp/1.0' // Required by Nominatim
        }
      }
    );

    if (!response.ok) {
      throw new Error('Nominatim API error');
    }

    const data = await response.json();

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon)
      };
    }
    return null;
  } catch (error) {
    console.error('Error getting coordinates:', error.message);
    return null;
  }
};

// Fallback distance calculation (simplified)
const getFallbackDistance = (origin, destination) => {
  // Simple city distance matrix
  const cityDistances = {
    'Delhi-Agra': 210,
    'Agra-Delhi': 210,
    'Mumbai-Pune': 150,
    'Pune-Mumbai': 150,
    'Bangalore-Mysore': 145,
    'Mysore-Bangalore': 145,
    'Delhi-Jaipur': 280,
    'Jaipur-Delhi': 280,
    'Chennai-Pondicherry': 160,
    'Pondicherry-Chennai': 160,
    'Hyderabad-Vijayawada': 270,
    'Vijayawada-Hyderabad': 270,
    'Kolkata-Digha': 180,
    'Digha-Kolkata': 180,
    'Ahmedabad-Vadodara': 110,
    'Vadodara-Ahmedabad': 110
  };

  const key = `${origin}-${destination}`;
  const distance = cityDistances[key] || Math.floor(Math.random() * 300) + 100;
  const duration = Math.round((distance / 60) * 60); // minutes

  return {
    distance,
    duration,
    durationText: formatDurationText(duration),
    distanceText: `${distance} km`
  };
};

// Format duration text
const formatDurationText = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours === 0) {
    return `${mins} mins`;
  } else if (mins === 0) {
    return `${hours} hrs`;
  } else {
    return `${hours}.${Math.floor(mins / 10)} hrs`;
  }
};

// Calculate price based on distance
export const calculatePrice = (distance) => {
  const basePrice = 1500;
  const perKmRate = 8;
  const price = basePrice + (distance * perKmRate);
  return Math.round(price);
};

// Format duration
export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) {
    return `${mins} mins`;
  } else if (mins === 0) {
    return `${hours} hrs`;
  } else {
    return `${hours}.${Math.floor(mins / 10)} hrs`;
  }
};
