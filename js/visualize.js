/* ==========================================
   CYBERLEARN — VISUALIZE PAGE LOGIC
   ========================================== */

const canvas = document.getElementById('viz-canvas');
const ctx = canvas.getContext('2d');
let W = canvas.width;
let H = canvas.height;

// Resize handling
function resizeCanvas() {
  const container = canvas.parentElement;
  W = canvas.width = container.clientWidth;
  H = canvas.height = 500; // Fixed height
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// State
let currentViz = 'botnet';
let isPlaying = true;
let animFrameId = null;
let t = 0;

// UI Elements
const titleEl = document.getElementById('viz-title');
const panelTitle = document.getElementById('panel-title');
const panelDesc = document.getElementById('panel-desc');
const stat1Val = document.getElementById('stat-1-val');
const stat1Lbl = document.getElementById('stat-1-lbl');
const stat2Val = document.getElementById('stat-2-val');
const stat2Lbl = document.getElementById('stat-2-lbl');
const legendEl = document.getElementById('viz-legend');
const logEl = document.getElementById('event-log');

// Controls
document.getElementById('btn-pause').addEventListener('click', (e) => {
  isPlaying = false;
  updateCtrlButtons(e.target);
});
document.getElementById('btn-play').addEventListener('click', (e) => {
  isPlaying = true;
  updateCtrlButtons(e.target);
});
document.getElementById('btn-reset').addEventListener('click', () => {
  initViz(currentViz);
});

function updateCtrlButtons(activeBtn) {
  document.querySelectorAll('.viz-ctrl-btn:not(#btn-reset)').forEach(btn => btn.classList.remove('active'));
  if(activeBtn) activeBtn.classList.add('active');
}

// Tab Switching
document.querySelectorAll('.viz-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.viz-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentViz = tab.dataset.viz;
    initViz(currentViz);
  });
});

// Logs
function addLog(msg, type = 'info') {
  const li = document.createElement('li');
  li.className = `event-item ${type}`;
  
  const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' });
  
  li.innerHTML = `
    <span class="event-time">[${time}]</span>
    <span class="event-text">${msg}</span>
  `;
  
  logEl.prepend(li);
  if (logEl.children.length > 20) {
    logEl.removeChild(logEl.lastChild);
  }
}

// ==========================================
// VISUALIZATION ENGINES
// ==========================================

let vizState = {};

function initViz(type) {
  t = 0;
  logEl.innerHTML = '';
  isPlaying = true;
  document.getElementById('btn-play').classList.add('active');
  document.getElementById('btn-pause').classList.remove('active');

  if (type === 'botnet') {
    titleEl.textContent = 'Global Botnet & DDoS Simulation';
    panelTitle.textContent = 'Botnet Mechanics';
    panelDesc.textContent = 'Watch as a Command and Control (C2) server infects vulnerable devices globally, turning them into zombies that execute a coordinated DDoS attack against a target server.';
    stat1Lbl.textContent = 'INFECTED NODES';
    stat2Lbl.textContent = 'TRAFFIC (Gbps)';
    
    legendEl.innerHTML = `
      <div class="legend-item"><div class="legend-dot" style="background:#00d4ff"></div> Vulnerable Node</div>
      <div class="legend-item"><div class="legend-dot" style="background:#ff3860"></div> Infected (Bot)</div>
      <div class="legend-item"><div class="legend-dot" style="background:#7c3aed"></div> C2 Server</div>
      <div class="legend-item"><div class="legend-dot" style="background:#00ff88"></div> Target Server</div>
    `;

    // Initialize Botnet State
    const nodes = [];
    for (let i = 0; i < 40; i++) {
      nodes.push({
        x: Math.random() * (W - 100) + 50,
        y: Math.random() * (H - 150) + 50,
        infected: false,
        infectTime: Math.random() * 300 + 50
      });
    }
    
    vizState = {
      nodes,
      c2: { x: W/2, y: H/2 },
      target: { x: W/2, y: H - 50 },
      phase: 'infecting' // infecting -> ddos
    };
    
    addLog('System initialized. Monitoring global network traffic.', 'info');
  } 
  
  else if (type === 'ransomware') {
    titleEl.textContent = 'Ransomware Network Propagation';
    panelTitle.textContent = 'Lateral Movement';
    panelDesc.textContent = 'See how ransomware enters through a single phishing email (Patient Zero), establishes persistence, and moves laterally to encrypt critical domain controllers and file servers.';
    stat1Lbl.textContent = 'ENCRYPTED FILES';
    stat2Lbl.textContent = 'SYSTEMS DOWN';
    
    legendEl.innerHTML = `
      <div class="legend-item"><div class="legend-dot" style="background:#00ff88"></div> Healthy System</div>
      <div class="legend-item"><div class="legend-dot" style="background:#ff3860"></div> Encrypted System</div>
      <div class="legend-item"><div class="legend-dot" style="background:#ff6b35"></div> Active Infection</div>
    `;

    // Initialize Ransomware State
    const systems = [];
    const rows = 4; const cols = 7;
    const spacingX = W / (cols + 1);
    const spacingY = H / (rows + 1);
    
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        systems.push({
          id: r*cols + c,
          x: spacingX * (c + 1),
          y: spacingY * (r + 1),
          state: 'healthy', // healthy, spreading, encrypted
          type: (r===0 && c===3) ? 'DC' : (r===3 && c===3) ? 'DB' : 'PC'
        });
      }
    }
    
    vizState = {
      systems,
      links: [],
      filesEncrypted: 0,
      systemsDown: 0
    };
    
    addLog('Network monitoring active. All systems optimal.', 'info');
  }

  else if (type === 'firewall') {
    titleEl.textContent = 'Next-Gen Firewall Traffic Filtering';
    panelTitle.textContent = 'Intrusion Prevention';
    panelDesc.textContent = 'A visual representation of an IDS/IPS blocking malicious packets (SQLi, Malware, XSS) while allowing legitimate user traffic to reach the internal network.';
    stat1Lbl.textContent = 'PACKETS BLOCKED';
    stat2Lbl.textContent = 'THREAT SCORE';
    
    legendEl.innerHTML = `
      <div class="legend-item"><div class="legend-dot" style="background:#00ff88"></div> Legitimate Traffic</div>
      <div class="legend-item"><div class="legend-dot" style="background:#ff3860"></div> Malicious Payload</div>
      <div class="legend-item"><div style="width:20px;height:4px;background:#00d4ff"></div> Firewall Barrier</div>
    `;

    vizState = {
      packets: [],
      blocked: 0,
      threatScore: 0
    };
    
    addLog('Firewall active. Deep Packet Inspection (DPI) enabled.', 'info');
  }
}

