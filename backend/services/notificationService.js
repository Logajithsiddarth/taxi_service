// SMS and WhatsApp notification service using Twilio
// Free tier available: https://www.twilio.com/try-twilio

let twilioClient = null;

// Initialize Twilio client
const initTwilio = async () => {
  if (twilioClient) return twilioClient;
  
  try {
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      const twilio = await import('twilio');
      twilioClient = twilio.default(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );
      console.log('✅ Twilio SMS/WhatsApp service initialized');
      return twilioClient;
    }
  } catch (error) {
    console.log('⚠️ Twilio not available. SMS/WhatsApp notifications will be logged only.');
    console.log('💡 To enable: npm install twilio and configure in .env');
  }
  return null;
};

// Send SMS notification to admin
export const sendSMSNotification = async (adminPhone, booking) => {
  try {
    const client = await initTwilio();
    
    if (!client || !adminPhone) {
      console.log('📱 SMS Notification (not configured):');
      console.log(`   New booking from ${booking.customerName} (${booking.phone})`);
      console.log(`   Route: ${booking.pickupLocation} → ${booking.dropoffLocation}`);
      console.log(`   Price: ₹${booking.price || booking.totalFare || 'N/A'}`);
      console.log(`   📞 Call customer: ${booking.phone}`);
      return;
    }

    // Skip SMS if TWILIO_PHONE_NUMBER is not set
    if (!process.env.TWILIO_PHONE_NUMBER) {
      console.log('📱 SMS skipped (TWILIO_PHONE_NUMBER not configured)');
      return;
    }

    const message = `🚕 NEW BOOKING RECEIVED\n\n` +
      `Customer: ${booking.customerName}\n` +
      `Phone: ${booking.phone}\n` +
      `Route: ${booking.pickupLocation} → ${booking.dropoffLocation}\n` +
      `Date: ${new Date(booking.bookingTime).toLocaleString('en-IN')}\n` +
      `Vehicle: ${booking.vehicleType || 'N/A'}\n` +
      `Price: ₹${booking.price || booking.totalFare || 'N/A'}\n` +
      `Booking ID: #${booking._id || booking.id}\n\n` +
      `Call customer: ${booking.phone}`;

    await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: adminPhone
    });

    console.log(`✅ SMS notification sent to admin: ${adminPhone}`);
  } catch (error) {
    console.error('❌ Error sending SMS notification:', error.message);
    console.log('📱 Booking details logged instead');
  }
};

// Send WhatsApp notification to admin
export const sendWhatsAppNotification = async (adminPhone, booking) => {
  try {
    const client = await initTwilio();
    
    if (!client || !adminPhone || !process.env.TWILIO_WHATSAPP_NUMBER) {
      console.log('💬 WhatsApp Notification (not configured):');
      console.log(`   New booking from ${booking.customerName} (${booking.phone})`);
      console.log(`   📞 Call customer: ${booking.phone}`);
      return;
    }

    const message = `🚕 *NEW BOOKING RECEIVED*\n\n` +
      `*Customer:* ${booking.customerName}\n` +
      `*Phone:* ${booking.phone}\n` +
      `*Route:* ${booking.pickupLocation} → ${booking.dropoffLocation}\n` +
      `*Date:* ${new Date(booking.bookingTime).toLocaleString('en-IN')}\n` +
      `*Vehicle:* ${booking.vehicleType || 'N/A'}\n` +
      `*Price:* ₹${booking.price || booking.totalFare || 'N/A'}\n` +
      `*Booking ID:* #${booking._id || booking.id}\n\n` +
      `📞 Call customer: ${booking.phone}`;

    const result = await client.messages.create({
      body: message,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${adminPhone}`
    });

    console.log(`✅ WhatsApp notification sent to admin: ${adminPhone}`);
    console.log(`   Message SID: ${result.sid}`);
  } catch (error) {
    console.error('❌ Error sending WhatsApp notification:', error.message);
    if (error.message.includes('not a valid WhatsApp number') || error.message.includes('not registered')) {
      console.error('⚠️ IMPORTANT: You need to join WhatsApp sandbox with this number!');
      console.error(`   Send "join [your-code]" to +14155238886 from ${adminPhone}`);
      console.error('   Get your code from: Twilio Console → Messaging → Try it out');
    }
    console.log('💬 Booking details logged instead');
  }
};

// Send both SMS and WhatsApp notifications
export const notifyAdmin = async (booking) => {
  const adminPhone = process.env.ADMIN_PHONE;
  
  if (!adminPhone) {
    console.log('⚠️ Admin phone number not configured in .env');
    console.log('📋 Booking details:', {
      customer: booking.customerName,
      phone: booking.phone,
      route: `${booking.pickupLocation} → ${booking.dropoffLocation}`,
      price: booking.price || booking.totalFare
    });
    return;
  }

  // Send SMS
  await sendSMSNotification(adminPhone, booking);
  
  // Send WhatsApp (with small delay to avoid rate limits)
  setTimeout(async () => {
    await sendWhatsAppNotification(adminPhone, booking);
  }, 1000);
};
