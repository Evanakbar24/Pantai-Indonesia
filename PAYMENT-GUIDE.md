# 💳 Payment System Guide - Pantai Indonesia

## 📋 Overview

Sistem pembayaran lengkap dengan berbagai metode pembayaran populer di Indonesia, termasuk QRIS, E-Wallet, Transfer Bank, dan Kartu Kredit/Debit.

## ✨ Fitur Payment System

### 1. **Multiple Payment Methods**
- ✅ **QRIS** - Universal QR payment
- ✅ **E-Wallet** - GoPay, OVO, DANA
- ✅ **Bank Transfer** - BCA, Mandiri, BNI, BRI (Virtual Account)
- ✅ **Credit/Debit Card** - Visa, Mastercard, JCB

### 2. **Payment Flow**
```
Booking Form → Payment Selection → Payment Process → Success Page
```

### 3. **Key Features**
- 🕐 24-hour payment countdown timer
- 💰 Automatic price calculation (subtotal + admin fee + tax)
- 🔢 Virtual Account number generation
- 📱 QR Code for QRIS payment
- ✅ Payment confirmation simulation
- 📧 Email notification (ready for integration)
- 🎉 Confetti animation on success

## 📁 File Structure

```
pantai-indonesia/
├── payment.html              # Payment method selection
├── payment-process.html      # Payment instructions & countdown
├── payment-success.html      # Success confirmation page
└── dist/js/
    ├── payment.js           # Payment selection logic
    └── payment-process.js   # Payment processing logic
```

## 🔄 Payment Flow Detail

### Step 1: Booking Form (index.html#boking)
User mengisi form booking dengan data:
- Nama lengkap
- Email
- Nomor telepon
- Jumlah pengunjung
- Pilih pantai
- Tanggal kunjungan
- Pesan tambahan (optional)

**Action**: Data disimpan sebagai `pendingBooking` di localStorage

### Step 2: Payment Selection (payment.html)
User memilih metode pembayaran:
- Tampilan semua metode pembayaran
- Order summary dengan breakdown harga
- Kalkulasi otomatis: Subtotal + Admin Fee (Rp 5.000) + Pajak (10%)

**Action**: Data payment disimpan sebagai `pendingPayment` di localStorage

### Step 3: Payment Process (payment-process.html)
User melihat instruksi pembayaran:
- **QRIS**: QR Code untuk di-scan
- **Bank Transfer**: Virtual Account number
- **E-Wallet**: Instruksi push notification
- Countdown timer 24 jam
- Tombol simulasi pembayaran (untuk demo)

**Action**: Setelah pembayaran, booking status berubah menjadi `confirmed`

### Step 4: Success Page (payment-success.html)
Konfirmasi pembayaran berhasil:
- Booking details lengkap
- Booking ID
- Total yang dibayar
- Metode pembayaran
- Confetti animation
- Download receipt button
- Share to social media

## 💾 Data Structure

### Pending Booking (localStorage)
```javascript
{
  id: "1234567890",
  userId: "user_id",
  nama: "John Doe",
  email: "john@example.com",
  telepon: "08123456789",
  jumlah: 4,
  pantai: "Pantai Kuta, Bali",
  tanggal: "2024-04-15",
  pesan: "Optional message",
  status: "pending",
  createdAt: "2024-03-11T10:00:00.000Z"
}
```

### Pending Payment (localStorage)
```javascript
{
  bookingId: "1234567890",
  method: "qris", // qris, gopay, ovo, dana, bca, mandiri, bni, bri, credit-card
  amount: 675000,
  status: "pending",
  createdAt: "2024-03-11T10:00:00.000Z",
  expiresAt: "2024-03-12T10:00:00.000Z" // 24 hours
}
```

### Confirmed Booking (localStorage)
```javascript
{
  id: "1234567890",
  userId: "user_id",
  nama: "John Doe",
  email: "john@example.com",
  telepon: "08123456789",
  jumlah: 4,
  pantai: "Pantai Kuta, Bali",
  tanggal: "2024-04-15",
  pesan: "Optional message",
  status: "confirmed", // Changed from pending
  paymentMethod: "qris",
  paymentAmount: 675000,
  paidAt: "2024-03-11T10:05:00.000Z",
  createdAt: "2024-03-11T10:00:00.000Z"
}
```

## 💰 Price Calculation

```javascript
const pricePerPerson = 150000;  // Rp 150.000 per orang
const adminFee = 5000;          // Rp 5.000 biaya admin
const taxRate = 0.1;            // 10% pajak

// Example: 4 orang
const subtotal = 4 * 150000;    // Rp 600.000
const pajak = 600000 * 0.1;     // Rp 60.000
const total = 600000 + 5000 + 60000; // Rp 665.000
```

## 🎨 Payment Method Icons & Colors

### QRIS
- Icon: `fa-qrcode`
- Color: `from-red-500 to-pink-500`

### GoPay
- Icon: `fa-wallet`
- Color: `from-green-500 to-green-600`

### OVO
- Icon: `fa-wallet`
- Color: `from-purple-600 to-purple-700`

### DANA
- Icon: `fa-wallet`
- Color: `from-blue-500 to-blue-600`

### BCA
- Icon: `fa-building-columns`
- Color: `from-blue-600 to-blue-700`

