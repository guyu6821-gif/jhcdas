// ===== GLOBAL STATE =====
let realMessageValue = '';

// ===== CANVAS RAINY NIGHT SCENE =====
function drawRainyNightScene() {
  const canvas = document.getElementById('splash-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth || window.innerWidth;
  canvas.height = canvas.offsetHeight || window.innerHeight;

  const W = canvas.width;
  const H = canvas.height;

  // Dark night sky background
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#0a0a0a');
  skyGrad.addColorStop(0.4, '#0d1a0a');
  skyGrad.addColorStop(1, '#1a1400');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  // Trees on both sides (dark silhouettes)
  ctx.fillStyle = '#0a1408';
  // Left trees
  for (let i = 0; i < 5; i++) {
    const x = i * 40 - 20;
    const treeH = 200 + Math.random() * 100;
    ctx.fillRect(x, H * 0.2 - treeH, 30 + Math.random() * 20, treeH);
    // Foliage blob
    ctx.beginPath();
    ctx.arc(x + 20, H * 0.2 - treeH, 40 + Math.random() * 20, 0, Math.PI * 2);
    ctx.fill();
  }
  // Right trees
  for (let i = 0; i < 5; i++) {
    const x = W - i * 50 - 10;
    const treeH = 180 + Math.random() * 120;
    ctx.fillRect(x, H * 0.2 - treeH, 25 + Math.random() * 20, treeH);
    ctx.beginPath();
    ctx.arc(x + 12, H * 0.2 - treeH, 35 + Math.random() * 20, 0, Math.PI * 2);
    ctx.fill();
  }

  // Green foliage highlights
  ctx.fillStyle = 'rgba(30, 80, 20, 0.5)';
  ctx.beginPath();
  ctx.arc(W * 0.15, H * 0.15, 80, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.18, 70, 0, Math.PI * 2);
  ctx.fill();

  // Street lamp glow (warm golden)
  const lampX = W * 0.6;
  const lampY = H * 0.35;
  const glowRad = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY + 60, 220);
  glowRad.addColorStop(0, 'rgba(255, 220, 80, 0.9)');
  glowRad.addColorStop(0.2, 'rgba(255, 180, 40, 0.6)');
  glowRad.addColorStop(0.5, 'rgba(200, 140, 20, 0.25)');
  glowRad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glowRad;
  ctx.fillRect(0, 0, W, H);

  // Lamp post
  ctx.strokeStyle = '#888';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lampX, lampY);
  ctx.lineTo(lampX, H * 0.55);
  ctx.stroke();

  // Lamp head
  ctx.fillStyle = '#FFEE88';
  ctx.beginPath();
  ctx.ellipse(lampX, lampY, 8, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wet road
  const roadGrad = ctx.createLinearGradient(0, H * 0.45, 0, H);
  roadGrad.addColorStop(0, '#1a1a1a');
  roadGrad.addColorStop(0.3, '#222');
  roadGrad.addColorStop(1, '#111');
  ctx.fillStyle = roadGrad;

  // Road shape (perspective)
  ctx.beginPath();
  ctx.moveTo(W * 0.2, H * 0.48);
  ctx.lineTo(W * 0.8, H * 0.48);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // Road reflection (golden glow on wet road)
  const reflGrad = ctx.createRadialGradient(lampX, H * 0.7, 0, lampX, H * 0.7, 180);
  reflGrad.addColorStop(0, 'rgba(255, 200, 50, 0.5)');
  reflGrad.addColorStop(0.4, 'rgba(255, 160, 20, 0.2)');
  reflGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = reflGrad;
  ctx.fillRect(0, H * 0.45, W, H);

  // Rain drops
  ctx.strokeStyle = 'rgba(180, 200, 255, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 150; i++) {
    const rx = Math.random() * W;
    const ry = Math.random() * H;
    const len = 8 + Math.random() * 12;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 2, ry + len);
    ctx.stroke();
  }

  // Umbrella silhouette at top center
  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.arc(W * 0.5, -20, W * 0.45, 0, Math.PI);
  ctx.closePath();
  ctx.fill();

  // Umbrella edge highlight
  ctx.strokeStyle = 'rgba(80,80,80,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(W * 0.5, -20, W * 0.45, 0, Math.PI);
  ctx.stroke();
}

// ===== NAVIGATION FUNCTIONS =====
function goToAdmin() {
  window.location.href = '/admin';
}

function goToMessageForm() {
  const loginModal = document.getElementById('login-modal');
  const messageForm = document.getElementById('message-form');
  loginModal.classList.add('hidden');
  messageForm.classList.remove('hidden');
}

// ===== MESSAGE INPUT HANDLER =====
// Name field - normal visible text (first part = name)
// Password field - shows asterisks visually (second part = message)

function handleMessageInput(input) {
  const val = input.value;
  realMessageValue = val;
  
  // Replace with asterisks display
  const masked = '*'.repeat(val.length);
  input.value = masked;
  
  // Store real value
  document.getElementById('real-message').value = realMessageValue;
  
  // Enable/disable login button
  checkFormValid();
}

