// Initialize AOS
AOS.init({
  duration: 800,
  offset: 100,
  once: true,
  easing: "ease-in-out",
});

// Check if user is logged in
function checkUserAuth() {
  const currentUser = localStorage.getItem('currentUser');
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const userNameNav = document.getElementById('userNameNav');

  if (currentUser) {
    const user = JSON.parse(currentUser);
    if (authButtons) authButtons.style.display = 'none';
    if (userMenu) {
      userMenu.style.display = 'flex';
      if (userNameNav) userNameNav.textContent = user.name;
    }
  } else {
    if (authButtons) authButtons.style.display = 'flex';
    if (userMenu) userMenu.style.display = 'none';
  }
}

// Call on page load
checkUserAuth();

// Mobile Menu Toggle
const menuBar = document.querySelector(".menu-bar");
const menuMobile = document.querySelector(".menu-mobile");

if (menuBar && menuMobile) {
  menuBar.addEventListener("click", () => {
    menuMobile.classList.toggle("active");
  });

  // Close menu when clicking a link
  const menuLinks = menuMobile.querySelectorAll("a");
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuMobile.classList.remove("active");
    });
  });
}

// Mobile Dropdown Toggle
const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
mobileDropdownToggles.forEach(toggle => {
  toggle.addEventListener('click', function() {
    this.classList.toggle('active');
    const content = this.nextElementSibling;
    content.classList.toggle('active');
    
    // Close other dropdowns
    mobileDropdownToggles.forEach(otherToggle => {
      if (otherToggle !== this) {
        otherToggle.classList.remove('active');
        otherToggle.nextElementSibling.classList.remove('active');
      }
    });
  });
});

// Navbar Background Change on Scroll
const navBar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navBar.classList.add("scrolled");
  } else {
    navBar.classList.remove("scrolled");
  }
  
  // Close mobile menu on scroll
  if (menuMobile) {
    menuMobile.classList.remove("active");
  }
});

// FAQ Section
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const pertanyaan = item.querySelector(".faq-pertanyaan");
  const jawaban = item.querySelector(".faq-jawaban");
  const icon = item.querySelector(".icon");

  pertanyaan.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    
    // Close all items
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");
      const otherJawaban = otherItem.querySelector(".faq-jawaban");
      const otherIcon = otherItem.querySelector(".icon");
      otherJawaban.style.maxHeight = "0";
      otherIcon.style.transform = "rotate(0deg)";
    });

    // Toggle current item
    if (!isActive) {
      item.classList.add("active");
      jawaban.style.maxHeight = jawaban.scrollHeight + "px";
      icon.style.transform = "rotate(45deg)";
    }
  });
});

// Loading Screen
window.addEventListener('load', () => {
  const loadingScreen = document.querySelector('.loading-screen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 800);
  }
});

// Scroll to Top Button
const scrollToTopBtn = document.querySelector('.scroll-to-top');

if (scrollToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.remove('opacity-0', 'invisible');
      scrollToTopBtn.classList.add('opacity-100', 'visible');
    } else {
      scrollToTopBtn.classList.add('opacity-0', 'invisible');
      scrollToTopBtn.classList.remove('opacity-100', 'visible');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Booking Form Handler
const bookingForm = document.querySelector('.booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Check if user is logged in
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
      showToast('Silakan login terlebih dahulu untuk melakukan booking!', 'error');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);
      return;
    }

    const user = JSON.parse(currentUser);
    
    // Get form data
    const formData = {
      id: Date.now().toString(),
      userId: user.id,
      nama: document.getElementById('nama').value,
      email: document.getElementById('email').value,
      telepon: document.getElementById('telepon').value,
      jumlah: document.getElementById('jumlah').value,
      pantai: document.getElementById('pantai').options[document.getElementById('pantai').selectedIndex].text,
      tanggal: document.getElementById('tanggal').value,
      pesan: document.getElementById('pesan').value,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Save as pending booking (not confirmed yet)
    localStorage.setItem('pendingBooking', JSON.stringify(formData));

    // Show success message
    showToast('Data booking berhasil! Lanjutkan ke pembayaran...', 'success');
    
    // Reset form
    bookingForm.reset();
    
    // Redirect to payment page
    setTimeout(() => {
      window.location.href = 'payment.html';
    }, 1500);
  });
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

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#!') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
