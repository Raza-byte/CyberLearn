/* ==========================================
   CYBERLEARN — HOME PAGE LOGIC
   ========================================== */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// ---- Typed text animation ----
const words = ['Cyber Defense', 'Ethical Hacking', 'Network Security', 'Threat Analysis', 'Cryptography'];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typedEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }
  let delay = isDeleting ? 60 : 110;
  if (!isDeleting && charIndex === currentWord.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  }
  setTimeout(type, delay);
}
type();

// ---- Animated stat counters ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  let current = 0;
  const increment = Math.ceil(target / 40);
  const interval = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(interval); }
    el.textContent = current;
  }, 40);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number').forEach(animateCounter);
      statObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statObserver.observe(statsEl);

// ---- Scroll animate-in ----
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('animate-in'), i * 80);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.domain-card, .path-step').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  fadeObserver.observe(el);
});

// ---- Attack Showcase mini canvas ----
const attackData = {
  phishing: {
    name: 'Phishing Attack',
    desc: 'A social engineering attack where attackers impersonate legitimate entities to trick victims into revealing sensitive information like passwords, credit card numbers, or personal data.',
    severity: 'critical',
    score: '9.1/10',
    vector: 'Email / Social Engineering',
    impact: 'Data Theft, Account Takeover',
    draw: drawPhishing
  },
  ransomware: {
    name: 'Ransomware',
    desc: 'Malicious software that encrypts victim files and demands payment for the decryption key. Modern variants exfiltrate data before encryption for double extortion.',
    severity: 'critical',
    score: '9.8/10',
    vector: 'Email Attachment / Drive-by',
    impact: 'Data Loss, Financial Damage',
    draw: drawRansomware
  },
  ddos: {
    name: 'DDoS Attack',
    desc: 'Distributed Denial of Service — overwhelming a target server with massive traffic from multiple infected machines (botnet) to make services unavailable.',
    severity: 'high',
    score: '8.2/10',
    vector: 'Network / Botnet',
    impact: 'Service Downtime, Revenue Loss',
    draw: drawDDoS
  },
  mitm: {
    name: 'Man-in-the-Middle',
    desc: 'An attacker secretly intercepts and relays communications between two parties who believe they are directly communicating with each other, enabling eavesdropping or data modification.',
    severity: 'high',
    score: '8.8/10',
    vector: 'Network / ARP Spoofing',
    impact: 'Data Interception, Session Hijacking',
    draw: drawMITM
  },
  sqli: {
    name: 'SQL Injection',
    desc: 'An injection attack where malicious SQL statements are inserted into entry fields, allowing attackers to manipulate databases, bypass authentication, or exfiltrate data.',
    severity: 'critical',
    score: '9.4/10',
    vector: 'Web Application Input',
    impact: 'Data Breach, Authentication Bypass',
    draw: drawSQLi
  }
};

let currentAttack = 'phishing';
let animFrameId = null;

function updateAttackDisplay(key) {
  const data = attackData[key];
  if (!data) return;
  currentAttack = key;

  document.getElementById('attack-name').textContent = data.name;
  document.getElementById('attack-desc').textContent = data.desc;
  document.getElementById('attack-vector').textContent = data.vector;
  document.getElementById('attack-impact').textContent = data.impact;

  const badge = document.querySelector('.severity-badge');
  badge.className = 'severity-badge ' + data.severity;
  badge.textContent = data.severity.toUpperCase();
  document.querySelector('.severity-score').textContent = 'Severity: ' + data.score;

  startAttackCanvas(key);
}

function startAttackCanvas(key) {
  const canvas = document.getElementById('attack-canvas');
  if (!canvas) return;
  if (animFrameId) cancelAnimationFrame(animFrameId);
  attackData[key].draw(canvas);
}

// ---- Mini attack canvas drawings ----
function drawPhishing(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(5, 10, 20, 0.95)';
    ctx.fillRect(0, 0, W, H);

    // Email envelope (attacker side)
    const attackerX = 60, victimX = W - 60;
    const midY = H / 2;

    // Draw attacker node
    drawNode(ctx, attackerX, midY - 40, '👤', '#ff3860', 'Attacker');
    // Draw victim node
    drawNode(ctx, victimX, midY - 40, '👤', '#00d4ff', 'Victim');

    // Animated email flying across
    const progress = (Math.sin(t * 0.04) + 1) / 2;
    const emailX = attackerX + (victimX - attackerX) * progress;
    const emailY = midY - 40 - Math.sin(progress * Math.PI) * 50;

    // Email icon
    ctx.font = '22px serif';
    ctx.textAlign = 'center';
    ctx.fillText('✉️', emailX, emailY);

    // FAKE label
    if (progress > 0.3 && progress < 0.9) {
      ctx.save();
      ctx.fillStyle = '#ff3860';
      ctx.font = 'bold 9px JetBrains Mono, monospace';
      ctx.fillText('SPOOFED', emailX, emailY - 16);
      ctx.restore();
    }

    // Trail
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 56, 96, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(attackerX, midY - 40);
    ctx.lineTo(victimX, midY - 40);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Server impersonated
    drawBox(ctx, W/2 - 40, H - 60, 80, 30, '#7c3aed', 'bank.com (FAKE)');

    t++;
    animFrameId = requestAnimationFrame(frame);
  }
  frame();
}

