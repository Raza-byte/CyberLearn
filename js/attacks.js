/* ==========================================
   CYBERLEARN — ATTACKS PAGE LOGIC
   ========================================== */

const attacksDatabase = [
  {
    id: 'ransomware',
    name: 'Ransomware',
    category: 'malware',
    icon: '🔒',
    severity: 'critical',
    severityScore: 9.8,
    shortDesc: 'Malware that encrypts victim files and demands payment for the decryption key, often with double extortion tactics.',
    stats: {
      frequency: 'Very High',
      target: 'Any Org',
      vector: 'Email / RDP'
    },
    fullDesc: 'Ransomware is a type of cryptographic malware that prevents users from accessing their system or personal files and demands ransom payment in order to regain access. Modern variants employ "double extortion" tactics, where they first exfiltrate sensitive data before encrypting it, threatening to leak the data publicly if the ransom is not paid.',
    phases: [
      { title: 'Initial Access', text: 'Attackers breach the network via phishing, exploiting vulnerabilities, or compromised RDP credentials.' },
      { title: 'Execution & Persistence', text: 'The payload runs, establishing a foothold and disabling local antivirus or backup services.' },
      { title: 'Lateral Movement', text: 'Malware spreads across the network to find domain controllers and critical data stores.' },
      { title: 'Exfiltration & Encryption', text: 'Data is stolen, then robust encryption algorithms (e.g., AES + RSA) lock the local files.' },
      { title: 'Extortion', text: 'A ransom note is displayed demanding cryptocurrency payment.' }
    ],
    defense: [
      'Maintain robust, offline, and tested backups (3-2-1 rule).',
      'Implement MFA for all remote access (RDP, VPNs).',
      'Deploy EDR (Endpoint Detection and Response) solutions.',
      'Regularly patch internet-facing systems.'
    ]
  },
  {
    id: 'ddos',
    name: 'DDoS Attack',
    category: 'network',
    icon: '🌩️',
    severity: 'high',
    severityScore: 8.2,
    shortDesc: 'Distributed Denial of Service aims to overwhelm a target server with massive traffic from a botnet, causing downtime.',
    stats: {
      frequency: 'High',
      target: 'Web Servers',
      vector: 'Botnets'
    },
    fullDesc: 'A Distributed Denial of Service (DDoS) attack is a malicious attempt to disrupt the normal traffic of a targeted server, service, or network by overwhelming the target or its surrounding infrastructure with a flood of Internet traffic. Attackers use multiple compromised computer systems (botnets) as sources of attack traffic.',
    phases: [
      { title: 'Botnet Assembly', text: 'Attacker compromises vulnerable IoT devices or servers using malware like Mirai.' },
      { title: 'Command & Control', text: 'The attacker issues instructions to the botnet via a C2 server.' },
      { title: 'The Flood', text: 'Bots simultaneously send requests (HTTP, SYN, UDP) to the target IP.' },
      { title: 'Service Disruption', text: 'The target network bandwidth or server resources are exhausted, dropping legitimate users.' }
    ],
    defense: [
      'Utilize anti-DDoS services (e.g., Cloudflare, AWS Shield).',
      'Implement rate limiting and traffic filtering at edge routers.',
      'Overprovision bandwidth to absorb smaller attacks.',
      'Use Anycast routing to distribute traffic across distributed datacenters.'
    ]
  },
  {
    id: 'sqli',
    name: 'SQL Injection',
    category: 'web',
    icon: '💉',
    severity: 'critical',
    severityScore: 9.4,
    shortDesc: 'Malicious SQL statements inserted into entry fields to manipulate databases or bypass authentication.',
    stats: {
      frequency: 'Medium',
      target: 'Databases',
      vector: 'Web Inputs'
    },
    fullDesc: 'SQL Injection (SQLi) is a web security vulnerability that allows an attacker to interfere with the queries that an application makes to its database. It generally allows an attacker to view data that they are not normally able to retrieve. This might include data belonging to other users, or any other data that the application itself is able to access.',
    phases: [
      { title: 'Reconnaissance', text: 'Attacker maps the application inputs and tests for SQL syntax errors (e.g., adding a single quote \').' },
      { title: 'Payload Crafting', text: 'Attacker crafts a payload like "OR 1=1" to manipulate the query logic.' },
      { title: 'Exploitation', text: 'The backend database executes the malicious query.' },
      { title: 'Data Extraction', text: 'Sensitive data is dumped to the screen, or attacker gains administrative access.' }
    ],
    defense: [
      'Use Prepared Statements (Parameterized Queries) consistently.',
      'Employ Stored Procedures to abstract SQL statements.',
      'Perform rigorous input validation and sanitization (allow-listing).',
      'Enforce Principle of Least Privilege for the database user account.'
    ]
  },
  {
    id: 'phishing',
    name: 'Spear Phishing',
    category: 'social',
    icon: '🎣',
    severity: 'high',
    severityScore: 8.8,
    shortDesc: 'Targeted social engineering attacks impersonating trusted entities to steal credentials or deliver malware.',
    stats: {
      frequency: 'Very High',
      target: 'Employees',
      vector: 'Email'
    },
    fullDesc: 'Spear phishing is a highly targeted email spoofing attack intended to steal sensitive information such as account credentials or financial information from a specific victim. Unlike regular phishing, spear phishing is personalized for the target, often using information gathered from social media or corporate websites.',
    phases: [
      { title: 'OSINT Gathering', text: 'Attacker researches the target on LinkedIn, company website, etc.' },
      { title: 'Pretexting', text: 'A highly convincing scenario is created (e.g., an urgent invoice from the CEO).' },
      { title: 'Delivery', text: 'The spoofed email is sent with a malicious link or macro-enabled document.' },
      { title: 'Compromise', text: 'Victim enters credentials into a fake portal, or executes the payload.' }
    ],
    defense: [
      'Mandatory Security Awareness Training for all staff.',
      'Enforce Multi-Factor Authentication (MFA/FIDO2) everywhere.',
      'Implement email security protocols (SPF, DKIM, DMARC).',
      'Use robust email filtering and sandboxing solutions.'
    ]
  },
  {
    id: 'mitm',
    name: 'Man-in-the-Middle',
    category: 'network',
    icon: '🕵️',
    severity: 'high',
    severityScore: 8.5,
    shortDesc: 'Attacker secretly intercepts and alters communications between two parties.',
    stats: {
      frequency: 'Medium',
      target: 'Data in Transit',
      vector: 'Wi-Fi/LAN'
    },
    fullDesc: 'A Man-in-the-Middle (MITM) attack is a general term for when a perpetrator positions himself in a conversation between a user and an application—either to eavesdrop or to impersonate one of the parties, making it appear as if a normal exchange of information is underway.',
    phases: [
      { title: 'Interception', text: 'Attacker gains access to a vulnerable network (e.g., public Wi-Fi) or uses ARP spoofing.' },
      { title: 'Traffic Rerouting', text: 'Victim traffic is seamlessly routed through the attacker\'s machine.' },
      { title: 'Decryption/Stripping', text: 'Attacker attempts to downgrade HTTPS to HTTP (SSL stripping) or uses fake certificates.' },
      { title: 'Data Capture', text: 'Passwords, session cookies, and personal data are logged.' }
    ],
    defense: [
      'Enforce HTTPS/HSTS on all web properties.',
      'Use Virtual Private Networks (VPNs) on public networks.',
      'Implement Dynamic ARP Inspection on network switches.',
      'Never ignore browser certificate warnings.'
    ]
  },
  {
    id: 'xss',
    name: 'Cross-Site Scripting (XSS)',
    category: 'web',
    icon: '📜',
    severity: 'medium',
    severityScore: 7.5,
    shortDesc: 'Injecting malicious client-side scripts into web pages viewed by other users.',
    stats: {
      frequency: 'High',
      target: 'Browsers',
      vector: 'Web Inputs'
    },
    fullDesc: 'Cross-Site Scripting (XSS) attacks occur when an attacker uses a web application to send malicious code, generally in the form of a browser side script, to a different end user. Flaws that allow these attacks to succeed are quite widespread and occur anywhere a web application includes untrusted data without proper validation or escaping.',
    phases: [
      { title: 'Injection', text: 'Attacker submits malicious JS via comment forms or URL parameters.' },
      { title: 'Delivery', text: 'The application serves the malicious script to an unsuspecting victim.' },
      { title: 'Execution', text: 'The victim\'s browser executes the script in the context of the vulnerable site.' },
      { title: 'Exploitation', text: 'The script steals session cookies or performs actions on behalf of the user.' }
    ],
    defense: [
      'Context-aware output encoding (escaping data before rendering).',
      'Implement a strong Content Security Policy (CSP).',
      'Use modern frameworks (React, Angular) that auto-escape by default.',
      'Set the HttpOnly flag on session cookies.'
    ]
  }
];

