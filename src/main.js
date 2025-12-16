import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // --- Animation Logic ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elements = document.querySelectorAll('.feature-card, .product-card, .client-pill, .hero-content, .hero-image');
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  const style = document.createElement('style');
  style.innerHTML = `
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  // --- Auth & Editable Logic ---
  const loginBtn = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeModal = document.querySelector('.close-modal');
  const loginForm = document.getElementById('loginForm');
  const appContainer = document.getElementById('app');
  let isLoggedIn = false;

  // Toggle Login/Logout
  loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (isLoggedIn) {
      logout();
    } else {
      loginModal.classList.add('show');
    }
  });

  // Close Modal
  closeModal.addEventListener('click', () => {
    loginModal.classList.remove('show');
  });

  window.addEventListener('click', (e) => {
    if (e.target == loginModal) {
      loginModal.classList.remove('show');
    }
  });

  // Handle Login Form Submit
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'lore' && pass === 'lore') {
      login();
      loginModal.classList.remove('show');
      // Reset form
      document.getElementById('username').value = '';
      document.getElementById('password').value = '';
    } else {
      alert('Usuario o contraseña incorrectos.');
    }
  });

  function login() {
    isLoggedIn = true;
    enableEditMode(true);
    loginBtn.textContent = "Cerrar Sesión";
    loginBtn.style.color = "#ef4444"; // Red color to indicate logout action
    alert('¡Modo Edición Activado! Ahora puedes editar los textos.');
  }

  function logout() {
    isLoggedIn = false;
    enableEditMode(false);
    loginBtn.textContent = "Login";
    loginBtn.style.color = ""; // Reset color
    alert('Sesión Cerrada. Modo edición desactivado.');
  }

  function enableEditMode(enable) {
    if (enable) {
      appContainer.classList.add('editable-active');
    } else {
      appContainer.classList.remove('editable-active');
    }

    // Select all potentially editable elements
    const textElements = document.querySelectorAll('h1, h2, h3, p, span, li, a.btn-primary, a.btn-outline');

    textElements.forEach(el => {
      // Avoid modifying the login button itself or icons if possible
      if (el === loginBtn || el.classList.contains('bx')) return;

      if (el.childNodes.length > 0) {
        el.contentEditable = enable ? "true" : "false";
      }
    });
  }
});
