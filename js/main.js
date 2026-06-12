// Global Academic Platform Script

// -------------------------------------------------------------
// Interactive Sound Synthesizer (Web Audio API)
// -------------------------------------------------------------
let audioCtx = null;

function playSound(type) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;
    
    if (type === 'click') {
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.06); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.12); // G5
      osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.28); // C6
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.2);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (err) {
    console.warn("Audio context not supported/initialized yet.");
  }
}

// -------------------------------------------------------------
// Confetti System
// -------------------------------------------------------------
function triggerConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#2563EB', '#3B82F6', '#EF4444', '#10B981', '#F59E0B'];
  const particles = Array.from({ length: 70 }, () => ({
    x: canvas.width / 2,
    y: canvas.height * 0.4,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 0.7) * 18 - 4,
    size: Math.random() * 8 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    rSpeed: (Math.random() - 0.5) * 8
  }));

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.45; // gravity
      p.vx *= 0.98;
      p.rotation += p.rSpeed;
      
      if (p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (alive) {
      requestAnimationFrame(update);
    } else {
      canvas.remove();
    }
  }

  update();
  playSound('success');
}

// -------------------------------------------------------------
// Global User Progress Metrics
// -------------------------------------------------------------
const STORAGE_KEY = 'academix_student_stats';
const DEFAULT_STATS = {
  xp: 450,
  streak: 3,
  level: 1,
  badges: ['explorer']
};

function getStudentStats() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATS));
    return DEFAULT_STATS;
  }
  return JSON.parse(data);
}

function updateStudentStats(updates) {
  const stats = getStudentStats();
  const next = { ...stats, ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  updateTopNavStats(next);
  return next;
}

function updateTopNavStats(stats) {
  const xpEl = document.getElementById('top-xp');
  const streakEl = document.getElementById('top-streak');
  if (xpEl) xpEl.textContent = `${stats.xp} XP`;
  if (streakEl) streakEl.textContent = `${stats.streak} Day Streak`;
}

// -------------------------------------------------------------
// Interactive UI Handlers
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggling
  const burger = document.getElementById('hamburger-toggle');
  const mobileNav = document.getElementById('mobile-dropdown');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isVisible = mobileNav.style.display === 'flex';
      mobileNav.style.display = isVisible ? 'none' : 'flex';
      playSound('click');
    });
  }

  // 2. FAQ Accordion Handler
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const parent = q.parentElement;
      const isActive = parent.classList.contains('active');
      
      // Close other FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const ans = item.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = null;
      });

      if (!isActive) {
        parent.classList.add('active');
        const answer = parent.querySelector('.faq-answer');
        if (answer) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
        playSound('click');
      }
    });
  });

  // 3. Button Sounds & Interaction Events
  document.querySelectorAll('.btn, .faq-question, .product-card').forEach(el => {
    el.addEventListener('click', () => {
      playSound('click');
    });
  });

  // 4. Initial Top Stats Loading
  const stats = getStudentStats();
  updateTopNavStats(stats);
});
