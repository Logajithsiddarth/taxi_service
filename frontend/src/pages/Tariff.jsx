import React from 'react';
import { Link } from 'react-router-dom';
import './Tariff.css';

const Tariff = () => {
  const tariffData = [
    {
      vehicleType: 'SEDAN',
      oneWay: 'Rs.14/ KM',
      roundTrip: 'Rs.13/KM',
      additionalCharge: 'Toll, Permit & Parking'
    },
    {
      vehicleType: 'ETIOS',
      oneWay: 'Rs.14/ KM',
      roundTrip: 'Rs.13/KM',
      additionalCharge: 'Toll, Permit & Parking'
    },
    {
      vehicleType: 'SUV',
      oneWay: 'Rs.19/ KM',
      roundTrip: 'Rs.17/KM',
      additionalCharge: 'Toll, Permit & Parking'
    },
    {
      vehicleType: 'INNOVA',
      oneWay: 'Rs.19/ KM',
      roundTrip: 'Rs.18/KM',
      additionalCharge: 'Toll, Permit & Parking'
    },
    {
      vehicleType: 'CRYSTA',
      oneWay: 'Rs.24/ KM',
      roundTrip: 'Rs.20/KM',
      additionalCharge: 'Toll, Permit & Parking'
    }
  ];

  const terms = [
    'Maximum 4 passenger capacity for Sedan',
    'Maximum 7 passenger capacity for SUV',
    'Minimum 130km coverage for one way trip',
    'Minimum 250km coverage for round trip.',
    'One day Round trip close by 11pm at ur pickup',
    'Waiting charges Rs.150 per hour in between ur trip.',
    'Food break, tea break, & rest room no waiting chrgs.',
    'Cancellation charges Rs.300 after driver arrived.',
    'Luggage load in carrier Rs.300 if Mention in QT.',
    'Note down starting and ending km is must.',
    'Permit charges and Driver Bata is same as quoted.',
    'Toll charges will be paid thru fastag by Driver.',
    'Payment transfer by online or by cash.',
    'EOT calculated running km, Toll by fastag & rest all.',
    'Toll fees, interstate Permit, Hill charges pet charges waiting charges (if any) are extra',
    'For Bangalore minimum 300km per day in Round trip',
    '1 day means 1 calendar day(from midnight 12 to next midnight 12)'
  ];

  return (
    <div className="tariff-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/home">Home</Link>
          <span className="breadcrumb-separator"> / </span>
          <span>Tariff</span>
        </div>

        {/* Main Heading */}
        <div className="page-header">
          <h1>Drop Taxi Tariff</h1>
        </div>

        {/* Tariff Table */}
        <div className="tariff-table-section">
          <h2 className="table-title">Drop Taxi Tariff</h2>
          <div className="table-container">
            <table className="tariff-table">
              <thead>
                <tr>
                  <th>Vehicle Type</th>
                  <th>One Way</th>
                  <th>Round Trip</th>
                  <th>Additional Charge</th>
                </tr>
              </thead>
              <tbody>
                {tariffData.map((row, index) => (
                  <tr key={index}>
                    <td className="vehicle-type-cell"><strong>{row.vehicleType}</strong></td>
                    <td>{row.oneWay}</td>
                    <td>{row.roundTrip}</td>
                    <td>{row.additionalCharge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="terms-section">
          <h2 className="terms-heading">Terms and conditions</h2>
          <h3 className="terms-subheading">Points before ur travel</h3>

          {/* Vehicle Assignment Info */}
          <div className="vehicle-assignment">
            <div className="assignment-item">
              <strong>Any Sedan:</strong> Swift Dzire Toyota Etios Tata Zest Hyundai Xcent Nissan sunny anyone will be assigned
            </div>
            <div className="assignment-item">
              <strong>Any SUV:</strong> Innova Xylo Ertiga any one will be assigned
            </div>
          </div>

          {/* Terms List */}
          <ul className="terms-list">
            {terms.map((term, index) => (
              <li key={index}>{term}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tariff;
