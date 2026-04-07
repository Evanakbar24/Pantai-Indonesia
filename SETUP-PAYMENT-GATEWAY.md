## 🚀 Setup Payment Gateway - Midtrans Integration

Panduan lengkap untuk connect website dengan Midtrans payment gateway.

---

## 📋 Prerequisites

- Node.js (v14 atau lebih baru)
- npm atau yarn
- Akun Midtrans (gratis untuk sandbox)

---

## 🔑 Step 1: Daftar Midtrans

### 1.1 Buat Akun Sandbox
1. Kunjungi: https://dashboard.sandbox.midtrans.com/register
2. Isi form registrasi
3. Verifikasi email
4. Login ke dashboard

### 1.2 Dapatkan API Keys
1. Login ke dashboard: https://dashboard.sandbox.midtrans.com
2. Klik **Settings** → **Access Keys**
3. Copy:
   - **Server Key**: `SB-Mid-server-xxxxx`
   - **Client Key**: `SB-Mid-client-xxxxx`

---

## ⚙️ Step 2: Configure Frontend

### 2.1 Update config.js
```javascript
const PAYMENT_CONFIG = {
  midtrans: {
    clientKey: 'SB-Mid-client-PASTE_YOUR_KEY_HERE', // ← Paste Client Key
    serverKey: 'SB-Mid-server-PASTE_YOUR_KEY_HERE', // ← Paste Server Key (untuk backend)
    isProduction: false, // Tetap false untuk testing
    snapUrl: 'https://app.sandbox.midtrans.com/snap/snap.js',
  },
  apiUrl: 'http://localhost:3000/api', // Backend URL
};
```

### 2.2 Files yang Sudah Dibuat
- ✅ `config.js` - Configuration file
- ✅ `dist/js/payment-gateway.js` - Payment gateway module
- ✅ `payment.html` - Updated dengan scripts

---

## 🖥️ Step 3: Setup Backend

### 3.1 Install Dependencies
```bash
# Install Node.js dependencies
npm install

# Atau jika belum ada package.json
npm install express cors midtrans-client dotenv
```

### 3.2 Create .env File
```bash
# Copy example file
cp .env.example .env

# Edit .env file
nano .env
```

Isi dengan API keys Anda:
```env
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_KEY_HERE
MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_KEY_HERE
PORT=3000
NODE_ENV=development
```

### 3.3 Start Backend Server
```bash
# Development mode (auto-reload)
npm run dev

# Or production mode
npm start
```

Server akan jalan di: `http://localhost:3000`

---

## 🧪 Step 4: Testing

### 4.1 Test Backend API
```bash
# Test health check
curl http://localhost:3000/api/health

# Should return:
# {"success":true,"message":"Server is running","timestamp":"..."}
```

### 4.2 Test Payment Flow

#### A. Open Website
1. Buka `index.html` dengan Live Server
2. Login/Register
3. Isi form booking
4. Klik "Kirim Pendaftaran"

#### B. Select Payment Method
1. Pilih metode pembayaran (contoh: QRIS)
2. Klik "Lanjutkan Pembayaran"
3. **Midtrans Snap popup akan muncul!** 🎉

#### C. Complete Payment (Sandbox)
Gunakan test credentials Midtrans:

**Credit Card:**
- Card Number: `4811 1111 1111 1114`
- CVV: `123`
- Exp Date: `01/25`
- OTP: `112233`

**GoPay:**
- Akan muncul QR code
- Klik "Simulate Payment" di popup

**Bank Transfer:**
- Akan dapat VA number
- Klik "Check Status" untuk simulasi

### 4.3 Check Result
- Success: Redirect ke `payment-success.html` dengan confetti
- Pending: Redirect ke `payment-process.html`
- Failed: Error message muncul

---

## 🔄 Step 5: Webhook Configuration

### 5.1 Setup Ngrok (untuk local testing)
```bash
# Install ngrok
npm install -g ngrok

# Start ngrok
ngrok http 3000

# Copy HTTPS URL (contoh: https://abc123.ngrok.io)
```

### 5.2 Configure Webhook di Midtrans
1. Login ke Midtrans Dashboard
2. **Settings** → **Configuration**
3. **Payment Notification URL**: `https://abc123.ngrok.io/api/payments/notification`
4. **Finish Redirect URL**: `https://your-domain.com/payment-success.html`
5. **Unfinish Redirect URL**: `https://your-domain.com/payment.html`
6. **Error Redirect URL**: `https://your-domain.com/payment.html`
7. Klik **Save**

---

## 📊 Step 6: Monitor Transactions

### 6.1 Midtrans Dashboard
- Login: https://dashboard.sandbox.midtrans.com
- **Transactions** → View all transactions
- Check status, details, logs

### 6.2 Backend Logs
```bash
# Check server logs
tail -f server.log

# Or in terminal where server is running
```

---

## 🎯 Payment Flow Diagram

