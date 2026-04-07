# 🚀 Quick Start Guide - Pantai Indonesia

## 📋 Prerequisites

- Web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code recommended)
- Live Server extension (optional but recommended)

## ⚡ Quick Setup (5 Minutes)

### Step 1: Get the Files
```bash
# Clone or download the project
cd pantai-indonesia
```

### Step 2: Open with Live Server
1. Open folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Website akan terbuka di `http://localhost:5500`

### Step 3: Test the Website

#### A. Browse Homepage
- Scroll untuk lihat semua section
- Klik menu navigation
- Lihat animasi AOS saat scroll

#### B. Create Account
1. Klik "Daftar" di navbar
2. Isi form registrasi:
   - Nama: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
3. Klik "Daftar"
4. Akan redirect ke login page

#### C. Login
1. Masukkan email & password yang tadi dibuat
2. Klik "Login"
3. Akan redirect ke dashboard

#### D. Make a Booking
1. Dari dashboard, klik "Booking Baru"
2. Atau klik "Kunjungan" di navbar
3. Isi form booking:
   - Nama: John Doe
   - Email: john@example.com
   - Telepon: 08123456789
   - Jumlah: 4 orang
   - Pantai: Pilih salah satu
   - Tanggal: Pilih tanggal future
   - Pesan: (optional)
4. Klik "Kirim Pendaftaran"

#### E. Select Payment Method
1. Pilih salah satu metode pembayaran:
   - QRIS (recommended untuk test)
   - GoPay, OVO, DANA
   - BCA, Mandiri, BNI, BRI
2. Lihat order summary di sidebar
3. Klik "Lanjutkan Pembayaran"

#### F. Complete Payment
1. Lihat instruksi pembayaran
2. Perhatikan countdown timer (24 jam)
3. Untuk QRIS: Lihat QR code
4. Untuk Bank: Copy VA number
5. Klik "Simulasi Pembayaran Berhasil"

#### G. View Success Page
1. Lihat confetti animation 🎉
2. Check booking details
3. Klik "Ke Dashboard"

#### H. Check Dashboard
1. Lihat statistics (Total, Pending, Confirmed)
2. Lihat booking list dengan status "Terkonfirmasi"
3. Lihat payment method & amount

## 🎯 Test Scenarios

### Scenario 1: Complete Booking Flow
```
Register → Login → Booking → Payment → Success → Dashboard
Time: ~3 minutes
```

### Scenario 2: Multiple Bookings
```
Login → Booking 1 (QRIS) → Booking 2 (BCA) → Booking 3 (GoPay)
Check dashboard untuk lihat semua bookings
```

### Scenario 3: Payment Methods
```
Test semua 8 payment methods:
- QRIS (QR Code)
- GoPay (E-Wallet)
- OVO (E-Wallet)
- DANA (E-Wallet)
- BCA (VA)
- Mandiri (VA)
- BNI (VA)
- BRI (VA)
```

## 🔍 What to Check

### ✅ Homepage
- [ ] Loading screen muncul
- [ ] Navbar sticky saat scroll
- [ ] Mobile menu berfungsi
- [ ] Service cards hover effect
- [ ] Beach cards zoom effect
- [ ] FAQ accordion berfungsi
- [ ] Scroll to top button muncul
- [ ] Smooth scroll ke section

### ✅ Authentication
- [ ] Register form validation
- [ ] Password toggle visibility
- [ ] Success message muncul
- [ ] Redirect ke login
- [ ] Login validation
- [ ] Error message untuk wrong credentials
- [ ] Session tersimpan di localStorage
- [ ] Navbar berubah setelah login

### ✅ Booking
- [ ] Form validation
- [ ] Redirect ke login jika belum login
- [ ] Data tersimpan sebagai pendingBooking
- [ ] Redirect ke payment page

### ✅ Payment
- [ ] Payment methods tampil
- [ ] Active state saat dipilih
- [ ] Order summary calculate correctly
- [ ] Continue button enabled setelah pilih
- [ ] Data tersimpan sebagai pendingPayment

### ✅ Payment Process
- [ ] Countdown timer berjalan
- [ ] Instructions sesuai payment method
- [ ] QR code tampil untuk QRIS
- [ ] VA number generate untuk bank
- [ ] Copy button berfungsi
- [ ] Simulasi payment berhasil
- [ ] Redirect ke success page

