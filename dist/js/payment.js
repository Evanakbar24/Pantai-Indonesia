// Payment Module
class PaymentManager {
  constructor() {
    this.selectedMethod = null;
    this.bookingData = null;
    this.pricePerPerson = 150000;
    this.adminFee = 5000;
    this.taxRate = 0.1;
    this.init();
  }

  init() {
    // Check authentication
    this.checkAuth();
    
    // Load booking data
    this.loadBookingData();
    
    // Setup payment methods
    this.setupPaymentMethods();
    
    // Setup continue button
    this.setupContinueButton();
    
    // Calculate and display summary
    this.displaySummary();
  }

  checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
      window.location.href = 'login.html';
      return;
    }
  }

  loadBookingData() {
    // Get booking data from localStorage (set by booking form)
    const pendingBooking = localStorage.getItem('pendingBooking');
    
    if (!pendingBooking) {
      this.showError('Data booking tidak ditemukan. Silakan booking ulang.');
      setTimeout(() => {
        window.location.href = 'index.html#boking';
      }, 2000);
      return;
    }

    this.bookingData = JSON.parse(pendingBooking);
  }

  setupPaymentMethods() {
    const methods = document.querySelectorAll('.payment-method');
    
    methods.forEach(method => {
      method.addEventListener('click', () => {
        // Remove active class from all
        methods.forEach(m => m.classList.remove('active'));
        
        // Add active class to selected
        method.classList.add('active');
        
        // Store selected method
        this.selectedMethod = method.dataset.method;
        
        // Enable continue button
        this.enableContinueButton();
      });
    });
  }

  setupContinueButton() {
    const continueBtn = document.getElementById('continueBtn');
    
    continueBtn.addEventListener('click', () => {
      if (this.selectedMethod) {
        this.processPayment();
      }
    });
  }

  enableContinueButton() {
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.disabled = false;
    continueBtn.classList.remove('bg-gray-300', 'text-gray-500', 'cursor-not-allowed');
    continueBtn.classList.add('bg-gradient-to-r', 'from-primary', 'to-primary-dark', 'text-white', 'hover:-translate-y-1', 'hover:shadow-xl');
    continueBtn.textContent = 'Lanjutkan Pembayaran';
  }

  displaySummary() {
    if (!this.bookingData) return;

    const jumlah = parseInt(this.bookingData.jumlah);
    const subtotal = jumlah * this.pricePerPerson;
    const pajak = subtotal * this.taxRate;
    const total = subtotal + this.adminFee + pajak;

    // Display booking details
    document.getElementById('summaryPantai').textContent = this.bookingData.pantai;
    document.getElementById('summaryTanggal').textContent = this.formatDate(this.bookingData.tanggal);
    document.getElementById('summaryJumlah').textContent = `${jumlah} orang`;
    
    // Display prices
    document.getElementById('summarySubtotal').textContent = this.formatCurrency(subtotal);
    document.getElementById('summaryPajak').textContent = this.formatCurrency(pajak);
    document.getElementById('summaryTotal').textContent = this.formatCurrency(total);

    // Store total for payment process
    this.totalAmount = total;
  }

  async processPayment() {
    // Show loading
    const continueBtn = document.getElementById('continueBtn');
    const originalText = continueBtn.innerHTML;
    continueBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Memproses...';
    continueBtn.disabled = true;

    try {
      // Save payment data
      const paymentData = {
        bookingId: this.bookingData.id,
        method: this.selectedMethod,
        amount: this.totalAmount,
        status: 'pending',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };

      // Store payment data
      localStorage.setItem('pendingPayment', JSON.stringify(paymentData));

      // Check if using real payment gateway
      if (window.PaymentGateway && PAYMENT_CONFIG.midtrans.clientKey !== 'SB-Mid-client-XXXXXXXXXXXXXXXX') {
        // Use real Midtrans payment
        await this.processWithMidtrans(paymentData);
      } else {
        // Use demo payment flow
        console.log('Using demo payment flow (configure Midtrans for real payment)');
        window.location.href = 'payment-process.html';
      }
    } catch (error) {
      console.error('Payment process error:', error);
      this.showError('Terjadi kesalahan. Silakan coba lagi.');
      continueBtn.innerHTML = originalText;
      continueBtn.disabled = false;
    }
  }

  async processWithMidtrans(paymentData) {
    try {
      const gateway = new PaymentGateway();
      
      // Create transaction and get snap token
      const snapToken = await gateway.createTransaction(this.bookingData, paymentData);

      // Open Midtrans Snap payment page
      await gateway.openSnapPayment(snapToken, {
        onSuccess: (result) => {
          console.log('Payment success:', result);
          this.handlePaymentSuccess(result);
        },
        onPending: (result) => {
          console.log('Payment pending:', result);
          this.handlePaymentPending(result);
        },
        onError: (result) => {
          console.error('Payment error:', result);
          this.showError('Pembayaran gagal. Silakan coba lagi.');
        },
        onClose: () => {
          console.log('Payment closed');
          // User closed the payment popup
        }
      });
    } catch (error) {
      console.error('Midtrans payment error:', error);
      // Fallback to demo flow
      window.location.href = 'payment-process.html';
    }
  }

  handlePaymentSuccess(result) {
    // Update booking status
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    this.bookingData.status = 'confirmed';
    this.bookingData.paymentMethod = this.selectedMethod;
    this.bookingData.paymentAmount = this.totalAmount;
    this.bookingData.paidAt = new Date().toISOString();
    this.bookingData.transactionId = result.transaction_id;
    
    bookings.push(this.bookingData);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    // Clear pending data
    localStorage.removeItem('pendingBooking');
    localStorage.removeItem('pendingPayment');

    // Redirect to success page
    window.location.href = 'payment-success.html?bookingId=' + this.bookingData.id;
  }

  handlePaymentPending(result) {
    // Payment is pending (e.g., bank transfer)
    window.location.href = 'payment-process.html';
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

  showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    if (errorDiv && errorText) {
      errorText.textContent = message;
      errorDiv.classList.remove('hidden');

      setTimeout(() => {
        errorDiv.classList.add('hidden');
      }, 5000);
    }
  }
}

// Initialize payment manager
document.addEventListener('DOMContentLoaded', () => {
  new PaymentManager();
});