### Mandiri
- Icon: `fa-building-columns`
- Color: `from-yellow-500 to-yellow-600`

### BNI
- Icon: `fa-building-columns`
- Color: `from-orange-500 to-orange-600`

### BRI
- Icon: `fa-building-columns`
- Color: `from-blue-700 to-blue-800`

## 🔢 Virtual Account Generation

```javascript
generateVANumber(bank) {
  const prefixes = {
    'bca': '8808',
    'mandiri': '8900',
    'bni': '8810',
    'bri': '8820'
  };

  const prefix = prefixes[bank];
  const random = Math.floor(Math.random() * 1000000000000);
  
  return `${prefix} ${random.slice(0,4)} ${random.slice(4,8)} ${random.slice(8,12)}`;
}

// Example output: "8808 1234 5678 9012"
```

## ⏱️ Countdown Timer

```javascript
// 24 hours countdown
const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

// Update every second
setInterval(() => {
  const now = new Date();
  const diff = expiresAt - now;

  if (diff <= 0) {
    // Payment expired
    handleExpired();
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  // Display: 23:59:59
  display.textContent = `${hours}:${minutes}:${seconds}`;
}, 1000);
```

## 🔌 Backend Integration

### Payment Gateway Recommendations

#### 1. **Midtrans** (Recommended)
- Support semua metode pembayaran
- QRIS, E-Wallet, Bank Transfer, Credit Card
- Easy integration
- Good documentation

```javascript
// Example Midtrans Integration
const midtransClient = require('midtrans-client');

let snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: 'YOUR_SERVER_KEY'
});

let parameter = {
  transaction_details: {
    order_id: bookingId,
    gross_amount: totalAmount
  },
  customer_details: {
    first_name: nama,
    email: email,
    phone: telepon
  }
};

snap.createTransaction(parameter)
  .then((transaction) => {
    // Redirect to payment page
    window.location.href = transaction.redirect_url;
  });
```

#### 2. **Xendit**
- Alternative payment gateway
- Support QRIS, E-Wallet, VA

#### 3. **Doku**
- Local payment gateway
- Good for Indonesian market

### API Endpoints Needed

```http
POST /api/payments/create
POST /api/payments/verify
POST /api/payments/callback (webhook)
GET /api/payments/:id/status
```

## 🧪 Testing Payment Flow

### Test Scenario 1: QRIS Payment
1. Login ke website
2. Isi form booking
3. Pilih metode QRIS
4. Scan QR code (simulasi)
5. Klik "Simulasi Pembayaran Berhasil"
6. Lihat success page dengan confetti

### Test Scenario 2: Bank Transfer
1. Login ke website
2. Isi form booking
3. Pilih BCA Virtual Account
4. Copy VA number
5. Klik "Simulasi Pembayaran Berhasil"
6. Cek dashboard untuk booking confirmed

### Test Scenario 3: Payment Expiry
1. Buat booking
2. Pilih metode pembayaran
3. Tunggu countdown (atau ubah waktu di code)
4. Setelah expired, booking otomatis dibatalkan

## 📱 Mobile Responsive

Payment pages fully responsive:
- Mobile: Single column layout
- Tablet: Optimized spacing
- Desktop: Two column (payment + summary)

## 🎨 UI/UX Features

### Payment Selection Page
- ✅ Visual payment method cards
- ✅ Active state indication
- ✅ Real-time price calculation
- ✅ Order summary sidebar
- ✅ Info box with important notes

### Payment Process Page
- ✅ Progress indicator (3 steps)
- ✅ Countdown timer with red alert
- ✅ QR Code display for QRIS
- ✅ Copy button for VA number
- ✅ Step-by-step instructions
- ✅ Payment method icon & name

### Success Page
- ✅ Animated success checkmark
- ✅ Confetti animation
- ✅ Complete booking details
- ✅ Download receipt button
- ✅ Social media share buttons
- ✅ Next steps information

## 🔒 Security Considerations

### Current Implementation (Demo)
⚠️ **For demonstration only**
- LocalStorage for data
- Client-side payment simulation
- No real payment processing

### Production Requirements
✅ **Must implement:**
1. **Backend API** - Process payments server-side
2. **Payment Gateway** - Midtrans, Xendit, etc.
3. **Webhook** - Receive payment notifications
4. **Database** - Store transaction records
5. **Encryption** - Secure sensitive data
6. **SSL/HTTPS** - Secure connection
7. **Validation** - Server-side validation
8. **Logging** - Transaction audit trail

## 📊 Payment Statistics

Track these metrics:
- Total transactions
- Success rate
- Popular payment methods
- Average transaction value
- Payment completion time
- Abandoned payments

## 🚀 Future Enhancements

### Phase 1
- [ ] Real payment gateway integration
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Receipt PDF generation

### Phase 2
- [ ] Installment payment
- [ ] Promo code system
- [ ] Loyalty points
- [ ] Refund management

### Phase 3
- [ ] Multi-currency support
- [ ] International payment methods
- [ ] Subscription packages
- [ ] Group booking discounts

## 📞 Support

Untuk bantuan payment integration:
- Email: dev@pantaiindonesia.com
- WhatsApp: +62 812-3456-7890
- Documentation: [Payment Gateway Docs]

---

**Payment System Status**: ✅ Demo Ready | 🔄 Production Integration Needed

**Last Updated**: March 11, 2024