function drawRansomware(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;
  const files = [];
  for (let i = 0; i < 12; i++) {
    files.push({
      x: 30 + (i % 4) * 70,
      y: 40 + Math.floor(i / 4) * 55,
      encrypted: false,
      encryptT: 80 + i * 20
    });
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(5, 10, 20, 0.95)';
    ctx.fillRect(0, 0, W, H);

    files.forEach((f, i) => {
      if (t > f.encryptT) f.encrypted = true;
      ctx.font = '22px serif';
      ctx.textAlign = 'center';
      ctx.fillText(f.encrypted ? '🔒' : '📄', f.x, f.y);

      if (f.encrypted && t < f.encryptT + 30) {
        ctx.save();
        ctx.globalAlpha = 1 - (t - f.encryptT) / 30;
        ctx.fillStyle = '#ff3860';
        ctx.font = '8px monospace';
        ctx.fillText('ENCRYPTED', f.x, f.y + 18);
        ctx.restore();
      }
    });

    // Ransom note
    if (t > 300) {
      ctx.save();
      ctx.fillStyle = 'rgba(255,56,96,0.1)';
      ctx.strokeStyle = '#ff3860';
      ctx.lineWidth = 1.5;
      roundRect(ctx, W/2 - 80, H - 85, 160, 60, 8);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff3860';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💰 RANSOM DEMAND', W/2, H - 65);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '9px Inter';
      ctx.fillText('Pay 2.5 BTC to decrypt files', W/2, H - 46);
      ctx.restore();
    }

    if (t > 600) t = 0;
    t++;
    animFrameId = requestAnimationFrame(frame);
  }
  frame();
}

function drawDDoS(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;
  const bots = [];
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    bots.push({ angle, speed: 0.4 + Math.random() * 0.4 });
  }
  const serverX = W / 2, serverY = H / 2;

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(5, 10, 20, 0.95)';
    ctx.fillRect(0, 0, W, H);

    bots.forEach(bot => {
      bot.angle += 0.008 * bot.speed;
      const r = 100 + Math.sin(t * 0.05) * 10;
      const bx = serverX + Math.cos(bot.angle) * r;
      const by = serverY + Math.sin(bot.angle) * r;

      // Draw line to server
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 56, 96, 0.3)';
      ctx.lineWidth = 1;
      const grad = ctx.createLinearGradient(bx, by, serverX, serverY);
      grad.addColorStop(0, 'rgba(255,56,96,0.5)');
      grad.addColorStop(1, 'rgba(255,56,96,0)');
      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(serverX, serverY);
      ctx.stroke();
      ctx.restore();

      // Bot icon
      ctx.font = '14px serif';
      ctx.textAlign = 'center';
      ctx.fillText('💻', bx, by);
    });

    // Server
    const overloaded = t % 80 < 40;
    ctx.save();
    if (overloaded) {
      ctx.shadowColor = '#ff3860';
      ctx.shadowBlur = 20;
    }
    ctx.font = '28px serif';
    ctx.textAlign = 'center';
    ctx.fillText('🖥️', serverX, serverY + 8);
    ctx.restore();

    ctx.fillStyle = overloaded ? '#ff3860' : '#00ff88';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(overloaded ? '⚠ OVERLOADED' : 'SERVER OK', serverX, serverY + 28);

    // Packet count
    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px monospace';
    ctx.fillText(`${(t * 142).toLocaleString()} packets/s`, serverX, serverY - 40);

    t++;
    animFrameId = requestAnimationFrame(frame);
  }
  frame();
}

