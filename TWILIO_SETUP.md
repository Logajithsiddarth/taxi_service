# Twilio Phone Number Setup Guide

## How to Add a New Phone Number in Twilio

### Step 1: Get a Phone Number from Twilio

1. **Login to Twilio Console**
   - Go to: https://console.twilio.com/
   - Login with your Twilio account

2. **Navigate to Phone Numbers**
   - Click on "Phone Numbers" in the left sidebar
   - Click "Manage" → "Buy a number"

3. **Search for a Number**
   - Select your **Country** (e.g., India, USA)
   - Check **SMS** capability (and Voice if needed)
   - Click **"Search"**

4. **Purchase the Number**
   - Choose a number from the results
   - Click **"Buy"** and confirm purchase
   - The number will be added to your account

### Step 2: Update Your .env File

After getting your new phone number, update your `backend/.env` file:

```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890  # Your NEW Twilio phone number (for SMS)
TWILIO_WHATSAPP_NUMBER=+14155238886  # Twilio WhatsApp sandbox number (or your WhatsApp-enabled number)
```

### Important Notes:

1. **TWILIO_PHONE_NUMBER**: This is your new Twilio phone number for sending SMS
   - Format: Include country code (e.g., +1234567890, +919876543210)
   - This number will be used to send SMS notifications to the admin

2. **TWILIO_WHATSAPP_NUMBER**: 
   - For testing: Use Twilio's sandbox number `+14155238886`
   - For production: Get a WhatsApp-enabled number from Twilio
   - Format: Include country code with `whatsapp:` prefix in code

3. **Find Your Credentials**:
   - **Account SID**: Twilio Console → Dashboard (top of page)
   - **Auth Token**: Twilio Console → Dashboard (click to reveal)
   - **Phone Number**: Phone Numbers → Manage → Active numbers

### Step 3: Restart Your Server

After updating the .env file:

```bash
# Stop your server (Ctrl+C)
# Then restart it
cd backend
npm start
```

### Step 4: Test the Configuration

1. Make a test booking through your website
2. Check the server logs to see if SMS/WhatsApp notifications are sent
3. Verify you receive the notification on your admin phone

### Troubleshooting

- **SMS not sending**: Check that `TWILIO_PHONE_NUMBER` is correctly formatted with country code
- **WhatsApp not working**: Make sure you've joined the Twilio WhatsApp sandbox (if using sandbox number)
- **Error messages**: Check Twilio Console → Monitor → Logs for detailed error messages

### Cost Information

- **Free Trial**: Twilio offers free credits for new accounts
- **SMS Pricing**: Varies by country (check Twilio pricing page)
- **WhatsApp**: Pay-as-you-go pricing

### Need Help?

- Twilio Documentation: https://www.twilio.com/docs
- Twilio Support: https://support.twilio.com/

