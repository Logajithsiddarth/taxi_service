import React from 'react';
import './About.css';

const About = () => {
  const features = [
    {
      icon: '🚗',
      title: 'Verified Drivers',
      description: 'All our drivers are verified, licensed, and experienced professionals'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Competitive pricing with no hidden charges. Transparent fare calculation'
    },
    {
      icon: '⏰',
      title: '24/7 Service',
      description: 'Available round the clock for your convenience, anytime, anywhere'
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Well-maintained vehicles with GPS tracking for your safety'
    },
    {
      icon: '📱',
      title: 'Easy Booking',
      description: 'Simple and quick booking process. Book in just a few clicks'
    },
    {
      icon: '⭐',
      title: 'Customer Support',
      description: 'Dedicated customer support team to assist you anytime'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose Us?</h2>
          <p>We provide reliable, safe, and affordable one-way taxi services across India</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-large">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>About DropTaxiBro</h3>
            <p>
              We are a leading taxi service provider specializing in one-way intercity travel across India. 
              With years of experience in the transportation industry, we have built a reputation for 
              reliability, safety, and customer satisfaction.
            </p>
            <p>
              Our fleet consists of well-maintained vehicles driven by professional, verified drivers. 
              We ensure that every journey with us is comfortable, safe, and on time.
            </p>
            <div className="stats">
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Verified Drivers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Cities Covered</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