// Override the masked input to track cursor properly
(function() {
  let isHandling = false;
  
  document.addEventListener('DOMContentLoaded', function() {
    const msgField = document.getElementById('message-field');
    if (!msgField) return;
    
    // We use a different approach: intercept keydown events
    msgField.addEventListener('keydown', function(e) {
      if (isHandling) return;
      isHandling = true;
      
      setTimeout(() => { isHandling = false; }, 0);
      
      const cursorPos = this.selectionStart;
      const cursorEnd = this.selectionEnd;
      
      if (e.key === 'Backspace') {
        if (cursorPos !== cursorEnd) {
          // Selection - delete range
          realMessageValue = realMessageValue.substring(0, cursorPos) + realMessageValue.substring(cursorEnd);
        } else if (cursorPos > 0) {
          realMessageValue = realMessageValue.substring(0, cursorPos - 1) + realMessageValue.substring(cursorPos);
        }
        e.preventDefault();
        this.value = '*'.repeat(realMessageValue.length);
        const newPos = Math.max(0, cursorPos - (cursorPos !== cursorEnd ? 0 : 1));
        this.setSelectionRange(newPos, newPos);
        document.getElementById('real-message').value = realMessageValue;
        checkFormValid();
      } else if (e.key === 'Delete') {
        if (cursorPos !== cursorEnd) {
          realMessageValue = realMessageValue.substring(0, cursorPos) + realMessageValue.substring(cursorEnd);
        } else if (cursorPos < realMessageValue.length) {
          realMessageValue = realMessageValue.substring(0, cursorPos) + realMessageValue.substring(cursorPos + 1);
        }
        e.preventDefault();
        this.value = '*'.repeat(realMessageValue.length);
        this.setSelectionRange(cursorPos, cursorPos);
        document.getElementById('real-message').value = realMessageValue;
        checkFormValid();
      }
    });

    msgField.addEventListener('input', function(e) {
      // For typed characters - the keydown didn't prevent, so handle here
      const newMasked = this.value;
      const cursorPos = this.selectionStart;
      
      // Count how many * are in value
      const starCount = (newMasked.match(/\*/g) || []).length;
      const nonStarChars = newMasked.replace(/\*/g, '');
      
      if (nonStarChars.length > 0) {
        // Characters were typed - insert at cursor-1 position
        const insertPos = cursorPos - nonStarChars.length;
        const before = realMessageValue.substring(0, insertPos);
        const after = realMessageValue.substring(insertPos + (realMessageValue.length - starCount));
        realMessageValue = before + nonStarChars + after;
      } else {
        // Only stars remain
        realMessageValue = realMessageValue.substring(0, newMasked.length);
      }
      
      this.value = '*'.repeat(realMessageValue.length);
      this.setSelectionRange(cursorPos, cursorPos);
      document.getElementById('real-message').value = realMessageValue;
      checkFormValid();
    });
  });
})();

function checkFormValid() {
  const nameVal = document.getElementById('name-field') ? document.getElementById('name-field').value.trim() : '';
  const msgVal = realMessageValue.trim();
  const btn = document.getElementById('login-btn');
  if (nameVal && msgVal) {
    btn.classList.add('active');
    btn.disabled = false;
  } else {
    btn.classList.remove('active');
    btn.disabled = true;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const nameField = document.getElementById('name-field');
  if (nameField) {
    nameField.addEventListener('input', checkFormValid);
  }
});

// ===== SUBMIT MESSAGE =====
async function submitMessage(e) {
  e.preventDefault();
  
  const name = document.getElementById('name-field').value.trim();
  const message = realMessageValue.trim();
  
  if (!name || !message) return;
  
  const btn = document.getElementById('login-btn');
  btn.textContent = '...';
  btn.disabled = true;
  
  try {
    const response = await fetch('/api/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Show success
      document.getElementById('chat-form').classList.add('hidden');
      document.getElementById('success-msg').classList.remove('hidden');
      
      // Reset after 2 seconds
      setTimeout(() => {
        document.getElementById('name-field').value = '';
        document.getElementById('message-field').value = '';
        document.getElementById('real-message').value = '';
        realMessageValue = '';
        document.getElementById('chat-form').classList.remove('hidden');
        document.getElementById('success-msg').classList.add('hidden');
        btn.textContent = 'Log in';
        btn.classList.remove('active');
        btn.disabled = true;
      }, 2000);
    } else {
      btn.textContent = 'Log in';
      btn.classList.add('active');
      btn.disabled = false;
    }
  } catch (err) {
    console.error('Error:', err);
    btn.textContent = 'Log in';
    btn.classList.add('active');
    btn.disabled = false;
  }
}

// ===== INIT =====
window.addEventListener('load', function() {
  // Draw rainy night canvas
  drawRainyNightScene();
  
  // After 1 second, show login modal
  setTimeout(function() {
    const splash = document.getElementById('splash-screen');
    const login = document.getElementById('login-modal');
    
    splash.style.transition = 'opacity 0.3s ease';
    splash.style.opacity = '0';
    
    setTimeout(function() {
      splash.classList.add('hidden');
      login.classList.remove('hidden');
    }, 300);
  }, 1200);
});

// Handle resize for canvas
window.addEventListener('resize', function() {
  drawRainyNightScene();
});