```
User                Frontend              Backend              Midtrans
 |                     |                     |                     |
 |--[Fill Booking]---->|                     |                     |
 |                     |                     |                     |
 |--[Select Payment]-->|                     |                     |
 |                     |                     |                     |
 |                     |--[Create Trans]---->|                     |
 |                     |                     |--[Request Token]--->|
 |                     |                     |<--[Snap Token]------|
 |                     |<--[Snap Token]------|                     |
 |                     |                     |                     |
 |<--[Open Snap]-------|                     |                     |
 |                     |                     |                     |
 |--[Complete Pay]------------------[Direct to Midtrans]---------->|
 |                     |                     |                     |
 |                     |                     |<--[Notification]----|
 |                     |                     |                     |
 |                     |<--[Update Status]---|                     |
 |                     |                     |                     |
 |<--[Success Page]----|                     |                     |
```

---

## 🐛 Troubleshooting

### Issue 1: "Failed to load Midtrans Snap"
**Solution:**
- Check Client Key di `config.js`
- Pastikan format: `SB-Mid-client-xxxxx`
- Check browser console untuk error

### Issue 2: "Backend not available"
**Solution:**
- Pastikan backend server running: `npm start`
- Check URL di `config.js`: `http://localhost:3000/api`
- Test health endpoint: `curl http://localhost:3000/api/health`

### Issue 3: "Transaction failed"
**Solution:**
- Check Server Key di `.env`
- Check Midtrans dashboard untuk error logs
- Verify API keys belum expired

### Issue 4: Webhook tidak terima notifikasi
**Solution:**
- Pastikan ngrok running
- Check webhook URL di Midtrans dashboard
- Test webhook: `curl -X POST http://localhost:3000/api/payments/notification`

### Issue 5: CORS Error
**Solution:**
- Backend sudah include CORS middleware
- Check `server.js` line: `app.use(cors());`
- Restart backend server

---

## 🔒 Security Checklist

### Before Production:
- [ ] Change `isProduction: true` di config
- [ ] Use production API keys
- [ ] Enable HTTPS (SSL certificate)
- [ ] Add rate limiting
- [ ] Implement proper authentication
- [ ] Hash sensitive data
- [ ] Add input validation
- [ ] Setup error monitoring (Sentry)
- [ ] Configure firewall
- [ ] Backup database regularly

---

## 📈 Production Deployment

### Option 1: Vercel (Frontend + Serverless Backend)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Configure environment variables in Vercel dashboard
```

### Option 2: Heroku (Full Stack)
```bash
# Install Heroku CLI
npm i -g heroku

# Login
heroku login

# Create app
heroku create pantai-indonesia

# Deploy
git push heroku main

# Set environment variables
heroku config:set MIDTRANS_SERVER_KEY=your_key
```

### Option 3: VPS (DigitalOcean, AWS, etc.)
```bash
# SSH to server
ssh user@your-server-ip

# Clone repository
git clone your-repo-url

# Install dependencies
npm install

# Setup PM2 for process management
npm install -g pm2
pm2 start server.js --name pantai-api

# Setup Nginx as reverse proxy
# Configure SSL with Let's Encrypt
```

---

## 💰 Pricing

### Midtrans Fees
- **Sandbox**: FREE (unlimited testing)
- **Production**: 
  - Credit Card: 2.9% + Rp 2.000
  - E-Wallet: 2% + Rp 1.000
  - Bank Transfer: Rp 4.000 per transaction
  - QRIS: 0.7%

### Server Costs
- **Vercel**: FREE (hobby plan)
- **Heroku**: $7/month (basic dyno)
- **DigitalOcean**: $5/month (basic droplet)

---

## 📚 Resources

### Documentation
- [Midtrans Docs](https://docs.midtrans.com)
- [Snap Integration](https://docs.midtrans.com/en/snap/overview)
- [API Reference](https://api-docs.midtrans.com)

### Test Cards
- [Midtrans Test Credentials](https://docs.midtrans.com/en/technical-reference/sandbox-test)

### Support
- Midtrans Support: support@midtrans.com
- Midtrans Slack: midtrans-community.slack.com

---

## ✅ Quick Checklist

### Setup (5-10 minutes)
- [ ] Daftar Midtrans sandbox
- [ ] Copy API keys
- [ ] Update `config.js`
- [ ] Create `.env` file
- [ ] Install dependencies: `npm install`
- [ ] Start backend: `npm start`
- [ ] Test payment flow

### Testing (5 minutes)
- [ ] Open website
- [ ] Create booking
- [ ] Select payment method
- [ ] Midtrans popup muncul
- [ ] Complete test payment
- [ ] Check success page

### Production (1-2 hours)
- [ ] Get production API keys
- [ ] Update config to production
- [ ] Deploy backend
- [ ] Deploy frontend
- [ ] Configure webhook
- [ ] Test live payment
- [ ] Monitor transactions

---

## 🎉 Success!

Jika semua step diikuti dengan benar, website Anda sekarang sudah terintegrasi dengan Midtrans payment gateway!

**Test Payment**: Gunakan test cards untuk simulasi
**Real Payment**: Switch ke production mode dan gunakan real cards

---

## 📞 Need Help?

- 📧 Email: dev@pantaiindonesia.com
- 💬 WhatsApp: +62 812-3456-7890
- 📖 Documentation: Check all .md files in project

---

**Happy Coding! 💳🏖️**
