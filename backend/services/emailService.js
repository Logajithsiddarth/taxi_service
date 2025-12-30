import nodemailer from 'nodemailer';

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

// Send booking confirmation email to customer
export const sendBookingConfirmation = async (booking) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email service not configured. Skipping email notification.');
      console.log('Booking Details:', booking);
      return;
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"National One Way Taxi" <${process.env.SMTP_USER}>`,
      to: booking.email || process.env.ADMIN_EMAIL,
      subject: `Booking Confirmed - #${booking._id || booking.id}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #e74c3c; color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; }
            .details { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #e74c3c; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚕 Booking Confirmed!</h1>
            </div>
            <div class="content">
              <p>Dear ${booking.customerName},</p>
              <p>Your taxi booking has been confirmed. Here are your booking details:</p>
              
              <div class="details">
                <strong>Booking ID:</strong> #${booking._id || booking.id}<br>
                <strong>Pickup:</strong> ${booking.pickupLocation}<br>
                <strong>Drop-off:</strong> ${booking.dropoffLocation}<br>
                <strong>Date & Time:</strong> ${new Date(booking.bookingTime).toLocaleString('en-IN')}<br>
                <strong>Passengers:</strong> ${booking.passengers}<br>
                <strong>Distance:</strong> ${booking.distance} km<br>
                <strong>Duration:</strong> ${booking.duration}<br>
                <strong>Price:</strong> ₹${booking.price}<br>
                ${booking.driverName ? `<strong>Driver:</strong> ${booking.driverName}<br>` : ''}
                ${booking.vehicle ? `<strong>Vehicle:</strong> ${booking.vehicle}<br>` : ''}
              </div>
              
              <p>We will contact you shortly to confirm the details. Thank you for choosing National One Way Taxi!</p>
            </div>
            <div class="footer">
              <p>National One Way Taxi<br>
              For support, call us or email us.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Booking confirmation email sent to ${booking.email || 'admin'}`);
  } catch (error) {
    console.error('Error sending booking confirmation email:', error);
  }
};

// Send notification to admin about new booking
export const notifyAdminBooking = async (booking) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.ADMIN_EMAIL) {
      console.log('New booking received:', booking);
      return;
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"Taxi Booking System" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Booking Received - #${booking._id || booking.id}`,
      html: `
        <h2>New Booking Received</h2>
        <p><strong>Customer:</strong> ${booking.customerName}</p>
        <p><strong>Phone:</strong> ${booking.phone}</p>
        <p><strong>Email:</strong> ${booking.email || 'N/A'}</p>
        <p><strong>Route:</strong> ${booking.pickupLocation} → ${booking.dropoffLocation}</p>
        <p><strong>Price:</strong> ₹${booking.price}</p>
        <p><strong>Booking ID:</strong> #${booking._id || booking.id}</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Admin notification email sent');
  } catch (error) {
    console.error('Error sending admin notification:', error);
  }
};

// Send notification for contact form submission
export const notifyContactMessage = async (contactMessage) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.ADMIN_EMAIL) {
      console.log('New contact message:', contactMessage);
      return;
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"Taxi Booking System" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Form Submission from ${contactMessage.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${contactMessage.name}</p>
        <p><strong>Email:</strong> ${contactMessage.email}</p>
        <p><strong>Phone:</strong> ${contactMessage.phone}</p>
        <p><strong>Message:</strong></p>
        <p>${contactMessage.message}</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Contact message notification email sent');
  } catch (error) {
    console.error('Error sending contact notification:', error);
  }
};

// Send auto-reply to contact form submitter
export const sendContactAutoReply = async (contactMessage) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return;
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"National One Way Taxi" <${process.env.SMTP_USER}>`,
      to: contactMessage.email,
      subject: 'Thank you for contacting us',
      html: `
        <p>Dear ${contactMessage.name},</p>
        <p>Thank you for contacting National One Way Taxi. We have received your message and will get back to you within 24 hours.</p>
        <p>Best regards,<br>National One Way Taxi Team</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Auto-reply sent to ${contactMessage.email}`);
  } catch (error) {
    console.error('Error sending auto-reply:', error);
  }
};

