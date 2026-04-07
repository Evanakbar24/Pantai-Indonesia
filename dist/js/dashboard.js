// Dashboard Module
class Dashboard {
  constructor() {
    this.currentUser = null;
    this.bookings = [];
    this.init();
  }

  init() {
    // Check if user is logged in
    this.checkAuth();
    
    // Load user data
    this.loadUserData();
    
    // Load bookings
    this.loadBookings();
    
    // Setup logout
    this.setupLogout();
    
    // Display stats
    this.displayStats();
    
    // Display bookings
    this.displayBookings();
  }

  checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
      // Redirect to login if not authenticated
      window.location.href = 'login.html';
      return;
    }
    
    this.currentUser = JSON.parse(currentUser);
  }

  loadUserData() {
    if (this.currentUser) {
      document.getElementById('userName').textContent = this.currentUser.name;
      document.getElementById('welcomeName').textContent = this.currentUser.name;
    }
  }

  loadBookings() {
    // Get all bookings from localStorage
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Filter bookings for current user
    this.bookings = allBookings.filter(b => b.userId === this.currentUser.id);
  }

  displayStats() {
    const total = this.bookings.length;
    const pending = this.bookings.filter(b => b.status === 'pending').length;
    const confirmed = this.bookings.filter(b => b.status === 'confirmed').length;

    document.getElementById('totalBookings').textContent = total;
    document.getElementById('pendingBookings').textContent = pending;
    document.getElementById('confirmedBookings').textContent = confirmed;
  }

  displayBookings() {
    const bookingsList = document.getElementById('bookingsList');
    
    if (this.bookings.length === 0) {
      bookingsList.innerHTML = `
        <div class="text-center py-16">
          <i class="fa-solid fa-inbox text-6xl text-gray-300 mb-4"></i>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Belum Ada Booking</h3>
          <p class="text-gray-600">Mulai petualangan Anda dengan booking pantai favorit</p>
        </div>
      `;
      return;
    }

    // Sort bookings by date (newest first)
    const sortedBookings = this.bookings.sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );

    const statusColors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };

    bookingsList.innerHTML = sortedBookings.map(booking => `
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 bg-gray-50 rounded-xl border-l-4 border-primary hover:bg-blue-50 hover:translate-x-1 transition-all">
        <div class="flex-1">
          <h4 class="text-lg font-semibold text-gray-800 mb-2">
            <i class="fa-solid fa-umbrella-beach text-primary mr-2"></i> ${booking.pantai}
          </h4>
          <div class="space-y-1 text-sm text-gray-600">
            <p><i class="fa-solid fa-calendar w-5"></i> ${this.formatDate(booking.tanggal)}</p>
            <p><i class="fa-solid fa-users w-5"></i> ${booking.jumlah} orang</p>
            <p><i class="fa-solid fa-clock w-5"></i> Dibuat: ${this.formatDateTime(booking.createdAt)}</p>
          </div>
        </div>
        <div class="px-4 py-2 rounded-full text-sm font-semibold ${statusColors[booking.status]}">
          ${this.getStatusText(booking.status)}
        </div>
      </div>
    `).join('');
  }

  formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  }

  formatDateTime(dateString) {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  }

  getStatusText(status) {
    const statusMap = {
      'pending': 'Menunggu Konfirmasi',
      'confirmed': 'Terkonfirmasi',
      'cancelled': 'Dibatalkan'
    };
    return statusMap[status] || status;
  }

  setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    logoutBtn.addEventListener('click', () => {
      if (confirm('Yakin ingin logout?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
      }
    });
  }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
  new Dashboard();
});
