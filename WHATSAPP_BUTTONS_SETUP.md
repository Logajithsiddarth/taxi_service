# WhatsApp Buttons Setup

## ✅ What's Done

All WhatsApp buttons across the website now open WhatsApp with a message to the admin number.

## 📱 How It Works

When users click any WhatsApp button, it will:
1. Open WhatsApp (web or app)
2. Start a chat with the admin number
3. Optionally pre-fill a message (currently empty, but can be customized)

## 🔧 Configuration

The admin contact number is centralized in one file:

**File:** `frontend/src/config/contact.js`

```javascript
export const ADMIN_PHONE = '+918610788450'; // Admin phone number with country code
export const ADMIN_PHONE_DISPLAY = '+918610788450'; // Display format
export const ADMIN_PHONE_WHATSAPP = '918610788450'; // WhatsApp format (without + sign)
```

### To Change the Admin Number:

1. Open `frontend/src/config/contact.js`
2. Update all three constants:
   - `ADMIN_PHONE` - with `+` and country code
   - `ADMIN_PHONE_DISPLAY` - how it appears to users
   - `ADMIN_PHONE_WHATSAPP` - without `+` sign (for WhatsApp links)

3. Save the file - all buttons will automatically use the new number!

## 📍 Where WhatsApp Buttons Are Located

1. **Homepage** - Hero section (CALL and WHATSAPP buttons)
2. **City Pages** - Hero section (CALL and WHATSAPP buttons)
3. **Contact Us Page** - Contact info card (WhatsApp link)
4. **Footer** - CTA section (CALL and WHATSAPP buttons)

## 🎨 Customization

### Add a Pre-filled Message

To add a default message when users click WhatsApp:

Edit `frontend/src/config/contact.js`:

```javascript
export const DEFAULT_WHATSAPP_MESSAGE = 'Hi, I would like to book a taxi.';
```

Then update the `getWhatsAppUrl()` function calls to include the message:

```javascript
href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
```

## ✅ Testing

1. Click any WhatsApp button on the website
2. WhatsApp should open (web or app)
3. The chat should be with the admin number
4. You can type and send a message

## 📝 Notes

- WhatsApp links use the format: `https://wa.me/[number]?text=[message]`
- The number must be in international format without `+` sign
- Works on both mobile and desktop (opens WhatsApp Web on desktop)