// ---- Render Grid ----
const grid = document.getElementById('attacks-grid');
const filters = document.getElementById('attack-filters');

function getSeverityBar(severity) {
  let widthClass = 'full';
  if (severity === 'medium') widthClass = 'partial';
  if (severity === 'high') widthClass = 'partial'; // you could refine this

  let bars = '';
  if (severity === 'critical') bars = '<div class="severity-bar full critical"></div><div class="severity-bar full critical"></div><div class="severity-bar full critical"></div>';
  if (severity === 'high') bars = '<div class="severity-bar full high"></div><div class="severity-bar full high"></div><div class="severity-bar partial high"></div>';
  if (severity === 'medium') bars = '<div class="severity-bar full medium"></div><div class="severity-bar partial medium"></div><div class="severity-bar partial medium" style="opacity:0.2"></div>';

  return bars;
}

function renderAttacks(filter = 'all') {
  grid.innerHTML = '';
  
  const filtered = filter === 'all' 
    ? attacksDatabase 
    : attacksDatabase.filter(a => a.category === filter);

  filtered.forEach((attack, index) => {
    const card = document.createElement('div');
    card.className = 'attack-card';
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('animate-in');

    card.innerHTML = `
      <div class="attack-card-header">
        <span class="attack-card-icon">${attack.icon}</span>
        <h3 class="attack-card-title">${attack.name}</h3>
        <span class="attack-card-category">${attack.category}</span>
        
        <div class="severity-indicator">
          <div style="display:flex;gap:3px;margin-bottom:3px;">
            ${getSeverityBar(attack.severity)}
          </div>
          <span class="severity-label">${attack.severity.toUpperCase()}</span>
        </div>
      </div>
      <div class="attack-card-body">
        <p class="attack-card-desc">${attack.shortDesc}</p>
        <div class="attack-card-stats">
          <div class="attack-stat">
            <span class="attack-stat-label">FREQ</span>
            <span class="attack-stat-value">${attack.stats.frequency}</span>
          </div>
          <div class="attack-stat">
            <span class="attack-stat-label">TARGET</span>
            <span class="attack-stat-value">${attack.stats.target}</span>
          </div>
          <div class="attack-stat">
            <span class="attack-stat-label">VECTOR</span>
            <span class="attack-stat-value" style="font-size:0.7rem;">${attack.stats.vector}</span>
          </div>
        </div>
      </div>
      <div class="attack-card-footer">
        <div class="attack-tags">
          <span class="tag">CVSS: ${attack.severityScore}</span>
        </div>
        <button class="view-details-btn">Analyze Threat →</button>
      </div>
    `;

    card.addEventListener('click', () => openModal(attack));
    grid.appendChild(card);
  });
}

// ---- Filtering ----
if (filters) {
  filters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-pill')) {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      e.target.classList.add('active');
      renderAttacks(e.target.dataset.filter);
    }
  });
}

// ---- Modal Logic ----
const modalOverlay = document.getElementById('attack-modal');
const closeBtn = document.getElementById('modal-close');

function openModal(attack) {
  document.getElementById('modal-title').textContent = attack.name;
  document.getElementById('modal-icon').textContent = attack.icon;
  document.getElementById('modal-category').textContent = attack.category + ' attack vector';
  document.getElementById('modal-desc').textContent = attack.fullDesc;

  const phasesEl = document.getElementById('modal-phases');
  phasesEl.innerHTML = attack.phases.map((p, i) => `
    <li class="attack-phase">
      <div class="phase-number">0${i+1}</div>
      <div class="phase-content">
        <strong>${p.title}</strong>
        <p>${p.text}</p>
      </div>
    </li>
  `).join('');

  const defenseEl = document.getElementById('modal-defense');
  defenseEl.innerHTML = attack.defense.map(d => `
    <li class="countermeasure">${d}</li>
  `).join('');

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderAttacks();
});
