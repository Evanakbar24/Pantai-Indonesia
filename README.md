# 🏖️ Pantai Indonesia - Website Booking Pantai Profesional

Website booking pantai modern dan profesional dengan sistem authentication lengkap, dibangun menggunakan **Tailwind CSS** untuk styling yang clean dan maintainable.

## ✨ Fitur Utama

### 🔐 Authentication System
- **Login** - Sistem login dengan validasi
- **Register** - Pendaftaran user baru dengan konfirmasi password
- **Logout** - Keluar dari sistem dengan aman
- **Session Management** - Menggunakan localStorage untuk menyimpan session user

### 💳 Payment System
- **Multiple Payment Methods** - QRIS, E-Wallet (GoPay, OVO, DANA), Bank Transfer (BCA, Mandiri, BNI, BRI), Credit/Debit Card
- **Real-time Price Calculator** - Otomatis hitung subtotal, admin fee, dan pajak
- **Payment Instructions** - Instruksi lengkap untuk setiap metode pembayaran
- **Countdown Timer** - 24 jam untuk menyelesaikan pembayaran
- **Virtual Account** - Generate VA number untuk bank transfer
- **QR Code** - QRIS code untuk scan & pay
- **Payment Confirmation** - Success page dengan confetti animation
- **Receipt Download** - Download bukti pembayaran (ready for integration)

### 📊 Dashboard User
- **Profile Management** - Lihat informasi user yang sedang login
- **Booking History** - Riwayat semua booking yang pernah dilakukan
- **Statistics** - Total booking, pending, dan confirmed
- **Status Tracking** - Track status booking (Pending, Confirmed, Cancelled)
- **Payment Details** - Lihat metode pembayaran dan jumlah yang dibayar

### 🏝️ Fitur Website
- **Responsive Design** - Mobile-first design dengan Tailwind CSS
- **Hero Section** - Landing page yang menarik dengan CTA
- **Service Cards** - Tampilan layanan dengan hover effects
- **Beach Gallery** - Grid gallery 8 pantai terbaik Indonesia
- **FAQ Accordion** - Pertanyaan umum dengan animasi smooth
- **Booking Form** - Form booking terintegrasi dengan authentication
- **Loading Screen** - Professional loading animation
- **Scroll to Top** - Button untuk kembali ke atas
- **Toast Notifications** - Notifikasi sukses/error yang elegant
- **Smooth Animations** - AOS (Animate On Scroll) library

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (Vanilla)** - No framework, pure JS
- **Font Awesome** - Icon library
- **AOS Library** - Scroll animations
- **LocalStorage** - Data persistence

## 📁 Struktur Project

```
pantai-indonesia/
├── assets/
│   └── img/
│       ├── Hero.png
│       ├── hero-bg.jpg
│       ├── favicon-pantai.png
│       └── pantai1-8.jpeg/jpg
├── dist/
│   ├── css/
│   │   ├── style.css (deprecated - diganti Tailwind)
│   │   ├── auth.css (deprecated)
│   │   ├── dashboard.css (deprecated)
│   │   └── enhancements.css (deprecated)
│   └── js/
│       ├── script.js - Main website functionality
│       ├── auth.js - Authentication logic
│       ├── dashboard.js - Dashboard functionality
│       ├── payment.js - Payment selection logic
│       ├── payment-process.js - Payment processing
│       └── enhancements.js (deprecated)
├── index.html - Homepage
├── login.html - Login page
├── register.html - Register page
├── dashboard.html - User dashboard
├── payment.html - Payment method selection
├── payment-process.html - Payment instructions
├── payment-success.html - Payment success confirmation
└── README.md

```

## 🚀 Cara Menggunakan

### 1. Clone atau Download Project
```bash
git clone <repository-url>
cd pantai-indonesia
```

### 2. Buka dengan Live Server
- Gunakan VS Code dengan extension "Live Server"
- Atau buka langsung `index.html` di browser

### 3. Test Authentication
**Default Test Account:**
- Buat akun baru melalui halaman Register
- Atau gunakan akun yang sudah dibuat sebelumnya

### 4. Fitur yang Bisa Dicoba
1. **Homepage** - Jelajahi pantai-pantai
2. **Register** - Buat akun baru
3. **Login** - Masuk ke sistem
4. **Booking** - Isi form booking (harus login)
5. **Payment** - Pilih metode pembayaran
6. **Payment Process** - Lihat instruksi pembayaran
7. **Simulasi Payment** - Klik tombol simulasi pembayaran
8. **Success Page** - Lihat konfirmasi dengan confetti
9. **Dashboard** - Lihat riwayat booking dengan status payment

## 💾 Data Storage

Website ini menggunakan **localStorage** untuk menyimpan data:

```javascript
// Users data
localStorage.setItem('users', JSON.stringify([...]));

// Current session
localStorage.setItem('currentUser', JSON.stringify({...}));

// Bookings data
localStorage.setItem('bookings', JSON.stringify([...]));

// Pending booking (before payment)
localStorage.setItem('pendingBooking', JSON.stringify({...}));

// Pending payment
localStorage.setItem('pendingPayment', JSON.stringify({...}));
```

## 🎨 Tailwind CSS Configuration

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#4fc7fa',
        'primary-dark': '#3ab3e6',
        'primary-darker': '#2ba3d4',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    }
  }
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Security Notes

⚠️ **PENTING**: Website ini menggunakan localStorage untuk demo purposes. Untuk production:

1. **Gunakan Backend API** - Node.js, PHP, Python, dll
2. **Hash Password** - Jangan simpan plain text password
3. **JWT/Session** - Gunakan token authentication yang proper
4. **HTTPS** - Selalu gunakan HTTPS di production
5. **Input Validation** - Validasi di server-side juga

## 🚀 Deployment

### Untuk Production:
1. **Setup Backend API** untuk authentication dan data storage
2. **Database** - MySQL, PostgreSQL, atau MongoDB
3. **Hosting** - Vercel, Netlify, atau hosting lainnya
4. **Domain** - Custom domain untuk profesionalitas

### Quick Deploy (Static):
- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop folder ke Netlify
- **GitHub Pages**: Push ke repository dan enable Pages

## 📝 TODO / Future Improvements

- [ ] Backend API integration
- [ ] Real database (MySQL/PostgreSQL)
- [ ] **Payment Gateway Integration** (Midtrans/Xendit)
- [ ] **Real payment processing**
- [ ] **Email notifications** for booking & payment
- [ ] **SMS notifications**
- [ ] **Receipt PDF generation**
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Admin panel untuk manage bookings
- [ ] **Refund management**
- [ ] **Promo code system**
- [ ] Review & rating system
- [ ] Image upload untuk profile
- [ ] Multi-language support
- [ ] Dark mode toggle

## 👨‍💻 Developer

Dibuat dengan ❤️ menggunakan Tailwind CSS untuk styling yang modern dan maintainable.

## 📄 License

MIT License - Feel free to use for learning purposes

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Happy Coding! 🏖️**
