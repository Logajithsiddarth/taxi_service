# 🚕 National One Way Taxi - Full Stack Website

A professional, full-featured taxi booking website similar to [nationalonewaytaxi.com](https://www.nationalonewaytaxi.com/), built with modern web technologies.

## ✨ Features

### Frontend
- **Professional Homepage** with hero section and prominent booking form
- **Free Map Integration** - Interactive map using OpenStreetMap & Leaflet (no API key needed!)
- **Real-time Price Calculator** - Get instant price estimates using free OSRM routing service
- **Popular Routes Section** - Browse and book from pre-configured popular routes
- **About Section** - Company information and features
- **Contact Form** - Get in touch with support team
- **Responsive Navigation** - Smooth scrolling navigation with mobile menu
- **Modern UI/UX** - Beautiful gradient designs, animations, and hover effects
- **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices

### Backend
- **MongoDB Database** - Persistent data storage for bookings, drivers, and messages
- **RESTful API** - Complete booking management system
- **Google Maps API Integration** - Accurate distance and duration calculation
- **Email Notifications** - Automatic email confirmations for bookings and contact messages
- **Price Calculation** - Automatic fare calculation based on real distance
- **Route Management** - Popular routes with pricing information
- **Driver Assignment** - Automatic driver assignment based on availability
- **Contact Form Handling** - Process and store customer inquiries with email notifications
- **Booking Status Tracking** - Track bookings from confirmed to completed

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **OSRM** - Free routing service (no API key needed)
- **Nominatim** - Free geocoding service (no API key needed)
- **Nodemailer** - Email notification service
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Leaflet.js** - Free interactive maps (no API key needed)
- **OpenStreetMap** - Free map tiles (no API key needed)
- **Axios** - HTTP client
- **Modern CSS** - Custom styling with gradients and animations

## 📁 Project Structure

```
Taxi-Project/
├── backend/
│   ├── server.js          # Express server with all API routes
│   ├── package.json       # Backend dependencies
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation component
│   │   │   ├── Hero.jsx        # Hero section with booking form
│   │   │   ├── PopularRoutes.jsx # Popular routes display
│   │   │   ├── About.jsx       # About section
│   │   │   ├── Contact.jsx     # Contact form
│   │   │   └── Footer.jsx       # Footer component
│   │   ├── App.jsx         # Main app component
│   │   ├── App.css         # App styles
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── index.html          # HTML template
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
└── README.md
```

## 🚀 Setup Instructions

> **🪟 Windows users: See [WINDOWS_SETUP.md](./WINDOWS_SETUP.md) for simple Windows-specific guide**
> 
> **📖 For detailed setup instructions, see [SETUP.md](./SETUP.md)**

### Prerequisites
- Node.js 18+ installed
- MongoDB installed (or MongoDB Atlas account)
- Google Maps API Key
- Gmail account (for email notifications)

### Quick Start

1. **Install dependencies:**
```bash
# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

2. **Configure environment variables:**
   - Copy `backend/env.example` to `backend/.env` and fill in your values
   - Copy `frontend/env.example` to `frontend/.env` and fill in your values
   - Update `frontend/index.html` with your Google Maps API key

3. **Start MongoDB** (if using local):
```bash
sudo systemctl start mongod
```

4. **Start the servers:**
```bash
# Backend (terminal 1)
cd backend && npm start

# Frontend (terminal 2)
cd frontend && npm run dev
```

5. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

> **⚠️ Important:** Make sure to configure MongoDB, Google Maps API, and email settings before using the application. See [SETUP.md](./SETUP.md) for detailed instructions.

## 📡 API Endpoints

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get a specific booking
- `PATCH /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Delete a booking

### Pricing & Routes
- `POST /api/calculate-price` - Calculate price for a route
  ```json
  {
    "pickupLocation": "Delhi",
    "dropoffLocation": "Agra"
  }
  ```
- `GET /api/popular-routes` - Get list of popular routes

### Drivers
- `GET /api/drivers` - Get all drivers

### Contact
- `POST /api/contact` - Submit contact form
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "message": "Your message here"
  }
  ```
- `GET /api/contact` - Get all contact messages (admin)

### Health
- `GET /api/health` - Health check endpoint

## 🎯 Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** and navigate to `http://localhost:3000`
3. **Book a taxi**:
   - Fill in the booking form on the homepage
   - Select pickup and dropoff locations
   - View real-time price estimate
   - Submit the booking
4. **Browse popular routes** and click "Book This Route" to auto-fill the form
5. **Contact support** using the contact form at the bottom

## 🎨 Key Features Explained

### Price Calculation
The system automatically calculates prices based on:
- Base fare: ₹1,500
- Per kilometer rate: ₹8/km
- Total = Base + (Distance × Rate)

### Driver Assignment
- Automatically assigns available drivers to new bookings
- Drivers become unavailable when assigned
- Drivers become available again when ride is completed or cancelled

### Popular Routes
Pre-configured routes with:
- Distance information
- Estimated duration
- Starting prices
- One-click booking

## 🔧 Configuration

### Backend Port
Default port is `5000`. To change it, create a `.env` file in the backend directory:
```
PORT=5000
```

### Frontend Port
Default port is `3000`. To change it, modify `vite.config.js`:
```javascript
server: {
  port: 3000,
  // ...
}
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (< 768px)

## 🚀 Production Deployment

### Backend
1. Set environment variables
2. Use a process manager like PM2
3. Set up a reverse proxy (nginx)
4. Connect to a production database

### Frontend
1. Build the production bundle:
```bash
npm run build
```
2. Serve the `dist` folder using a web server
3. Configure API proxy for production

## ✅ Implemented Features

- ✅ **MongoDB Database** - Full database integration with Mongoose
- ✅ **Google Maps API** - Real-time distance calculation and route visualization
- ✅ **Email Notifications** - Automatic booking confirmations and contact notifications
- ✅ **Professional Deployment** - Docker, PM2, and Nginx configurations included

## 🔮 Future Enhancements

- [ ] User authentication and accounts
- [ ] Real-time GPS tracking
- [ ] Payment gateway integration
- [ ] SMS notifications
- [ ] Admin dashboard
- [ ] Multi-language support
- [ ] Rating and review system
- [ ] Mobile app

## 📝 License

ISC

## 👨‍💻 Development

This project was built to replicate the functionality and design of professional taxi booking websites like nationalonewaytaxi.com, with modern web development best practices and a focus on user experience.

## 📚 Additional Documentation

- **[SETUP.md](./SETUP.md)** - Detailed setup instructions with troubleshooting
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete production deployment guide

## 🔐 Environment Variables Required

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string
- `SMTP_USER` - Email address for sending notifications
- `SMTP_PASS` - Email app password
- `ADMIN_EMAIL` - Email to receive notifications

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

**🎉 No map API keys needed!** Using completely free OpenStreetMap services. See [FREE_MAPS_GUIDE.md](./FREE_MAPS_GUIDE.md) for details.

---

**🚀 Ready for Production:** This application is production-ready with database, email notifications, and Google Maps integration. See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions.
