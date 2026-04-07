// Simple Node.js Backend for Payment Gateway Integration
// Install dependencies: npm install express cors midtrans-client dotenv

const express = require('express');
const cors = require('cors');
const midtransClient = require('midtrans-client');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Midtrans Configuration
const snap = new midtransClient.Snap({
  isProduction: false, // Set to true for production
  serverKey: process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-XXXXXXXXXXXXXXXX',
  clientKey: process.env.MIDTRANS_CLIENT_KEY || 'SB-Mid-client-XXXXXXXXXXXXXXXX'
});

// Create Payment Transaction
app.post('/api/payments/create', async (req, res) => {
  try {
    const { transaction_details, customer_details, item_details, enabled_payments } = req.body;

    // Validate required fields
    if (!transaction_details || !customer_details) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Create transaction parameter
    const parameter = {
      transaction_details,
      customer_details,
      item_details: item_details || [],
      enabled_payments: enabled_payments || ['gopay', 'shopeepay', 'qris', 'bca_va', 'bni_va', 'bri_va', 'echannel', 'credit_card']
    };

    // Create transaction with Midtrans
    const transaction = await snap.createTransaction(parameter);

    // Return snap token
    res.json({
      success: true,
      token: transaction.token,
      redirect_url: transaction.redirect_url,
      message: 'Transaction created successfully'
    });

  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create transaction'
    });
  }
});

// Midtrans Webhook/Notification Handler
app.post('/api/payments/notification', async (req, res) => {
  try {
    const notification = req.body;

    // Verify notification authenticity
    const statusResponse = await snap.transaction.notification(notification);

    const orderId = statusResponse.order_id;
    const transactionStatus = statusResponse.transaction_status;
    const fraudStatus = statusResponse.fraud_status;

    console.log(`Transaction notification received. Order ID: ${orderId}. Transaction status: ${transactionStatus}. Fraud status: ${fraudStatus}`);

    // Handle transaction status
    let bookingStatus = 'pending';

    if (transactionStatus == 'capture') {
      if (fraudStatus == 'accept') {
        bookingStatus = 'confirmed';
      }
    } else if (transactionStatus == 'settlement') {
      bookingStatus = 'confirmed';
    } else if (transactionStatus == 'cancel' || transactionStatus == 'deny' || transactionStatus == 'expire') {
      bookingStatus = 'cancelled';
    } else if (transactionStatus == 'pending') {
      bookingStatus = 'pending';
    }

    // TODO: Update booking status in database
    console.log(`Booking status should be updated to: ${bookingStatus}`);

    // TODO: Send email notification to customer

    res.json({
      success: true,
      message: 'Notification processed'
    });

  } catch (error) {
    console.error('Notification error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Check Transaction Status
app.get('/api/payments/status/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;

    const statusResponse = await snap.transaction.status(orderId);

    res.json({
      success: true,
      data: statusResponse
    });

  } catch (error) {
    console.error('Status check error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoint: http://localhost:${PORT}/api`);
  console.log(`💳 Midtrans mode: ${snap.isProduction ? 'PRODUCTION' : 'SANDBOX'}`);
});

module.exports = app;