function drawMITM(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(5, 10, 20, 0.95)';
    ctx.fillRect(0, 0, W, H);

    const aliceX = 40, serverX = W - 40, mitmX = W / 2;
    const y = H / 2 - 20;

    drawNode(ctx, aliceX, y, '👤', '#00d4ff', 'Alice');
    drawNode(ctx, serverX, y, '🖥️', '#00ff88', 'Server');

    // MITM attacker
    const pulse = 0.8 + Math.sin(t * 0.1) * 0.2;
    ctx.save();
    ctx.shadowColor = '#ff3860';
    ctx.shadowBlur = 15 * pulse;
    ctx.font = '26px serif';
    ctx.textAlign = 'center';
    ctx.fillText('🕵️', mitmX, y);
    ctx.restore();
    ctx.fillStyle = '#ff3860';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ATTACKER', mitmX, y + 20);

    // Connections (dashed, intercepted)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,56,96,0.5)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(aliceX, y - 6);
    ctx.lineTo(mitmX - 20, y - 6);
    ctx.moveTo(mitmX + 20, y - 6);
    ctx.lineTo(serverX, y - 6);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Animated data packet
    const progress = ((t * 2) % 200) / 200;
    const pktX = progress < 0.5
      ? aliceX + (mitmX - 20 - aliceX) * (progress / 0.5)
      : mitmX + 20 + (serverX - mitmX - 20) * ((progress - 0.5) / 0.5);

    ctx.fillStyle = progress < 0.5 ? '#00d4ff' : '#7c3aed';
    ctx.beginPath();
    ctx.arc(pktX, y - 6, 4, 0, Math.PI * 2);
    ctx.fill();

    // "READ" label at midpoint
    if (progress > 0.45 && progress < 0.55) {
      ctx.fillStyle = '#ff3860';
      ctx.font = '8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('👁 INTERCEPTED', mitmX, y - 30);
    }

    t++;
    animFrameId = requestAnimationFrame(frame);
  }
  frame();
}

function drawSQLi(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;
  const payload = "' OR '1'='1";
  let revealChars = 0;

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(5, 10, 20, 0.95)';
    ctx.fillRect(0, 0, W, H);

    // Input field
    ctx.save();
    ctx.strokeStyle = t > 60 ? '#ff3860' : 'rgba(0,212,255,0.3)';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    roundRect(ctx, 20, 20, W - 40, 36, 6);
    ctx.fill(); ctx.stroke();

    // Payload text
    if (t > 30) {
      revealChars = Math.min(payload.length, Math.floor((t - 30) / 5));
      const displayed = payload.substring(0, revealChars);
      ctx.fillStyle = t > 80 ? '#ff3860' : '#00d4ff';
      ctx.font = '13px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(displayed, 30, 44);
    }
    ctx.restore();

    ctx.fillStyle = '#475569';
    ctx.font = '9px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('USERNAME INPUT', 20, 15);

    // SQL query construction
    if (t > 80) {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.strokeStyle = 'rgba(124,58,237,0.4)';
      ctx.lineWidth = 1;
      roundRect(ctx, 20, 70, W - 40, 52, 6);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7c3aed';
      ctx.font = '8px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('SELECT * FROM users WHERE', 28, 86);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText("username = '", 28, 100);
      ctx.fillStyle = '#ff3860';
      ctx.fillText(payload, 28 + 85, 100);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText("'", 28 + 85 + 100, 100);
      ctx.restore();
    }

    // Database result
    if (t > 160) {
      ctx.save();
      const alpha = Math.min(1, (t - 160) / 40);
      ctx.globalAlpha = alpha;

      ctx.fillStyle = 'rgba(255,56,96,0.1)';
      ctx.strokeStyle = '#ff3860';
      ctx.lineWidth = 1;
      roundRect(ctx, 20, 135, W - 40, 80, 6);
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#ff3860';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('⚠ DATABASE BREACHED — ALL RECORDS EXPOSED', 28, 152);

      const rows = ['admin | admin@corp.com | ••••••••', 'jsmith | jsmith@corp.com | ••••••••', 'ceo | ceo@corp.com | ••••••••'];
      rows.forEach((row, i) => {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '8px monospace';
        ctx.fillText(row, 28, 165 + i * 13);
      });
      ctx.restore();
    }

    if (t > 280) t = 0;
    t++;
    animFrameId = requestAnimationFrame(frame);
  }
  frame();
}

// Helpers
function drawNode(ctx, x, y, icon, color, label) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.font = '20px serif';
  ctx.textAlign = 'center';
  ctx.fillText(icon, x, y);
  ctx.restore();
  ctx.fillStyle = color;
  ctx.font = '8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, y + 16);
}

function drawBox(ctx, x, y, w, h, color, label) {
  ctx.save();
  ctx.fillStyle = color + '20';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, w, h, 4);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = '8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w/2, y + h/2 + 3);
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Tab switching
document.querySelectorAll('.attack-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.attack-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updateAttackDisplay(tab.dataset.attack);
  });
});

// Init
updateAttackDisplay('phishing');
