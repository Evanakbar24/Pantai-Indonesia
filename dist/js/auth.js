// Authentication Module
class AuthManager {
  constructor() {
    this.init();
  }

  init() {
    // Create demo user if no users exist
    this.createDemoUser();
    
    // Password toggle functionality
    this.setupPasswordToggle();

    // Check which page we're on
    const currentPage = window.location.pathname;

    if (currentPage.includes('login.html')) {
      this.setupLogin();
    } else if (currentPage.includes('register.html')) {
      this.setupRegister();
    }
  }

  createDemoUser() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Always ensure demo user exists
    const demoExists = users.find(u => u.email === 'demo@pantai.com');
    
    if (!demoExists) {
      const demoUser = {
        id: '1',
        name: 'Demo User',
        email: 'demo@pantai.com',
        password: 'demo123',
        createdAt: new Date().toISOString()
      };
      
      users.push(demoUser);
      localStorage.setItem('users', JSON.stringify(users));
      console.log('✅ Demo user created successfully!');
      console.log('📧 Email: demo@pantai.com');
      console.log('🔑 Password: demo123');
    } else {
      console.log('✅ Demo user already exists');
    }
  }

  setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
      button.addEventListener('click', function() {
        const parent = this.parentElement;
        const input = parent.querySelector('input[type="password"], input[type="text"]');
        
        if (input) {
          const type = input.type === 'password' ? 'text' : 'password';
          input.type = type;
          
          this.classList.toggle('fa-eye');
          this.classList.toggle('fa-eye-slash');
        }
      });
    });
  }

  setupLogin() {
    const form = document.getElementById('loginForm');
    
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleLogin();
      });
    }
  }

  setupRegister() {
    const form = document.getElementById('registerForm');
    
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleRegister();
      });
    }
  }

  handleLogin() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (!emailInput || !passwordInput) {
      console.error('Form inputs not found!');
      return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    console.log('🔐 Login attempt:', { email, passwordLength: password.length });

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    console.log('👥 Total users in database:', users.length);
    console.log('📋 Users:', users.map(u => ({ email: u.email, name: u.name })));
    
    // Find user with exact match
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      console.log('✅ Login successful!', user.name);
      
      // Save current user session
      localStorage.setItem('currentUser', JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email
      }));

      // Show success message
      this.showSuccess('Login berhasil! Redirecting...');

      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    } else {
      console.log('❌ Login failed - user not found or password incorrect');
      this.showError('Email atau password salah! Coba: demo@pantai.com / demo123');
    }
  }

  handleRegister() {
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if (password !== confirmPassword) {
      this.showError('Password tidak cocok!');
      return;
    }

    if (password.length < 6) {
      this.showError('Password minimal 6 karakter!');
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.some(u => u.email === email)) {
      this.showError('Email sudah terdaftar!');
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: fullname,
      email: email,
      password: password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    console.log('✅ Registration successful!', newUser);

    // Show success message
    this.showSuccess('Registrasi berhasil! Redirecting...');

    // Redirect to login after 2 seconds
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  }

  showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
      errorDiv.textContent = message;
      errorDiv.classList.remove('hidden');

      setTimeout(() => {
        errorDiv.classList.add('hidden');
      }, 5000);
    }
  }

  showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    if (successDiv) {
      successDiv.textContent = message;
      successDiv.classList.remove('hidden');
      
      setTimeout(() => {
        successDiv.classList.add('hidden');
      }, 3000);
    } else {
      // If no success div, use error div with green styling
      const errorDiv = document.getElementById('errorMessage');
      if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden', 'bg-red-50', 'border-red-500', 'text-red-700');
        errorDiv.classList.add('bg-green-50', 'border-green-500', 'text-green-700');
        
        setTimeout(() => {
          errorDiv.classList.add('hidden');
          errorDiv.classList.remove('bg-green-50', 'border-green-500', 'text-green-700');
          errorDiv.classList.add('bg-red-50', 'border-red-500', 'text-red-700');
        }, 3000);
      }
    }
  }
}

// Initialize auth manager
document.addEventListener('DOMContentLoaded', () => {
  new AuthManager();
});
