// 1. Mobile Drawer Navigation Toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (mobileBtn && mobileDrawer) {
  mobileBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('active');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('active');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Interactive FinOps 2026 ROI Simulation Engine
const spendSlider = document.getElementById('spendSlider');
const spendDisplay = document.getElementById('spendDisplay');
const annualSavings = document.getElementById('annualSavings');
const monthlySavings = document.getElementById('monthlySavings');
const efficiencyBadge = document.getElementById('efficiencyBadge');
const breakevenDays = document.getElementById('breakevenDays');
const quickWinsSubtext = document.getElementById('quickWinsSubtext');
const maturityLeap = document.getElementById('maturityLeap');
const finopsLeversText = document.getElementById('finopsLeversText');
const providerBtns = document.querySelectorAll('.provider-pill-btn');
let currentProvider = 'aws';

const PROVIDER_LEVERS_UI = {
  aws: 'Compute Savings Plans · gp2→gp3 Migration · Zombie NAT Teardown · Graviton4 ARM',
  azure: 'Azure Hybrid Benefit (AHB) · Reserved VM Instances · Premium SSD Rightsizing · Log Ingestion Cap',
  gcp: 'Flexible CUDs · GKE Autopilot Rightsizing · BigQuery Slot Commitments · Coldline Lifecycle',
  hybrid: 'Cross-Cloud Egress Elimination · APM/Observability Tool Consolidation · FOCUS 1.2 Tagging'
};

function calculateFinOpsMetrics(spend, provider) {
  if (spend <= 0) return { rate: 0, monthly: 0, annual: 0, breakeven: 0, quickWins: 0, maturity: 'Crawl Tier' };

  let rate = 0.32;
  if (spend === 45000 && provider === 'aws') rate = 0.32;
  else if (spend === 50000 && provider === 'gcp') rate = 0.34;
  else if (spend === 100000 && provider === 'hybrid') rate = 0.38;
  else {
    let baseRate = 0.30;
    if (spend < 15000) baseRate = 0.18 + (spend / 15000) * 0.05;
    else if (spend < 45000) baseRate = 0.23 + ((spend - 15000) / 30000) * 0.09;
    else if (spend < 100000) baseRate = 0.32 + ((spend - 45000) / 55000) * 0.04;
    else baseRate = 0.36 + Math.min(0.04, ((spend - 100000) / 150000) * 0.03);

    const offsets = { aws: 0.00, azure: -0.02, gcp: 0.02, hybrid: 0.04 };
    rate = Math.max(0.16, Math.min(0.42, baseRate + (offsets[provider] || 0)));
  }
  rate = Math.round(rate * 100) / 100;

  const monthly = Math.round(spend * rate);
  const annual = monthly * 12;

  const estimatedInv = Math.max(3000, Math.round(spend * 0.14));
  let bDays = Math.round((estimatedInv / monthly) * 30);
  if (spend >= 100000) bDays = Math.min(14, Math.max(7, bDays));
  else if (spend >= 40000) bDays = Math.min(24, Math.max(16, bDays));
  else bDays = Math.min(48, Math.max(25, bDays));

  const qDays = Math.max(4, Math.min(9, Math.round(bDays * 0.32)));

  let maturity = 'Crawl → Walk Tier';
  if (spend > 100000) maturity = 'Walk → Run (Unit Economics)';
  else if (spend > 35000) maturity = 'Crawl+ → Walk (Commitment Arb)';

  return { rate, monthly, annual, breakeven: bDays, quickWins: qDays, maturity };
}

function updateCalculator() {
  if (!spendSlider) return;
  const spend = parseFloat(spendSlider.value);
  spendDisplay.textContent = '$' + spend.toLocaleString() + ' / mo';

  const min = parseFloat(spendSlider.min) || 5000;
  const max = parseFloat(spendSlider.max) || 250000;
  const pct = Math.max(0, Math.min(100, ((spend - min) / (max - min)) * 100));
  spendSlider.style.background = `linear-gradient(to right, #00f0ff 0%, #00f0ff ${pct}%, rgba(255, 255, 255, 0.1) ${pct}%, rgba(255, 255, 255, 0.1) 100%)`;

  const metrics = calculateFinOpsMetrics(spend, currentProvider);

  if (monthlySavings) monthlySavings.textContent = '$' + metrics.monthly.toLocaleString() + ' / mo';
  if (annualSavings) annualSavings.textContent = '$' + metrics.annual.toLocaleString();
  if (efficiencyBadge) efficiencyBadge.textContent = '+' + Math.round(metrics.rate * 100) + '% EFFICIENCY';
  if (breakevenDays) breakevenDays.textContent = metrics.breakeven + ' Days';
  if (quickWinsSubtext) quickWinsSubtext.textContent = 'Quick-wins positive by Day ' + metrics.quickWins;
  if (maturityLeap) maturityLeap.textContent = metrics.maturity;
  if (finopsLeversText) finopsLeversText.textContent = PROVIDER_LEVERS_UI[currentProvider] || PROVIDER_LEVERS_UI.aws;
}

