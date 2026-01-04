# How to Add a Number to Twilio WhatsApp Sandbox

## Current Numbers
- ✅ **+918610788450** - Already added to sandbox
- ➕ **+917401014119** - Need to add (from your .env ADMIN_PHONE)

## Steps to Add a New Number to WhatsApp Sandbox

### Step 1: Get Your Sandbox Join Code

1. **Login to Twilio Console**
   - Go to: https://console.twilio.com/
   - Login with your Twilio account

2. **Navigate to Messaging**
   - Click on **"Messaging"** in the left sidebar
   - Click on **"Try it out"** → **"Send a WhatsApp message"**
   - You'll see a section showing: **"Join code: [your-code]"**
   - **Copy this code** (it looks like: `join abc-xyz` or similar)

### Step 2: Join the Sandbox from Your New Number

1. **Open WhatsApp** on the phone with number **+917401014119**

2. **Send a message** to the Twilio sandbox number:
   - **To:** `+14155238886` (Twilio WhatsApp sandbox number)
   - **Message:** `join [your-code]`
   
   Example: If your code is `abc-xyz`, send:
   ```
   join abc-xyz
   ```

3. **Wait for confirmation**
   - Twilio will send a confirmation message back
   - You should see: "Your number is now registered in the Twilio WhatsApp sandbox"

### Step 3: Verify the Number is Added

1. **Check Twilio Console**
   - Go to: **Messaging** → **Try it out** → **Send a WhatsApp message**
   - Scroll down to see **"Sandbox participants"**
   - You should see both numbers listed:
     - +918610788450
     - +917401014119

### Step 4: Test Sending a Message

You can test by sending a message from Twilio Console:
1. Go to **Messaging** → **Try it out** → **Send a WhatsApp message**
2. Enter your number: `+917401014119`
3. Send a test message
4. Check WhatsApp on that phone - you should receive the message

## Important Notes

### Sandbox Limitations
- **Free tier**: Can send messages to up to 5 registered numbers
- **24-hour window**: Users must respond within 24 hours to continue receiving messages
- **Testing only**: Sandbox is for development/testing

### For Production
If you need to send WhatsApp messages in production:
1. Apply for WhatsApp Business API access
2. Get a WhatsApp-enabled phone number from Twilio
3. Complete Twilio's approval process

### Multiple Admin Numbers

If you want to send notifications to multiple admin numbers, you can:

**Option 1: Update ADMIN_PHONE in .env**
```env
ADMIN_PHONE=+917401014119  # Change to the number you want to receive notifications
```

**Option 2: Support Multiple Numbers**
You would need to modify the notification service to send to multiple numbers (requires code changes).

## Troubleshooting

### Number Not Receiving Messages
1. **Check if number is registered**: Verify in Twilio Console → Messaging → Sandbox participants
2. **Re-join if needed**: Send `join [code]` again to +14155238886
3. **Check 24-hour window**: If user hasn't responded in 24 hours, they need to send any message to re-activate

### Error: "not a valid WhatsApp number"
- Make sure the number is registered in the sandbox
- Format: Include country code (e.g., +917401014119, not 7401014119)
- Check Twilio Console logs for detailed error messages

### Can't Find Join Code
- Go to: Twilio Console → Messaging → Try it out
- Look for "Join code" or "Sandbox join code"
- If not visible, check "Sandbox settings"

## Quick Reference

- **Twilio Sandbox Number**: `+14155238886`
- **Message Format**: `join [your-code]`
- **Where to find code**: Twilio Console → Messaging → Try it out
- **Max numbers**: 5 numbers in free sandbox
- **Your numbers**: 
  - +918610788450 ✅
  - +917401014119 ➕ (to be added)

