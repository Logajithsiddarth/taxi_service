import React from 'react';
import { Link } from 'react-router-dom';
import './Privacy.css';

const Privacy = () => {
  return (
    <div className="privacy-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/home">Home</Link>
          <span className="breadcrumb-separator"> / </span>
          <span>Privacy</span>
        </div>

        {/* Main Title */}
        <div className="main-title">
          <h1>Book a Drop Taxi from privacy to Explore the Best of South India with Super Cabs</h1>
        </div>

        {/* Introductory Paragraph */}
        <div className="intro-paragraph">
          <p>
            Are you planning an outstation trip from privacy to any destination in South India? 
            <strong> DropTaxiBro</strong>' drop taxi services offer a hassle-free and convenient way to travel, 
            especially for one-way trips. With our reliable and safe taxi services, you can enjoy a comfortable 
            ride to your destination at affordable prices.
          </p>
        </div>

        {/* Section 1 */}
        <section className="content-section">
          <h2 className="section-heading">The Convenience of Booking a Drop Taxi for Outstation Travel</h2>
          <p className="section-paragraph">
            Drop taxi services are a popular option for one-way outstation travel, as they offer flexibility, 
            affordability, and convenience. With <strong>DropTaxiBro</strong>' one-way taxi services, you can choose 
            the pickup and drop-off locations according to your preferences and schedule, and only pay for the 
            distance traveled, making it a cost-effective option for travelers.
          </p>
        </section>

        {/* Section 2 */}
        <section className="content-section">
          <h2 className="section-heading">Benefits of Choosing One-Way Taxi Services</h2>
          <p className="section-paragraph">
            Booking a one-way taxi service offers several advantages, including saving money, avoiding the hassle 
            of booking round trip tickets, and the freedom to choose your own travel time and route.
          </p>
        </section>

        {/* Section 3 */}
        <section className="content-section">
          <h2 className="section-heading">How to Book an Outstation Drop Taxi with DropTaxiBro</h2>
          <p className="section-paragraph">
            Booking an outstation drop taxi with <strong>DropTaxiBro</strong> is easy and hassle-free. Simply visit 
            our website or download our mobile app, select the pickup and drop-off locations, choose the vehicle type, 
            and make the payment. Our customer support team is available 24/7 to assist you with any queries or concerns.
          </p>
        </section>

        {/* Concluding Paragraph */}
        <div className="conclusion-paragraph">
          <p>
            In conclusion, booking a drop taxi with <strong>DropTaxiBro</strong> offers a hassle-free and convenient 
            way to travel to any destination in South India. With our reliable and safe outstation taxi services, you 
            can enjoy a comfortable and stress-free journey, with no worries about driving or parking.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
