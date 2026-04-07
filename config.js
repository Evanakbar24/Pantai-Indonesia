// Payment Gateway Configuration
const PAYMENT_CONFIG = {
  // Midtrans Configuration
  midtrans: {
    // SANDBOX (untuk testing)
    clientKey: 'SB-Mid-client-XXXXXXXXXXXXXXXX', // Ganti dengan Client Key dari Midtrans
    serverKey: 'SB-Mid-server-XXXXXXXXXXXXXXXX', // Ganti dengan Server Key dari Midtrans
    isProduction: false, // Set true untuk production
    
    // Production URLs
    snapUrl: 'https://app.sandbox.midtrans.com/snap/snap.js', // Sandbox
    // snapUrl: 'https://app.midtrans.com/snap/snap.js', // Production
  },

  // Alternative: Xendit Configuration
  xendit: {
    publicKey: 'xnd_public_XXXXXXXXXXXXXXXX',
    secretKey: 'xnd_XXXXXXXXXXXXXXXX',
    isProduction: false,
  },

  // Backend API URL (jika sudah ada backend)
  apiUrl: 'http://localhost:3000/api', // Ganti dengan URL backend Anda
  
  // Atau gunakan serverless function
  // apiUrl: 'https://your-domain.vercel.app/api',
};

// Export config
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PAYMENT_CONFIG;
}