// ==========================================
// RENDER LOOP
// ==========================================

function draw() {
  if (isPlaying) t++;
  
  ctx.clearRect(0, 0, W, H);
  
  if (currentViz === 'botnet') drawBotnet();
  else if (currentViz === 'ransomware') drawRansomware();
  else if (currentViz === 'firewall') drawFirewall();
  
  animFrameId = requestAnimationFrame(draw);
}

// ---- Botnet Draw ----
function drawBotnet() {
  const { nodes, c2, target, phase } = vizState;
  
  let infectedCount = 0;
  
  // Update state
  if (isPlaying) {
    nodes.forEach(n => {
      if (!n.infected && t > n.infectTime) {
        n.infected = true;
        if (Math.random() < 0.2) addLog(`New node infected at IP ${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.x.x`, 'warning');
      }
      if (n.infected) infectedCount++;
    });
    
    if (phase === 'infecting' && infectedCount === nodes.length) {
      vizState.phase = 'ddos';
      addLog('<span class="highlight">CRITICAL: Botnet C2 issued DDoS command to all nodes.</span>', 'danger');
    }
    
    stat1Val.textContent = infectedCount;
    if (phase === 'ddos') {
      stat2Val.textContent = (infectedCount * 1.5 + Math.random()*5).toFixed(1);
    } else {
      stat2Val.textContent = '0.0';
    }
  }

  // Draw Target
  ctx.save();
  ctx.shadowBlur = phase === 'ddos' ? 20 : 0;
  ctx.shadowColor = '#ff3860';
  ctx.font = '30px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🏢', target.x, target.y + 10);
  ctx.fillStyle = phase === 'ddos' ? '#ff3860' : '#00ff88';
  ctx.font = '10px monospace';
  ctx.fillText(phase === 'ddos' ? 'UNDER ATTACK' : 'ONLINE', target.x, target.y + 25);
  
  // Shield if DDoS
  if (phase === 'ddos') {
    ctx.beginPath();
    ctx.arc(target.x, target.y, 40, Math.PI, 0);
    ctx.strokeStyle = `rgba(255, 56, 96, ${0.5 + Math.sin(t*0.2)*0.3})`;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.restore();

  // Draw C2
  ctx.font = '24px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🕵️', c2.x, c2.y);
  ctx.fillStyle = '#7c3aed';
  ctx.font = '10px monospace';
  ctx.fillText('C2 SERVER', c2.x, c2.y + 20);

  // Draw Nodes
  nodes.forEach(n => {
    // Links to C2
    if (n.infected && phase === 'infecting') {
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(c2.x, c2.y);
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.15)';
      ctx.stroke();
    }
    
    // Attack beams
    if (n.infected && phase === 'ddos') {
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(target.x, target.y - 20);
      const grad = ctx.createLinearGradient(n.x, n.y, target.x, target.y);
      grad.addColorStop(0, 'rgba(255, 56, 96, 0.6)');
      grad.addColorStop(1, 'rgba(255, 56, 96, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Node icon
    ctx.fillStyle = n.infected ? '#ff3860' : '#00d4ff';
    ctx.beginPath();
    ctx.arc(n.x, n.y, 4, 0, Math.PI*2);
    ctx.fill();
  });
}

