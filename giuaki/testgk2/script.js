// All functionality in one file
document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mainNav');
  mobileBtn && mobileBtn.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '12px';
    nav.style.background = 'white';
    nav.style.padding = '12px';
    nav.style.position = 'absolute';
    nav.style.right = '18px';
    nav.style.top = '66px';
    nav.style.borderRadius = '8px';
    nav.style.boxShadow = '0 12px 30px rgba(16,24,32,0.08)';
  });

  // Modal elements
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupModal');
  const forgotPasswordModal = document.getElementById('forgotPasswordModal');
  const closeBtns = document.querySelectorAll('.close');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const forgotPasswordForm = document.getElementById('forgotPasswordForm');

  // Modal open functions
  loginBtn && loginBtn.addEventListener('click', () => openModal(loginModal));
  signupBtn && signupBtn.addEventListener('click', () => openModal(signupModal));

  // Modal close functions
  closeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const modal = this.closest('.modal');
      closeModal(modal);
    });
  });

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      closeModal(e.target);
    }
  });

  // Modal switching
  document.querySelector('.signup-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchModal(loginModal, signupModal);
  });

  document.querySelector('.login-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchModal(signupModal, loginModal);
  });

  document.querySelector('.forgot-password')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchModal(loginModal, forgotPasswordModal);
  });

  document.querySelector('.back-to-login')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchModal(forgotPasswordModal, loginModal);
  });

  // Form submissions
  loginForm && loginForm.addEventListener('submit', handleLogin);
  signupForm && signupForm.addEventListener('submit', handleSignup);
  forgotPasswordForm && forgotPasswordForm.addEventListener('submit', handleForgotPassword);

  // Get Started button
  document.getElementById('getStartedBtn')?.addEventListener('click', () => {
    alert('Bạn đã chọn Bắt đầu học :))');
  });

  // Counter animation
  initCounters();

  // Fade in animation
  initFadeAnimation();

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-inner') && window.innerWidth <= 980) {
      nav.style.display = 'none';
    }
  });

  // Helper functions
  function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }

  function switchModal(fromModal, toModal) {
    closeModal(fromModal);
    openModal(toModal);
  }

  function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username && password) {
      alert(`Đăng nhập thành công!\nTài khoản: ${username}`);
      closeModal(loginModal);
      loginForm.reset();
    } else {
      alert('Vui lòng điền đầy đủ thông tin!');
    }
  }

  function handleSignup(e) {
    e.preventDefault();
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const username = document.getElementById('new-username').value;
    const password = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (!fullname || !email || !username || !password || !confirmPassword) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }
    
    if (password !== confirmPassword) {
      alert('Mật khẩu xác nhận không khớp!');
      return;
    }
    
    if (password.length < 6) {
      alert('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }
    
    alert(`Đăng ký thành công!\nHọ tên: ${fullname}\nEmail: ${email}\nTài khoản: ${username}`);
    closeModal(signupModal);
    signupForm.reset();
  }

  function handleForgotPassword(e) {
    e.preventDefault();
    const usernameEmail = document.getElementById('forgot-username-email').value;
    
    if (usernameEmail) {
      alert(`Yêu cầu đặt lại mật khẩu đã được gửi!\nChúng tôi đã gửi hướng dẫn đến: ${usernameEmail}`);
      closeModal(forgotPasswordModal);
      forgotPasswordForm.reset();
    } else {
      alert('Vui lòng nhập tên người dùng hoặc địa chỉ email!');
    }
  }

  function initCounters() {
    const counters = Array.from(document.querySelectorAll('[data-count]'));
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const to = parseInt(el.getAttribute('data-count'), 10) || 0;
          animateCount(el, to, 1300);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(c => obs.observe(c));
  }

  function animateCount(el, to, duration = 1500) {
    const start = 0;
    const startTime = performance.now();
    
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * (to - start) + start);
      
      if (el.getAttribute('data-count') === '10000') {
        el.textContent = '+' + value.toLocaleString();
      } else if (el.getAttribute('data-count') === '50000') {
        el.textContent = value.toLocaleString();
      } else {
        el.textContent = value.toLocaleString() + '+';
      }
      
      if (progress < 1) requestAnimationFrame(update);
      else {
        if (el.getAttribute('data-count') === '10000') {
          el.textContent = '+10000';
        } else if (el.getAttribute('data-count') === '50000') {
          el.textContent = '50,000';
        }
      }
    }
    requestAnimationFrame(update);
  }

  function initFadeAnimation() {
    const fadeEls = document.querySelectorAll('.feature-card, .build-text, .portrait-placeholder, .testimonial-inner, .glance-card, .hero-right');
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'transform 700ms ease, opacity 700ms ease';
          entry.target.style.transform = 'translateY(0)';
          entry.target.style.opacity = '1';
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    fadeEls.forEach(el => {
      el.style.transform = 'translateY(18px)';
      el.style.opacity = '0';
      fadeObserver.observe(el);
    });
  }
});