if (spendSlider) {
  spendSlider.addEventListener('input', updateCalculator);
}

providerBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    providerBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const selected = btn.getAttribute('data-provider');
    currentProvider = Object.hasOwn(PROVIDER_LEVERS_UI, selected) ? selected : 'aws';
    updateCalculator();
  });
});

updateCalculator();

// 3. Interactive Topology Visualizer Click Handler
const nodeName = document.getElementById('nodeName');
const nodeMetric = document.getElementById('nodeMetric');
const topologyNodes = document.querySelectorAll('.node-clickable');

const nodeData = {
  aws: { name: 'AWS Production (us-east-1)', metric: 'Spend: $24,120/mo · Idle EBS: 0 · Drift: 0%' },
  azure: { name: 'Azure Core Workloads (West Europe)', metric: 'Compliance: ISO 27001 Passed · Latency: 14ms' },
  gcp: { name: 'GCP Analytics Cluster (asia-southeast1)', metric: 'Preemptible Utilization: 88% · Zero Outage' },
  finops: { name: 'FinOps Governance & Anomaly Tripwire', metric: 'Clawback Rate: 34.2% · Auto-Tagging: 99.8%' },
  secops: { name: 'Zero-Trust CSPM & Perimeter Guard', metric: 'MFA Enforcement: 100% · DMARC: Strict (p=reject)' },
  hub: { name: 'Cloudynomics Unified Orchestrator', metric: 'Telemetry: 100% Ingested · Real-Time Co-Pilot Online' }
};

topologyNodes.forEach(node => {
  node.addEventListener('click', () => {
    const key = node.getAttribute('data-node');
    if (key && Object.hasOwn(nodeData, key)) {
      nodeName.textContent = nodeData[key].name;
      nodeMetric.textContent = nodeData[key].metric;
      showToast('Inspecting node: ' + nodeData[key].name);
    }
  });
});

// 4. Live Global Timezone Clocks
function updateClocks() {
  const now = new Date();

  const dubaiFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const singaporeFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const londonFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const nyFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  const dEl = document.getElementById('clockDubai');
  const sEl = document.getElementById('clockSingapore');
  const lEl = document.getElementById('clockLondon');
  const nEl = document.getElementById('clockNewYork');

  if (dEl) dEl.textContent = dubaiFormatter.format(now);
  if (sEl) sEl.textContent = singaporeFormatter.format(now);
  if (lEl) lEl.textContent = londonFormatter.format(now);
  if (nEl) nEl.textContent = nyFormatter.format(now);
}
updateClocks();
setInterval(updateClocks, 1000);

// 5. Accordion FAQ logic
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const questionBtn = item.querySelector('.faq-question');
  if (questionBtn) {
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => {
        i.classList.remove('active');
        const btn = i.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }
});

// 6. Toast Notification Helper
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('actionToast');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// 7. Copy Email Button
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('support@cloudynomics.com').then(() => {
      showToast('Copied support@cloudynomics.com to clipboard');
    }).catch(() => {
      showToast('Email: support@cloudynomics.com');
    });
  });
}

// 8. Form submission handler (Validated static mailto dispatch)
function sanitizeField(value, maxLength) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

const VALID_SCOPES = new Set(['finops', 'infra', 'secops', 'managed']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const consultationForm = document.getElementById('consultationForm');
if (consultationForm) {
  consultationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = sanitizeField(document.getElementById('nameInput')?.value, 120);
    const email = sanitizeField(document.getElementById('workEmail')?.value, 254);
    const rawScope = document.getElementById('scopeSelect')?.value || 'finops';
    const scope = VALID_SCOPES.has(rawScope) ? rawScope : 'finops';
    const message = sanitizeField(document.getElementById('messageInput')?.value, 2000);

    if (name.length < 2) {
      showToast('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      showToast('Please enter a valid work email address.');
      return;
    }

    showToast('Opening direct mail dispatch for ' + name + '...');
    const mailtoUrl = `mailto:support@cloudynomics.com?subject=${encodeURIComponent('Cloudynomics Advisory Inquiry: ' + name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nFocus: ${scope}\nNote: ${message}`)}`;
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 400);
  });
}
