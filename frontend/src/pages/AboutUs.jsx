import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/home">Home</Link>
          <span className="breadcrumb-separator"> / </span>
          <span>About Us</span>
        </div>

        {/* Main Heading */}
        <div className="page-header">
          <h1>About Us</h1>
        </div>

        {/* Content Section */}
        <div className="about-content">
          <h2 className="sub-heading">Reliable One-Way Cabs</h2>
          
          <p className="about-paragraph">
            Welcome to <strong>DropTaxiBro</strong>, your premier one-way taxi service provider in South India. 
            We are committed to providing safe, reliable, and affordable transportation solutions for all your 
            travel needs. Whether you're traveling for business or leisure, our team of experienced professionals 
            is dedicated to ensuring a hassle-free travel experience.
          </p>

          <h2 className="sub-heading">Convenient One-Way Cab Service</h2>

          <p className="about-paragraph">
            At DropTaxiBro, we understand the importance of punctuality and safety. We strive to provide timely 
            and secure transportation services to all our customers. Our well-maintained fleet of vehicles is 
            equipped with modern amenities to ensure maximum comfort during your journey.
          </p>

          <p className="about-paragraph">
            We believe in customer satisfaction and offer convenient booking options with transparent pricing. 
            No hidden charges, no surprises - just honest, upfront pricing for all our services.
          </p>

          <p className="about-paragraph">
            From Chennai to Coimbatore, Bangalore to Hyderabad, and many more destinations across South India, 
            we cover a wide range of travel routes. Book your next one-way taxi service with us and experience 
            the convenience and reliability that DropTaxiBro is known for.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