### ✅ Success Page
- [ ] Confetti animation muncul
- [ ] Booking details lengkap
- [ ] Payment info tampil
- [ ] Download button ada
- [ ] Social share buttons ada
- [ ] Redirect ke dashboard berfungsi

### ✅ Dashboard
- [ ] Statistics update
- [ ] Booking list tampil
- [ ] Status badge sesuai
- [ ] Payment info tampil
- [ ] Logout berfungsi

## 🐛 Common Issues & Solutions

### Issue 1: "Data booking tidak ditemukan"
**Solution**: Pastikan sudah login dan isi form booking

### Issue 2: Payment page kosong
**Solution**: Clear localStorage dan booking ulang

### Issue 3: Countdown tidak jalan
**Solution**: Refresh page atau clear cache

### Issue 4: Confetti tidak muncul
**Solution**: Check browser console, pastikan JavaScript enabled

### Issue 5: Navbar tidak sticky
**Solution**: Scroll lebih dari 50px

## 💾 LocalStorage Data

### Check Data in Browser Console
```javascript
// Check current user
console.log(localStorage.getItem('currentUser'));

// Check all users
console.log(localStorage.getItem('users'));

// Check pending booking
console.log(localStorage.getItem('pendingBooking'));

// Check pending payment
console.log(localStorage.getItem('pendingPayment'));

// Check all bookings
console.log(localStorage.getItem('bookings'));
```

### Clear All Data
```javascript
// Clear everything
localStorage.clear();

// Or clear specific items
localStorage.removeItem('currentUser');
localStorage.removeItem('pendingBooking');
localStorage.removeItem('pendingPayment');
```

## 🎨 Customization

### Change Colors
Edit Tailwind config in HTML files:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#4fc7fa',      // Change this
        'primary-dark': '#3ab3e6', // And this
      }
    }
  }
}
```

### Change Prices
Edit in `dist/js/payment.js`:
```javascript
this.pricePerPerson = 150000;  // Change price per person
this.adminFee = 5000;          // Change admin fee
this.taxRate = 0.1;            // Change tax rate (10%)
```

### Change Countdown Duration
Edit in `dist/js/payment.js`:
```javascript
expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
// Change to 1 hour: 1 * 60 * 60 * 1000
// Change to 30 minutes: 30 * 60 * 1000
```

## 📱 Mobile Testing

### Test on Different Devices
1. Open Chrome DevTools (F12)
2. Click "Toggle device toolbar" (Ctrl+Shift+M)
3. Select device:
   - iPhone 12 Pro
   - iPad
   - Samsung Galaxy S20
4. Test all features

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deploy to Production

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
```

### Option 2: Netlify
1. Drag & drop folder ke netlify.com/drop
2. Done!

### Option 3: GitHub Pages
1. Push to GitHub repository
2. Settings → Pages
3. Select branch → Save

## 📚 Documentation Files

- **README.md** - Main documentation
- **QUICK-START.md** - This file
- **PAYMENT-GUIDE.md** - Payment system guide
- **PAYMENT-SUMMARY.md** - Payment implementation summary
- **API-INTEGRATION.md** - Backend integration guide
- **CHANGELOG.md** - Version history
- **SUMMARY.md** - Project summary

## 🆘 Need Help?

### Resources
- 📖 [Tailwind CSS Docs](https://tailwindcss.com/docs)
- 📖 [Font Awesome Icons](https://fontawesome.com/icons)
- 📖 [AOS Animation](https://michalsnik.github.io/aos/)

### Support
- 📧 Email: dev@pantaiindonesia.com
- 💬 WhatsApp: +62 812-3456-7890
- 🐛 Issues: GitHub Issues

## ✅ Checklist

Before showing to client/user:
- [ ] Test all features
- [ ] Check responsive design
- [ ] Clear test data
- [ ] Check browser console for errors
- [ ] Test on different browsers
- [ ] Test on mobile devices
- [ ] Prepare demo account
- [ ] Document any issues

## 🎉 You're Ready!

Website sudah siap untuk demo. Untuk production, ikuti panduan di **API-INTEGRATION.md** untuk integrate dengan backend dan payment gateway.

---

**Happy Testing! 🏖️**

**Estimated Setup Time**: 5 minutes
**Estimated Test Time**: 10-15 minutes
**Total Time**: ~20 minutes
