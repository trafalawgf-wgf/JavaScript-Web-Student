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
// ==================== AI CHAT KHÔNG CẦN API KEY ====================

document.addEventListener('DOMContentLoaded', function() {
  // Thêm class và event cho feature card đầu tiên
  const firstFeatureCard = document.querySelector('.feature-card');
  if (firstFeatureCard) {
    firstFeatureCard.classList.add('chat-feature');
    firstFeatureCard.style.cursor = 'pointer';
    firstFeatureCard.addEventListener('click', openAIChat);
  }

  initAIChat();
});

function openAIChat() {
  const chatModal = document.getElementById('aiChatModal');
  if (chatModal) {
    chatModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.getElementById('chatInput')?.focus();
  }
}

function initAIChat() {
  const chatModal = document.getElementById('aiChatModal');
  const closeChat = document.getElementById('closeChat');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const sendMessage = document.getElementById('sendMessage');
  const suggestionBtns = document.querySelectorAll('.suggestion-btn');

  // Ẩn phần cấu hình API Key
  const apiKeySection = document.querySelector('.api-key-input');
  if (apiKeySection) {
    apiKeySection.style.display = 'none';
  }

  // Cập nhật trạng thái API
  updateApiStatus('ready');

  closeChat?.addEventListener('click', () => {
    chatModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  });

  window.addEventListener('click', (e) => {
    if (e.target === chatModal) {
      chatModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });

  sendMessage?.addEventListener('click', sendUserMessage);

  chatInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendUserMessage();
    }
  });

  suggestionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const question = btn.getAttribute('data-question');
      if (chatInput) {
        chatInput.value = question;
        sendUserMessage();
      }
    });
  });

  async function sendUserMessage() {
    const message = chatInput?.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    if (chatInput) chatInput.value = '';

    showTypingIndicator();

    try {
      const aiResponse = await getAIResponse(message);
      removeTypingIndicator();
      addMessage(aiResponse, 'ai');
    } catch (error) {
      removeTypingIndicator();
      addMessage('Xin lỗi, hiện tại tôi không thể trả lời. Vui lòng thử lại sau.', 'ai');
      console.error('AI Chat Error:', error);
    }
  }

  function addMessage(text, sender) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const time = new Date().toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    messageDiv.innerHTML = `
      <div class="message-avatar">${sender === 'user' ? '👤' : '🤖'}</div>
      <div class="message-content">
        <p>${text}</p>
        <span class="message-time">${time}</span>
      </div>
    `;

    chatMessages.appendChild(messageDiv);
    scrollToBottom();
  }

  function showTypingIndicator() {
    if (!chatMessages) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
      <div class="message-avatar">🤖</div>
      <div class="message-content">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;

    chatMessages.appendChild(typingDiv);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }

  function scrollToBottom() {
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }

  async function getAIResponse(userMessage) {
    // Sử dụng proxy server miễn phí
    try {
      const response = await fetch('https://api.openai-proxy.org/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'Bạn là một trợ lý AI học tập chuyên nghiệp, nhiệt tình và hữu ích. Hãy trả lời các câu hỏi về học tập, giáo dục, phương pháp học tập, kỹ năng học tập. Luôn trả lời bằng tiếng Việt một cách tự nhiên và thân thiện.'
            },
            {
              role: 'user',
              content: userMessage
            }
          ],
          max_tokens: 500,
          temperature: 0.7
        })
      });

      if (response.ok) {
        const data = await response.json();
        return data.choices[0]?.message?.content || 'Xin lỗi, tôi không thể tạo câu trả lời ngay lúc này.';
      } else {
        // Fallback: Sử dụng dịch vụ proxy khác
        return await getAIFallbackResponse(userMessage);
      }
    } catch (error) {
      // Fallback cuối cùng: Sử dụng responses có sẵn
      return getFallbackResponse(userMessage);
    }
  }

  async function getAIFallbackResponse(userMessage) {
    // Thử sử dụng proxy khác
    try {
      const response = await fetch('https://chatgpt-api.shn.hk/v1/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'Bạn là trợ lý học tập. Trả lời bằng tiếng Việt.'
            },
            {
              role: 'user',
              content: userMessage
            }
          ]
        })
      });

      if (response.ok) {
        const data = await response.json();
        return data.choices[0]?.message?.content || 'Xin lỗi, tôi không thể trả lời ngay lúc này.';
      }
      throw new Error('Fallback failed');
    } catch (error) {
      throw error;
    }
  }

  function getFallbackResponse(userMessage) {
    // Responses thông minh có sẵn
    const responses = {
      'học': `Để học hiệu quả, hãy thử:\n\n📚 **Phương pháp Pomodoro**: Học 25 phút, nghỉ 5 phút\n🎯 **Đặt mục tiêu rõ ràng**: Biết chính xác bạn muốn đạt được gì\n📝 **Ghi chú thông minh**: Sử dụng sơ đồ tư duy\n🔄 **Ôn tập định kỳ**: Ôn lại sau 1 ngày, 1 tuần, 1 tháng\n💤 **Ngủ đủ giấc**: Giấc ngủ giúp củng cố trí nhớ\n\nBạn muốn tìm hiểu sâu hơn về phương pháp nào? 😊`,

      'toán': `Học toán hiệu quả cần:\n\n🔢 **Nắm vững căn bản**: Hiểu rõ lý thuyết trước khi làm bài\n✏️ **Luyện tập thường xuyên**: Làm nhiều dạng bài khác nhau\n📖 **Học từ sai lầm**: Ghi chú lại những lỗi hay mắc phải\n🎯 **Phân loại bài tập**: Nhận diện các dạng bài\n⏰ **Quản lý thời gian**: Luyện giải đề với thời gian thực\n\nBạn đang gặp khó khăn với phần nào của môn toán?`,

      'ghi nhớ': `Các kỹ thuật ghi nhớ hiệu quả:\n\n🧠 **Spaced Repetition**: Ôn tập theo khoảng cách thời gian\n🎨 **Visualization**: Tạo hình ảnh, sơ đồ tư duy\n🎵 **Mnemonics**: Sử dụng từ viết tắt, câu chuyện\n🔗 **Association**: Liên kết thông tin mới với cái đã biết\n📚 **Active Recall**: Tự kiểm tra thay vì đọc lại\n💬 **Teach Others**: Dạy lại người khác\n\nBạn muốn áp dụng kỹ thuật nào?`,

      'ôn thi': `Kế hoạch ôn thi hiệu quả:\n\n📅 **Lập lịch trình**: Chia nhỏ nội dung ôn tập\n🎯 **Xác định trọng tâm**: Tập trung vào phần quan trọng\n📝 **Luyện đề thực tế**: Làm đề thi các năm trước\n🔄 **Đánh giá tiến độ**: Kiểm tra sự tiến bộ hàng tuần\n💪 **Giữ sức khỏe**: Ngủ đủ, ăn uống lành mạnh\n😌 **Giảm căng thẳng**: Thiền, thể thao, nghe nhạc\n\nBạn đang ôn thi môn gì? Tôi có thể giúp gì thêm!`,

      'tập trung': `Cải thiện sự tập trung:\n\n🚫 **Loại bỏ phiền nhiễu**: Tắt thông báo, tìm không gian yên tĩnh\n⏰ **Làm việc theo khung giờ**: Xác định thời gian học hiệu quả\n🎯 **Một việc một lúc**: Tránh đa nhiệm\n🔄 **Nghỉ ngơi hợp lý**: Nghỉ 5-10 phút mỗi 45 phút\n🏃 **Vận động**: Thể dục giúp tăng cường tập trung\n💧 **Uống đủ nước**: Não cần nước để hoạt động tốt\n\nBạn thường mất tập trung vào lúc nào?`,

      'default': `Cảm ơn câu hỏi của bạn! 🤖\n\nTôi là trợ lý AI học tập, có thể giúp bạn với:\n\n• Phương pháp học tập hiệu quả\n• Kế hoạch học tập cá nhân  \n• Mẹo ghi nhớ và tập trung\n• Hướng dẫn ôn thi\n• Giải đáp thắc mắc học tập\n\nHãy cho tôi biết cụ thể hơn về vấn đề bạn đang gặp phải! Tôi rất sẵn lòng hỗ trợ 😊`
    };

    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('học') || lowerMessage.includes('phương pháp')) {
      return responses['học'];
    } else if (lowerMessage.includes('toán') || lowerMessage.includes('tính')) {
      return responses['toán'];
    } else if (lowerMessage.includes('ghi nhớ') || lowerMessage.includes('nhớ')) {
      return responses['ghi nhớ'];
    } else if (lowerMessage.includes('ôn thi') || lowerMessage.includes('thi cử')) {
      return responses['ôn thi'];
    } else if (lowerMessage.includes('tập trung') || lowerMessage.includes('mất tập trung')) {
      return responses['tập trung'];
    } else {
      return responses['default'];
    }
  }

  function updateApiStatus(status) {
    const apiStatus = document.getElementById('apiStatus');
    const statusDot = apiStatus?.querySelector('.status-dot');
    
    if (apiStatus && statusDot) {
      if (status === 'ready') {
        apiStatus.classList.add('valid');
        statusDot.classList.add('valid');
        apiStatus.querySelector('span:last-child').textContent = 'Sẵn sàng chat';
      }
    }
  }
}