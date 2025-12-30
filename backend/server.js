import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import Booking from './models/Booking.js';
import Driver from './models/Driver.js';
import ContactMessage from './models/ContactMessage.js';
import { 
  sendBookingConfirmation, 
  notifyAdminBooking,
  notifyContactMessage,
  sendContactAutoReply 
} from './services/emailService.js';
import { notifyAdmin } from './services/notificationService.js';
import { 
  getDistanceAndDuration, 
  getCoordinates, 
  calculatePrice, 
  formatDuration 
} from './services/mapsService.js';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Popular routes with predefined data
const popularRoutesData = [
  { from: 'Delhi', to: 'Agra', price: 2500, distance: 210, duration: '3.5 hrs' },
  { from: 'Mumbai', to: 'Pune', price: 3000, distance: 150, duration: '2.5 hrs' },
  { from: 'Bangalore', to: 'Mysore', price: 2800, distance: 145, duration: '3 hrs' },
  { from: 'Delhi', to: 'Jaipur', price: 3200, distance: 280, duration: '5 hrs' },
  { from: 'Chennai', to: 'Pondicherry', price: 2200, distance: 160, duration: '3 hrs' },
  { from: 'Hyderabad', to: 'Vijayawada', price: 2400, distance: 270, duration: '4.5 hrs' },
  { from: 'Kolkata', to: 'Digha', price: 3500, distance: 180, duration: '4 hrs' },
  { from: 'Ahmedabad', to: 'Vadodara', price: 2000, distance: 110, duration: '2 hrs' }
];

// Initialize default drivers if database is empty
const initializeDrivers = async () => {
  try {
    const driverCount = await Driver.countDocuments();
    if (driverCount === 0) {
      const defaultDrivers = [
        { name: 'John Doe', phone: '+919876543210', vehicle: 'Toyota Camry', vehicleNumber: 'DL01AB1234', license: 'DL1234567890', available: true },
        { name: 'Jane Smith', phone: '+919876543211', vehicle: 'Honda Accord', vehicleNumber: 'MH01CD5678', license: 'MH1234567890', available: true },
        { name: 'Mike Johnson', phone: '+919876543212', vehicle: 'Nissan Altima', vehicleNumber: 'KA01EF9012', license: 'KA1234567890', available: true }
      ];
      await Driver.insertMany(defaultDrivers);
      console.log('Default drivers initialized');
    }
  } catch (error) {
    console.error('Error initializing drivers:', error.message);
  }
};

