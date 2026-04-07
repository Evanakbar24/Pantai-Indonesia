// Payment Gateway Integration Module
class PaymentGateway {
  constructor() {
    this.config = PAYMENT_CONFIG;
    this.snapLoaded = false;
    this.init();
  }

  init() {
    // Load Midtrans Snap.js
    this.loadMidtransSnap();
  }

  loadMidtransSnap() {
    // Check if already loaded
    if (window.snap) {
      this.snapLoaded = true;
      return;
    }

    // Load Snap.js script
    const script = document.createElement('script');
    script.src = this.config.midtrans.snapUrl;
    script.setAttribute('data-client-key', this.config.midtrans.clientKey);
    script.onload = () => {
      this.snapLoaded = true;
      console.log('Midtrans Snap loaded successfully');
    };
    script.onerror = () => {
      console.error('Failed to load Midtrans Snap');
      this.showError('Gagal memuat payment gateway. Silakan refresh halaman.');
    };
    document.head.appendChild(script);
  }

  // Create transaction with Midtrans
  async createTransaction(bookingData, paymentData) {
    try {
      // Prepare transaction data
      const transactionData = {
        transaction_details: {
          order_id: `ORDER-${bookingData.id}`,
          gross_amount: paymentData.amount
        },
        customer_details: {
          first_name: bookingData.nama,
          email: bookingData.email,
          phone: bookingData.telepon
        },
        item_details: [
          {
            id: 'BEACH-TICKET',
            price: Math.floor(paymentData.amount / bookingData.jumlah),
            quantity: parseInt(bookingData.jumlah),
            name: bookingData.pantai
          }
        ],
        enabled_payments: this.getEnabledPayments(paymentData.method)
      };

      // Call backend API to get snap token
      const response = await this.callBackendAPI('/payments/create', transactionData);

      if (response.success && response.token) {
        return response.token;
      } else {
        throw new Error(response.message || 'Failed to create transaction');
      }
    } catch (error) {
      console.error('Create transaction error:', error);
      throw error;
    }
  }

  // Get enabled payment methods based on selection
  getEnabledPayments(method) {
    const paymentMethods = {
      'qris': ['gopay', 'shopeepay', 'qris'],
      'gopay': ['gopay'],
      'ovo': ['shopeepay'], // OVO via ShopeePay
      'dana': ['shopeepay'], // DANA via ShopeePay
      'bca': ['bca_va'],
      'mandiri': ['echannel'],
      'bni': ['bni_va'],
      'bri': ['bri_va'],
      'credit-card': ['credit_card']
    };

    return paymentMethods[method] || ['gopay', 'shopeepay', 'qris', 'bca_va', 'bni_va', 'bri_va', 'echannel'];
  }

  // Open Midtrans Snap payment page
  async openSnapPayment(snapToken, callbacks = {}) {
    if (!this.snapLoaded) {
      await this.waitForSnapLoad();
    }

    window.snap.pay(snapToken, {
      onSuccess: (result) => {
        console.log('Payment success:', result);
        if (callbacks.onSuccess) callbacks.onSuccess(result);
      },
      onPending: (result) => {
        console.log('Payment pending:', result);
        if (callbacks.onPending) callbacks.onPending(result);
      },
      onError: (result) => {
        console.error('Payment error:', result);
        if (callbacks.onError) callbacks.onError(result);
      },
      onClose: () => {
        console.log('Payment popup closed');
        if (callbacks.onClose) callbacks.onClose();
      }
    });
  }

  // Wait for Snap.js to load
  waitForSnapLoad() {
    return new Promise((resolve, reject) => {
      let attempts = 0;
      const maxAttempts = 50; // 5 seconds

      const checkSnap = setInterval(() => {
        attempts++;
        
        if (window.snap) {
          clearInterval(checkSnap);
          this.snapLoaded = true;
          resolve();
        } else if (attempts >= maxAttempts) {
          clearInterval(checkSnap);
          reject(new Error('Timeout waiting for Snap.js'));
        }
      }, 100);
    });
  }

  // Call backend API
  async callBackendAPI(endpoint, data) {
    try {
      const response = await fetch(`${this.config.apiUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API call error:', error);
      
      // Fallback: Use mock API for demo
      if (this.config.apiUrl.includes('localhost')) {
        console.warn('Backend not available, using mock response');
        return this.mockAPIResponse(endpoint, data);
      }
      
      throw error;
    }
  }

  // Mock API response for demo (when backend not available)
  mockAPIResponse(endpoint, data) {
    if (endpoint === '/payments/create') {
      // Generate mock snap token
      const mockToken = 'mock-snap-token-' + Date.now();
      
      console.log('Using MOCK payment (backend not available)');
      console.log('In production, this will call real Midtrans API');
      
      return {
        success: true,
        token: mockToken,
        message: 'Mock transaction created (demo mode)'
      };
    }

    return {
      success: false,
      message: 'Unknown endpoint'
    };
  }

  // Show error message
  showError(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-5 right-5 bg-red-500 text-white px-6 py-4 rounded-lg shadow-2xl z-[10000] animate-slide-in';
    toast.innerHTML = `
      <div class="flex items-center gap-3">
        <i class="fa-solid fa-exclamation-circle text-2xl"></i>
        <span class="font-medium">${message}</span>
      </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 5000);
  }

  // Show success message
  showSuccess(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-5 right-5 bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl z-[10000] animate-slide-in';
    toast.innerHTML = `
      <div class="flex items-center gap-3">
        <i class="fa-solid fa-check-circle text-2xl"></i>
        <span class="font-medium">${message}</span>
      </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PaymentGateway;
}
