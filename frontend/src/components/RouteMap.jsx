import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './RouteMap.css';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const RouteMap = ({ fromCity, toCity, onRouteCalculated }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const routeLayerRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!fromCity || !toCity) return;

    // Initialize map
    if (!mapInstanceRef.current && mapRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([12.9716, 77.5946], 7); // Default to South India center

      // Add OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(mapInstanceRef.current);
    }

    // Clear previous markers and route
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];
    if (routeLayerRef.current) {
      mapInstanceRef.current.removeLayer(routeLayerRef.current);
      routeLayerRef.current = null;
    }

    // Function to geocode city name
    const geocodeCity = async (cityName) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName + ', India')}&limit=1`,
          {
            headers: {
              'User-Agent': 'TaxiBookingApp/1.0'
            }
          }
        );

        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            return {
              lat: parseFloat(data[0].lat),
              lon: parseFloat(data[0].lon),
              displayName: data[0].display_name
            };
          }
        }
      } catch (error) {
        console.error('Error geocoding city:', error);
      }
      return null;
    };

    // Function to draw route using OSRM and calculate distance/duration
    const drawRoute = async (originCoords, destCoords) => {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${originCoords.lon},${originCoords.lat};${destCoords.lon},${destCoords.lat}?overview=full&geometries=geojson`
        );

        if (response.ok) {
          const data = await response.json();
          if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
            const route = data.routes[0];
            const coordinates = route.geometry.coordinates.map(coord => [coord[1], coord[0]]); // Convert [lng, lat] to [lat, lng]

            // Calculate distance (in km) and duration (in minutes)
            const distanceKm = (route.distance / 1000).toFixed(1); // Convert meters to km
            const durationMinutes = Math.round(route.duration / 60); // Convert seconds to minutes
            
            // Format duration
            const hours = Math.floor(durationMinutes / 60);
            const minutes = durationMinutes % 60;
            let durationText = '';
            if (hours === 0) {
              durationText = `${minutes} minutes`;
            } else if (minutes === 0) {
              durationText = `${hours} hours`;
            } else {
              durationText = `${hours} hours ${minutes} minutes`;
            }

            // Notify parent component about route calculation
            if (onRouteCalculated) {
              onRouteCalculated({
                distance: parseFloat(distanceKm),
                distanceKm: Math.round(parseFloat(distanceKm)),
                duration: durationText,
                durationMinutes: durationMinutes
              });
            }

            routeLayerRef.current = L.polyline(coordinates, {
              color: '#2196F3',
              weight: 6,
              opacity: 0.8
            }).addTo(mapInstanceRef.current);

            // Fit map to show entire route
            const bounds = L.latLngBounds(coordinates);
            mapInstanceRef.current.fitBounds(bounds, { padding: [100, 100] });
          }
        }
      } catch (error) {
        console.error('Error drawing route:', error);
      }
    };

    // Setup map with markers and route
    const setupMap = async () => {
      setLoading(true);
      
      // Add delay to respect Nominatim rate limit
      const fromCoords = await geocodeCity(fromCity);
      await new Promise(resolve => setTimeout(resolve, 1000));
      const toCoords = await geocodeCity(toCity);

      if (fromCoords && toCoords) {
        // Add pickup marker (green)
        const pickupIcon = L.icon({
          iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41]
        });

        const pickupMarker = L.marker([fromCoords.lat, fromCoords.lon], { icon: pickupIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup(`<strong>Pickup: ${fromCity}</strong><br>${fromCoords.displayName}`)
          .openPopup();

        markersRef.current.push(pickupMarker);

        // Add dropoff marker (red)
        const dropoffIcon = L.icon({
          iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41]
        });

        const dropoffMarker = L.marker([toCoords.lat, toCoords.lon], { icon: dropoffIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup(`<strong>Dropoff: ${toCity}</strong><br>${toCoords.displayName}`)
          .openPopup();

        markersRef.current.push(dropoffMarker);

        // Draw route
        await drawRoute(fromCoords, toCoords);
      }

      setLoading(false);
    };

    setupMap();
  }, [fromCity, toCity]);

  return (
    <div className="route-map-wrapper">
      <div ref={mapRef} className="route-map" />
      {loading && (
        <div className="map-loading-overlay">
          <div className="map-loading-spinner">Loading map...</div>
        </div>
      )}
      <div className="map-attribution">
        <small>Powered by OpenStreetMap & OSRM</small>
      </div>
    </div>
  );
};

export default RouteMap;