// Connect to MongoDB and initialize drivers
const startServer = async () => {
  try {
    await connectDB();
    await initializeDrivers();
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();

// Routes

// Get all bookings
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().populate('driverId', 'name vehicle vehicleNumber phone').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Calculate price for a route
app.post('/api/calculate-price', async (req, res) => {
  try {
    const { pickupLocation, dropoffLocation } = req.body;
    
    if (!pickupLocation || !dropoffLocation) {
      return res.status(400).json({ error: 'Pickup and dropoff locations are required' });
    }

    // Get distance and duration from OSRM (free routing service)
    const routeData = await getDistanceAndDuration(pickupLocation, dropoffLocation);
    const price = calculatePrice(routeData.distance);
    const duration = formatDuration(routeData.duration);

    res.json({
      distance: routeData.distance,
      price,
      duration: routeData.duration, // Return duration in minutes for calculation
      durationText: routeData.durationText || duration,
      distanceText: routeData.distanceText || `${routeData.distance} km`,
      pickupLocation,
      dropoffLocation
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get popular routes
app.get('/api/popular-routes', async (req, res) => {
  try {
    // You can also fetch from database if you want dynamic routes
    res.json(popularRoutesData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new booking
app.post('/api/bookings', async (req, res) => {
  try {
    const { 
      customerName, 
      phone, 
      email,
      pickupLocation, 
      dropoffLocation, 
      bookingTime,
      passengers,
      vehicleType,
      bookingType,
      returnDate,
      distance,
      price: providedPrice
    } = req.body;
    
    if (!customerName || !phone || !pickupLocation || !dropoffLocation) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Find available driver (optional - can be assigned later)
    const availableDriver = await Driver.findOne({ available: true });

    // Get distance and duration if not provided
    let routeData, finalPrice, finalDistance, duration;
    
    if (distance && providedPrice) {
      // Use provided values from trip estimation
      finalDistance = distance;
      finalPrice = providedPrice;
      duration = 'Calculated';
    } else {
      // Calculate from locations
      routeData = await getDistanceAndDuration(pickupLocation, dropoffLocation);
      finalDistance = routeData.distance;
      finalPrice = calculatePrice(routeData.distance);
      duration = formatDuration(routeData.duration);
    }

    // Get coordinates for locations
    const pickupCoords = await getCoordinates(pickupLocation);
    const dropoffCoords = await getCoordinates(dropoffLocation);

    // Create booking
    const booking = new Booking({
      customerName,
      phone,
      email: email || '',
      pickupLocation,
      dropoffLocation,
      pickupCoordinates: pickupCoords,
      dropoffCoordinates: dropoffCoords,
      bookingTime: bookingTime ? new Date(bookingTime) : new Date(),
      returnDate: returnDate ? new Date(returnDate) : null,
      passengers: passengers || 1,
      vehicleType: vehicleType || 'Sedan',
      bookingType: bookingType || 'one-way',
      status: 'confirmed',
      driverId: availableDriver?._id || null,
      driverName: availableDriver?.name || 'To be assigned',
      vehicle: availableDriver?.vehicle || vehicleType || 'Sedan',
      distance: finalDistance,
      duration,
      price: finalPrice
    });

    await booking.save();

    // Mark driver as unavailable if assigned
    if (availableDriver) {
      availableDriver.available = false;
      await availableDriver.save();
    }

    // Populate driver info for response
    if (booking.driverId) {
      await booking.populate('driverId', 'name vehicle vehicleNumber phone');
    }

    // Send notifications (async, don't wait)
    const bookingData = booking.toObject();
    bookingData.totalFare = finalPrice;
    
    // Email notifications
    sendBookingConfirmation(bookingData).catch(console.error);
    notifyAdminBooking(bookingData).catch(console.error);
    
    // SMS and WhatsApp notifications to admin
    notifyAdmin(bookingData).catch(console.error);

    res.status(201).json({
      ...booking.toObject(),
      message: 'Booking confirmed successfully!'
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get booking by ID
app.get('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('driverId', 'name vehicle vehicleNumber phone');
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update booking status
app.patch('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (req.body.status) {
      booking.status = req.body.status;
      
      // If completed or cancelled, make driver available again
      if (req.body.status === 'completed' || req.body.status === 'cancelled') {
        const driver = await Driver.findById(booking.driverId);
        if (driver) {
          driver.available = true;
          await driver.save();
        }
      }
    }

    await booking.save();
    await booking.populate('driverId', 'name vehicle vehicleNumber phone');
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete booking
app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Make driver available again
    const driver = await Driver.findById(booking.driverId);
    if (driver) {
      driver.available = true;
      await driver.save();
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all drivers
app.get('/api/drivers', async (req, res) => {
  try {
    const drivers = await Driver.find().sort({ available: -1, name: 1 });
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const contactMessage = new ContactMessage({
      name,
      email,
      phone,
      message
    });

    await contactMessage.save();

    // Send email notifications (async, don't wait)
    notifyContactMessage(contactMessage.toObject()).catch(console.error);
    sendContactAutoReply(contactMessage.toObject()).catch(console.error);

    res.status(201).json({ 
      message: 'Thank you for contacting us. We will get back to you soon!',
      id: contactMessage._id 
    });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all contact messages (admin endpoint)
app.get('/api/contact', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    // Check database connection
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    res.json({ 
      status: 'OK', 
      message: 'Taxi API is running',
      database: dbStatus,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Taxi Booking API is running',
    version: '2.0.0',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    endpoints: {
      bookings: '/api/bookings',
      drivers: '/api/drivers',
      popularRoutes: '/api/popular-routes',
      calculatePrice: '/api/calculate-price',
      contact: '/api/contact',
      health: '/api/health'
    }
  });
});