// ---- Ransomware Draw ----
function drawRansomware() {
  const { systems, links } = vizState;
  
  if (isPlaying) {
    // Start infection
    if (t === 60) {
      systems[Math.floor(systems.length-1)].state = 'spreading';
      addLog('<span class="highlight">ALERT: Suspicious macro executed on HR Workstation (Patient Zero).</span>', 'danger');
    }
    
    // Spread
    if (t % 40 === 0 && t > 60) {
      const spreaders = systems.filter(s => s.state === 'spreading');
      spreaders.forEach(spreader => {
        // Find adjacent healthy
        const healthy = systems.filter(s => s.state === 'healthy');
        if (healthy.length > 0) {
          // Find closest
          healthy.sort((a,b) => Math.hypot(a.x-spreader.x, a.y-spreader.y) - Math.hypot(b.x-spreader.x, b.y-spreader.y));
          const target = healthy[0];
          target.state = 'spreading';
          links.push({ from: spreader, to: target, time: t });
          
          if (target.type === 'DC') addLog('CRITICAL: Domain Controller compromised. Attacker has domain admin rights.', 'danger');
          else if (Math.random() < 0.3) addLog(`Lateral movement detected via SMB to system ${target.id}`, 'warning');
        }
        spreader.state = 'encrypted';
        vizState.systemsDown++;
        vizState.filesEncrypted += Math.floor(Math.random() * 5000 + 1000);
      });
      
      stat1Val.textContent = (vizState.filesEncrypted / 1000).toFixed(1) + 'k';
      stat2Val.textContent = vizState.systemsDown;
    }
  }

  // Draw links
  links.forEach(l => {
    ctx.beginPath();
    ctx.moveTo(l.from.x, l.from.y);
    ctx.lineTo(l.to.x, l.to.y);
    ctx.strokeStyle = 'rgba(255, 107, 83, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Draw systems
  systems.forEach(s => {
    ctx.save();
    let icon = s.type === 'DB' ? '🗄️' : s.type === 'DC' ? '👑' : '💻';
    if (s.state === 'encrypted') icon = '🔒';
    
    if (s.state === 'spreading') {
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ff6b35';
    }
    
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(icon, s.x, s.y);
    
    ctx.fillStyle = s.state === 'healthy' ? '#00ff88' : s.state === 'encrypted' ? '#ff3860' : '#ff6b35';
    ctx.font = '10px monospace';
    ctx.fillText(s.type + '-' + s.id, s.x, s.y + 18);
    ctx.restore();
  });
}

// ---- Firewall Draw ----
function drawFirewall() {
  const { packets } = vizState;
  
  const fwX = W / 2;
  
  if (isPlaying) {
    // Spawn packets
    if (t % 15 === 0) {
      const isMalicious = Math.random() < 0.3;
      packets.push({
        x: 0,
        y: Math.random() * (H - 100) + 50,
        speed: Math.random() * 2 + 2,
        malicious: isMalicious,
        blocked: false,
        type: isMalicious ? (Math.random() < 0.5 ? 'SQLi' : 'Malware') : 'HTTP'
      });
    }
    
    // Update packets
    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.x += p.speed;
      
      // Firewall collision
      if (!p.blocked && p.x > fwX - 10 && p.x < fwX + 10) {
        if (p.malicious) {
          p.blocked = true;
          vizState.blocked++;
          vizState.threatScore += (p.type === 'SQLi' ? 5 : 8);
          
          addLog(`Blocked malicious packet. Signature: ${p.type}.`, 'warning');
          
          stat1Val.textContent = vizState.blocked;
          stat2Val.textContent = vizState.threatScore;
          
          // Show block effect
          ctx.beginPath();
          ctx.arc(fwX, p.y, 15, 0, Math.PI*2);
          ctx.fillStyle = 'rgba(255, 56, 96, 0.5)';
          ctx.fill();
        }
      }
      
      if (p.x > W || (p.blocked && p.x > fwX)) {
        packets.splice(i, 1);
      }
    }
  }

  // Draw Firewall
  ctx.save();
  ctx.fillStyle = 'rgba(0, 212, 255, 0.1)';
  ctx.fillRect(fwX - 5, 0, 10, H);
  
  ctx.beginPath();
  ctx.moveTo(fwX, 0);
  ctx.lineTo(fwX, H);
  ctx.strokeStyle = '#00d4ff';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.lineDashOffset = -t * 0.5;
  ctx.stroke();
  
  ctx.font = 'bold 12px Orbitron';
  ctx.fillStyle = '#00d4ff';
  ctx.textAlign = 'center';
  ctx.fillText('IPS / IDS BARRIER', fwX, 30);
  ctx.restore();

  // Draw Internal Network
  ctx.font = '40px Arial';
  ctx.fillText('🏢', W - 60, H/2);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '12px monospace';
  ctx.fillText('Internal Net', W - 60, H/2 + 30);

  // Draw Packets
  packets.forEach(p => {
    if (p.blocked) return;
    ctx.fillStyle = p.malicious ? '#ff3860' : '#00ff88';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI*2);
    ctx.fill();
    
    // Tail
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - 15, p.y);
    const grad = ctx.createLinearGradient(p.x, p.y, p.x-15, p.y);
    grad.addColorStop(0, p.malicious ? '#ff3860' : '#00ff88');
    grad.addColorStop(1, 'transparent');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.stroke();
  });
}

// Start
initViz('botnet');
draw();
