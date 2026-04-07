// Payment Process Module
class PaymentProcess {
  constructor() {
    this.paymentData = null;
    this.bookingData = null;
    this.countdownInterval = null;
    this.init();
  }

  init() {
    // Load payment data
    this.loadPaymentData();
    
    // Display payment instructions
    this.displayPaymentInstructions();
    
    // Display order summary
    this.displayOrderSummary();
    
    // Start countdown
    this.startCountdown();
  }

  loadPaymentData() {
    const pendingPayment = localStorage.getItem('pendingPayment');
    const pendingBooking = localStorage.getItem('pendingBooking');

    if (!pendingPayment || !pendingBooking) {
      alert('Data pembayaran tidak ditemukan!');
      window.location.href = 'dashboard.html';
      return;
    }

    this.paymentData = JSON.parse(pendingPayment);
    this.bookingData = JSON.parse(pendingBooking);
  }

  displayPaymentInstructions() {
    const method = this.paymentData.method;
    const methodNames = {
      'qris': 'QRIS',
      'gopay': 'GoPay',
      'ovo': 'OVO',
      'dana': 'DANA',
      'bca': 'BCA Virtual Account',
      'mandiri': 'Mandiri Virtual Account',
      'bni': 'BNI Virtual Account',
      'bri': 'BRI Virtual Account',
      'credit-card': 'Kartu Kredit/Debit'
    };

    document.getElementById('paymentMethodName').textContent = methodNames[method] || method;

    // Show appropriate section
    if (method === 'qris') {
      document.getElementById('qrisSection').classList.remove('hidden');
      this.setupQRISIcon();
    } else if (['bca', 'mandiri', 'bni', 'bri'].includes(method)) {
      document.getElementById('bankSection').classList.remove('hidden');
      this.setupBankTransfer(method);
    } else if (['gopay', 'ovo', 'dana'].includes(method)) {
      document.getElementById('ewalletSection').classList.remove('hidden');
      this.setupEWallet(method);
    }
  }

  setupQRISIcon() {
    const icon = document.getElementById('paymentIcon');
    icon.className = 'w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center';
    icon.innerHTML = '<i class="fa-solid fa-qrcode text-white text-2xl"></i>';
  }

  setupBankTransfer(bank) {
    const icon = document.getElementById('paymentIcon');
    const colors = {
      'bca': 'from-blue-600 to-blue-700',
      'mandiri': 'from-yellow-500 to-yellow-600',
      'bni': 'from-orange-500 to-orange-600',
      'bri': 'from-blue-700 to-blue-800'
    };

    icon.className = `w-16 h-16 bg-gradient-to-br ${colors[bank]} rounded-xl flex items-center justify-center`;
    icon.innerHTML = '<i class="fa-solid fa-building-columns text-white text-2xl"></i>';

    // Generate VA number (simulation)
    const vaNumber = this.generateVANumber(bank);
    document.getElementById('vaNumber').textContent = vaNumber;
    document.getElementById('bankAmount').textContent = this.formatCurrency(this.paymentData.amount);
  }

  setupEWallet(wallet) {
    const icon = document.getElementById('paymentIcon');
    const colors = {
      'gopay': 'from-green-500 to-green-600',
      'ovo': 'from-purple-600 to-purple-700',
      'dana': 'from-blue-500 to-blue-600'
    };

    icon.className = `w-16 h-16 bg-gradient-to-br ${colors[wallet]} rounded-xl flex items-center justify-center`;
    icon.innerHTML = '<i class="fa-solid fa-wallet text-white text-2xl"></i>';
  }

  generateVANumber(bank) {
    const prefixes = {
      'bca': '8808',
      'mandiri': '8900',
      'bni': '8810',
      'bri': '8820'
    };

    const prefix = prefixes[bank];
    const random = Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0');
    
    return `${prefix} ${random.slice(0, 4)} ${random.slice(4, 8)} ${random.slice(8, 12)}`;
  }

  displayOrderSummary() {
    document.getElementById('orderPantai').textContent = this.bookingData.pantai;
    document.getElementById('orderTanggal').textContent = this.formatDate(this.bookingData.tanggal);
    document.getElementById('orderJumlah').textContent = `${this.bookingData.jumlah} orang`;
    document.getElementById('orderTotal').textContent = this.formatCurrency(this.paymentData.amount);
  }

  startCountdown() {
    const expiresAt = new Date(this.paymentData.expiresAt);
    
    this.countdownInterval = setInterval(() => {
      const now = new Date();
      const diff = expiresAt - now;

      if (diff <= 0) {
        clearInterval(this.countdownInterval);
        this.handleExpired();
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById('countdown').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
  }

  handleExpired() {
    alert('Waktu pembayaran telah habis. Pesanan dibatalkan.');
    
    // Clear pending data
    localStorage.removeItem('pendingPayment');
    localStorage.removeItem('pendingBooking');
    
    window.location.href = 'dashboard.html';
  }

  formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  }

  formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  }
}

// Copy VA Number
function copyVA() {
  const vaNumber = document.getElementById('vaNumber').textContent;
  const cleanVA = vaNumber.replace(/\s/g, '');
  
  navigator.clipboard.writeText(cleanVA).then(() => {
    showToast('Nomor VA berhasil disalin!', 'success');
  });
}

// Simulate Payment Success
function simulatePayment() {
  if (!confirm('Simulasi pembayaran berhasil?')) return;

  const pendingPayment = JSON.parse(localStorage.getItem('pendingPayment'));
  const pendingBooking = JSON.parse(localStorage.getItem('pendingBooking'));
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  // Update booking status
  pendingBooking.status = 'confirmed';
  pendingBooking.paymentMethod = pendingPayment.method;
  pendingBooking.paymentAmount = pendingPayment.amount;
  pendingBooking.paidAt = new Date().toISOString();

  // Save to bookings
  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  bookings.push(pendingBooking);
  localStorage.setItem('bookings', JSON.stringify(bookings));

  // Clear pending data
  localStorage.removeItem('pendingPayment');
  localStorage.removeItem('pendingBooking');

  // Show success and redirect
  showToast('Pembayaran berhasil! Redirecting...', 'success');
  
  setTimeout(() => {
    window.location.href = 'payment-success.html?bookingId=' + pendingBooking.id;
  }, 1500);
}

// Toast Notification
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `fixed top-5 right-5 bg-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 z-[10000] transform translate-x-full transition-transform duration-300`;
  
  const iconMap = {
    success: { icon: 'fa-check-circle', color: 'text-green-500' },
    error: { icon: 'fa-exclamation-circle', color: 'text-red-500' },
    info: { icon: 'fa-info-circle', color: 'text-blue-500' }
  };
  
  const { icon, color } = iconMap[type] || iconMap.info;
  
  toast.innerHTML = `
    <i class="fa-solid ${icon} text-2xl ${color}"></i>
    <span class="text-gray-800 font-medium">${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
  }, 100);
  
  setTimeout(() => {
    toast.style.transform = 'translateX(400px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new PaymentProcess();
});
