import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapView.css';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const MapView = ({ pickupLocation, dropoffLocation, pickupCoords, dropoffCoords }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const routeLayerRef = useRef(null);

  useEffect(() => {
    if (!pickupLocation || !dropoffLocation) {
      return;
    }

    // Initialize map
    if (!mapInstanceRef.current && mapRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([28.6139, 77.2090], 6); // Default to India center

      // Add OpenStreetMap tile layer (completely free, no API key needed)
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
    }

    // Function to geocode address and add marker
    const addMarker = async (address, isPickup) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
          {
            headers: {
              'User-Agent': 'TaxiBookingApp/1.0'
            }
          }
        );

        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);

            const icon = L.icon({
              iconUrl: isPickup 
                ? 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png'
                : 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
              shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
              iconSize: [25, 41],
              iconAnchor: [12, 41],
              popupAnchor: [1, -34],
              shadowSize: [41, 41]
            });

            const marker = L.marker([lat, lon], { icon })
              .addTo(mapInstanceRef.current)
              .bindPopup(isPickup ? `Pickup: ${address}` : `Dropoff: ${address}`);

            markersRef.current.push(marker);
            return { lat, lon };
          }
        }
      } catch (error) {
        console.error('Error geocoding address:', error);
      }
      return null;
    };

    // Function to draw route using OSRM
    const drawRoute = async (originCoords, destCoords) => {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${originCoords.lng},${originCoords.lat};${destCoords.lng},${destCoords.lat}?overview=full&geometries=geojson`
        );

        if (response.ok) {
          const data = await response.json();
          if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
            const route = data.routes[0];
            const coordinates = route.geometry.coordinates.map(coord => [coord[1], coord[0]]); // Convert [lng, lat] to [lat, lng]

            routeLayerRef.current = L.polyline(coordinates, {
              color: '#667eea',
              weight: 5,
              opacity: 0.7
            }).addTo(mapInstanceRef.current);

            // Fit map to show entire route
            const bounds = L.latLngBounds(coordinates);
            mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
          }
        }
      } catch (error) {
        console.error('Error drawing route:', error);
      }
    };

    // Add markers and draw route
    const setupMap = async () => {
      const pickupCoords = await addMarker(pickupLocation, true);
      // Add delay to respect Nominatim rate limit
      await new Promise(resolve => setTimeout(resolve, 1000));
      const dropoffCoords = await addMarker(dropoffLocation, false);

      if (pickupCoords && dropoffCoords) {
        await drawRoute(pickupCoords, dropoffCoords);
      } else if (pickupCoords || dropoffCoords) {
        // If only one marker, center on it
        const coords = pickupCoords || dropoffCoords;
        mapInstanceRef.current.setView([coords.lat, coords.lon], 10);
      }
    };

    setupMap();
  }, [pickupLocation, dropoffLocation]);

  return (
    <div className="map-container">
      <div ref={mapRef} className="map" />
      <div className="map-attribution">
        <small>Powered by OpenStreetMap & OSRM</small>
      </div>
    </div>
  );
};

export default MapView;
