# 🔌 API Integration Guide

Panduan untuk mengintegrasikan website dengan backend API.

## 📋 Overview

Saat ini website menggunakan **localStorage** untuk menyimpan data. Untuk production, Anda perlu mengintegrasikan dengan backend API.

## 🗄️ Data Structure

### User Object
```javascript
{
  id: "1234567890",
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password", // Harus di-hash di backend
  createdAt: "2024-03-11T10:00:00.000Z"
}
```

### Booking Object
```javascript
{
  id: "1234567890",
  userId: "user_id_here",
  nama: "John Doe",
  email: "john@example.com",
  telepon: "08123456789",
  jumlah: 4,
  pantai: "Pantai Kuta, Bali",
  tanggal: "2024-04-15",
  pesan: "Optional message",
  status: "pending", // pending | confirmed | cancelled
  createdAt: "2024-03-11T10:00:00.000Z"
}
```

## 🔐 Authentication Endpoints

### 1. Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response Success (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "jwt_token_here"
  }
}
```

**Response Error (400):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "jwt_token_here"
  }
}
```

**Response Error (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### 3. Logout
```http
POST /api/auth/logout
Authorization: Bearer {token}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

## 📝 Booking Endpoints

### 1. Create Booking
```http
POST /api/bookings
Authorization: Bearer {token}
Content-Type: application/json

{
  "nama": "John Doe",
  "email": "john@example.com",
  "telepon": "08123456789",
  "jumlah": 4,
  "pantai": "Pantai Kuta, Bali",
  "tanggal": "2024-04-15",
  "pesan": "Optional message"
}
```

**Response Success (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "id": "booking_id",
    "userId": "user_id",
    "pantai": "Pantai Kuta, Bali",
    "tanggal": "2024-04-15",
    "status": "pending",
    "createdAt": "2024-03-11T10:00:00.000Z"
  }
}
```

### 2. Get User Bookings
```http
GET /api/bookings/user
Authorization: Bearer {token}
```

**Response Success (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "booking_id",
      "pantai": "Pantai Kuta, Bali",
      "tanggal": "2024-04-15",
      "jumlah": 4,
      "status": "pending",
      "createdAt": "2024-03-11T10:00:00.000Z"
    }
  ]
}
```

### 3. Get Booking by ID
```http
GET /api/bookings/:id
Authorization: Bearer {token}
```

**Response Success (200):**
```json
{
  "success": true,
  "data": {
    "id": "booking_id",
    "userId": "user_id",
    "nama": "John Doe",
    "email": "john@example.com",
    "telepon": "08123456789",
    "jumlah": 4,
    "pantai": "Pantai Kuta, Bali",
    "tanggal": "2024-04-15",
    "pesan": "Optional message",
    "status": "pending",
    "createdAt": "2024-03-11T10:00:00.000Z"
  }
}
```

### 4. Update Booking Status (Admin)
```http
PATCH /api/bookings/:id/status
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "status": "confirmed"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Booking status updated",
  "data": {
    "id": "booking_id",
    "status": "confirmed"
  }
}
```

### 5. Delete Booking
```http
DELETE /api/bookings/:id
Authorization: Bearer {token}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

## 🔧 Frontend Integration

### Update auth.js

```javascript
// Replace localStorage with API calls

async handleLogin() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('https://your-api.com/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (result.success) {
      // Save token and user data
      localStorage.setItem('token', result.data.token);
      localStorage.setItem('currentUser', JSON.stringify({
        id: result.data.id,
        name: result.data.name,
        email: result.data.email
      }));

      window.location.href = 'dashboard.html';
    } else {
      this.showError(result.message);
    }
  } catch (error) {
    this.showError('Network error. Please try again.');
  }
}
```

### Update dashboard.js

```javascript
async loadBookings() {
  const token = localStorage.getItem('token');
  
  try {
    const response = await fetch('https://your-api.com/api/bookings/user', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const result = await response.json();

    if (result.success) {
      this.bookings = result.data;
      this.displayBookings();
      this.displayStats();
    }
  } catch (error) {
    console.error('Error loading bookings:', error);
  }
}
```

## 🛡️ Security Best Practices

### 1. Password Hashing
```javascript
// Backend (Node.js example)
const bcrypt = require('bcrypt');

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Verify password
const isValid = await bcrypt.compare(password, hashedPassword);
```

### 2. JWT Token
```javascript
// Backend (Node.js example)
const jwt = require('jsonwebtoken');

// Generate token
const token = jwt.sign(
  { userId: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Verify token
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### 3. Input Validation
```javascript
// Backend validation example
const { body, validationResult } = require('express-validator');

router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').trim().notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process registration
});
```

## 🗃️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Bookings Table
```sql
CREATE TABLE bookings (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  nama VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telepon VARCHAR(20) NOT NULL,
  jumlah INT NOT NULL,
  pantai VARCHAR(255) NOT NULL,
  tanggal DATE NOT NULL,
  pesan TEXT,
  status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🚀 Backend Stack Recommendations

### Option 1: Node.js + Express
```bash
npm install express bcrypt jsonwebtoken mysql2 cors dotenv
```

### Option 2: PHP + Laravel
```bash
composer create-project laravel/laravel pantai-api
```

### Option 3: Python + FastAPI
```bash
pip install fastapi uvicorn sqlalchemy python-jose passlib
```

## 📦 Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=pantai_indonesia
DB_USER=root
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d

# API
API_PORT=3000
API_URL=http://localhost:3000

# CORS
CORS_ORIGIN=http://localhost:5500
```

## 🧪 Testing

### Test dengan Postman atau cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Bookings
curl -X GET http://localhost:3000/api/bookings/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📚 Additional Resources

- [JWT.io](https://jwt.io/) - JWT debugger
- [Postman](https://www.postman.com/) - API testing
- [Express.js](https://expressjs.com/) - Node.js framework
- [Laravel](https://laravel.com/) - PHP framework
- [FastAPI](https://fastapi.tiangolo.com/) - Python framework

---

**Happy Coding! 🚀**
