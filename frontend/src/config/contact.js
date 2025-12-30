// Admin contact information
// Update this file to change contact numbers across the entire site

export const ADMIN_PHONE = '+918610788450'; // Admin phone number with country code
export const ADMIN_PHONE_DISPLAY = '+918610788450'; // Display format
export const ADMIN_PHONE_WHATSAPP = '918610788450'; // WhatsApp format (without + sign, with country code)

// WhatsApp message (optional - can be pre-filled)
export const DEFAULT_WHATSAPP_MESSAGE = 'Hi, I would like to book a taxi.';

// Helper function to get WhatsApp URL
export const getWhatsAppUrl = (message = '') => {
  const encodedMessage = message ? encodeURIComponent(message) : '';
  return `https://wa.me/${ADMIN_PHONE_WHATSAPP}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
};

