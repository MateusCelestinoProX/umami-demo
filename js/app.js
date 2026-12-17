/**
 * ==============================================================================
 * UMAMI ANALYTICS — PORTFOLIO DEMO ENGINE (app.js)
 * Design System: Apple / VisionOS Liquid Glassmorphism & Cyber Translucent Dark
 * Autor: Mateus Celestino <202405039459@alunos.estacio.br>
 * ==============================================================================
 */

// Preset de Shaders WebGL (GPU Accelerated)
export const SHADER_PRESETS = [
  { id: 'auto', name: 'Modo Contínuo (3s)', badge: 'Auto 3s' },
  { id: 'strands', name: 'Strands Luminosos', badge: 'Energia' },
  { id: 'plasmawave', name: 'Plasma Wave', badge: 'Fluido' },
  { id: 'siderays', name: 'Side Rays', badge: 'Cinemático' },
  { id: 'softaurora', name: 'Soft Aurora', badge: 'Nébula' },
  { id: 'aurora', name: 'Aurora Boreal', badge: 'Atmosfera' },
  { id: 'ferrofluid', name: 'Ferrofluid', badge: 'Interativo' },
  { id: 'ghostfibers', name: 'Ghost Fibers', badge: 'Filamentos' },
  { id: 'webthreads', name: 'Web Threads', badge: 'Rede' },
  { id: 'dither', name: 'Dither Waves', badge: 'Retro' },
  { id: 'darkveil', name: 'Dark Veil', badge: 'Dark Cyber' },
  { id: 'balatro', name: 'Balatro Hypno', badge: 'Hipnótico' },
  { id: 'moltenmetal', name: 'Molten Metal', badge: 'Fusão' },
  { id: 'topography', name: 'Topography', badge: 'Cartografia' },
  { id: 'lighttunnel', name: 'Light Tunnel', badge: 'Hipervelocidade' },
  { id: 'beams', name: 'Volumetric Beams', badge: 'Luz 3D' },
  { id: 'particles', name: 'Quantum Dust', badge: 'Partículas' },
  { id: 'antigravity', name: 'Antigravity Flow', badge: 'Gravidade Zero' },
  { id: 'floatinglines', name: 'Floating Lines', badge: 'Minimal' },
  { id: 'silk', name: 'Cyber Silk', badge: 'Tecido' },
  { id: 'plasma', name: 'Plasma Core', badge: 'Energia' },
  { id: 'liquidether', name: 'Liquid Ether', badge: 'Fluido' },
  { id: 'liquidchrome', name: 'Liquid Chrome', badge: 'Metálico' },
  { id: 'orb', name: 'Quantum Orb', badge: 'Esfera' },
  { id: 'prism', name: 'Glass Prism', badge: 'Óptica' },
  { id: 'prismaticburst', name: 'Prismatic Burst', badge: 'Refração' },
  { id: 'lightning', name: 'Tesla Lightning', badge: 'Descarga' },
  { id: 'radar', name: 'Telemetry Radar', badge: 'Scanner' },
  { id: 'ripplegrid', name: 'Ripple Grid', badge: 'Matriz' },
  { id: 'pixelblast', name: 'Pixel Blast', badge: 'Digital' },
  { id: 'magicrings', name: 'Magic Rings', badge: 'Orbital' },
  { id: 'gridscan', name: 'Grid Scan', badge: 'Cyber' },
  { id: 'linewaves', name: 'Line Waves', badge: 'Ondas' },
  { id: 'acidsquares', name: 'Acid Squares', badge: 'Geométrico' },
  { id: 'galaxybits', name: 'Galaxy Bits', badge: 'Cosmos' },
];

// Mock Single E-Commerce Website Dataset (Showcase Demo)
const MOCK_WEBSITES = [
  {
    id: 'quantum-commerce',
    name: 'Quantum Commerce Engine',
    domain: 'store.quantum-engine.com',
    baseViews: 4282880,
    baseVisitors: 1257760,
    baseVisits: 1667680,
    bounceRate: 24.1,
    avgDurationSec: 285,
    activeUsers: 348,
    pages: [
      { path: '/shop/featured', label: 'Catálogo de Produtos em Destaque', count: 122400, pct: 32.0 },
      { path: '/cart', label: 'Carrinho de Compras', count: 76500, pct: 20.0 },
      { path: '/checkout/instant', label: 'Checkout One-Click Seguro', count: 57360, pct: 15.0 },
      { path: '/deals/black-edition', label: 'Ofertas Limitadas Black Edition', count: 45880, pct: 12.0 },
      { path: '/order/confirmed', label: 'Pedido Confirmado / Sucesso', count: 38240, pct: 10.0 },
      { path: '/lookbook/summer-2026', label: 'Lookbook Verão 2026', count: 26760, pct: 7.0 },
      { path: '/support/tracking', label: 'Rastreamento de Pedido', count: 15260, pct: 4.0 },
    ],
    referrers: [
      { domain: 'instagram.com', label: 'Instagram Ads & Reels', count: 133840, pct: 35.0, icon: '📸' },
      { domain: 'google.com', label: 'Google Shopping & PMax', count: 107072, pct: 28.0, icon: '🔍' },
      { domain: 'tiktok.com', label: 'TikTok Creator Links', count: 68832, pct: 18.0, icon: '🎵' },
      { domain: 'x.com', label: 'X / Twitter Comunidade', count: 42084, pct: 11.0, icon: '🐦' },
      { domain: 'direct', label: 'Tráfego Direto & App Mobile', count: 30592, pct: 8.0, icon: '🔗' },
    ],
    browsers: [
      { name: 'Safari Mobile', count: 172080, pct: 45.0, icon: '🧭' },
      { name: 'Chrome', count: 152960, pct: 40.0, icon: '🌐' },
      { name: 'Firefox', count: 38240, pct: 10.0, icon: '🦊' },
      { name: 'Edge', count: 19120, pct: 5.0, icon: '🌊' },
    ],
    os: [
      { name: 'iOS', count: 191200, pct: 50.0, icon: '📱' },
      { name: 'Android', count: 95600, pct: 25.0, icon: '🤖' },
      { name: 'macOS', count: 57360, pct: 15.0, icon: '🍎' },
      { name: 'Windows', count: 38240, pct: 10.0, icon: '🪟' },
    ],
    devices: [
      { name: 'Smartphone / Mobile', count: 3212160, pct: 75.0, icon: '📱' },
      { name: 'Desktop / Laptop', count: 856576, pct: 20.0, icon: '💻' },
      { name: 'Tablet / iPad', count: 214144, pct: 5.0, icon: '📟' },
    ],
    countries: [
      { name: 'Estados Unidos', code: 'US', flag: '🇺🇸', count: 152960, pct: 40.0 },
      { name: 'Brasil', code: 'BR', flag: '🇧🇷', count: 76480, pct: 20.0 },
      { name: 'Reino Unido', code: 'GB', flag: '🇬🇧', count: 57360, pct: 15.0 },
      { name: 'Alemanha', code: 'DE', flag: '🇩🇪', count: 38240, pct: 10.0 },
      { name: 'Austrália', code: 'AU', flag: '🇦🇺', count: 30592, pct: 8.0 },
      { name: 'França', code: 'FR', flag: '🇫🇷', count: 26760, pct: 7.0 },
    ],
    events: [
      { name: 'view_item', count: 3420100, users: 1150000, rate: '2.150/min', last: 'Há 1s' },
      { name: 'add_to_cart', count: 1284864, users: 842000, rate: '840/min', last: 'Há 3s' },
      { name: 'remove_from_cart', count: 142300, users: 95000, rate: '95/min', last: 'Há 14s' },
      { name: 'initiate_checkout', count: 642432, users: 580000, rate: '420/min', last: 'Há 2s' },
      { name: 'apply_coupon', count: 310200, users: 290000, rate: '190/min', last: 'Há 6s' },
      { name: 'purchase_completed', count: 342630, users: 342000, rate: '215/min', last: 'Há 4s' },
    ],
    sessions: [
      { id: 'ses_ecom_9182', user: 'Cliente #10482', geo: '🇧🇷 São Paulo', platform: 'iOS · Safari Mobile', device: 'Mobile', pages: 9, duration: '5m 12s', time: 'Há 1 min' },
      { id: 'ses_ecom_9181', user: 'Cliente #10481', geo: '🇺🇸 Nova York', platform: 'macOS · Chrome 132', device: 'Desktop', pages: 6, duration: '3m 45s', time: 'Há 3 min' },
      { id: 'ses_ecom_9180', user: 'Cliente #10480', geo: '🇬🇧 Londres', platform: 'iOS · Safari Mobile', device: 'Mobile', pages: 12, duration: '6m 20s', time: 'Há 5 min' },
      { id: 'ses_ecom_9179', user: 'Cliente #10479', geo: '🇩🇪 Berlim', platform: 'Android · Chrome Mobile', device: 'Mobile', pages: 4, duration: '2m 10s', time: 'Há 8 min' },
      { id: 'ses_ecom_9178', user: 'Cliente #10478', geo: '🇧🇷 Belo Horizonte', platform: 'Windows 11 · Edge', device: 'Desktop', pages: 7, duration: '4m 30s', time: 'Há 12 min' },
    ],
    funnel: [
      { step: 1, name: 'Visualização de Vitrine (/shop/featured)', count: 4282880, pct: 100, dropPct: 0, avgTime: '-' },
      { step: 2, name: 'Adição ao Carrinho (/cart)', count: 1284864, pct: 30.0, dropPct: 70.0, avgTime: '35s' },
      { step: 3, name: 'Início de Checkout (/checkout/instant)', count: 642432, pct: 15.0, dropPct: 50.0, avgTime: '1m 05s' },
      { step: 4, name: 'Pagamento Confirmado (/order/confirmed)', count: 342630, pct: 8.0, dropPct: 46.6, avgTime: '2m 15s' },
    ],
    replays: [
      { id: 'rep_ecom_01', sessionId: 'ses_ecom_9182', geo: '🇧🇷 São Paulo', device: 'iPhone 16 / Safari Mobile', duration: '2m 18s', events: 42, path: '/shop/featured ➔ /cart ➔ /order/confirmed' },
      { id: 'rep_ecom_02', sessionId: 'ses_ecom_9181', geo: '🇺🇸 Nova York', device: 'macOS / Chrome', duration: '1m 45s', events: 28, path: '/deals/black-edition ➔ /cart' },
      { id: 'rep_ecom_03', sessionId: 'ses_ecom_9180', geo: '🇬🇧 Londres', device: 'iPhone / Safari', duration: '3m 12s', events: 56, path: '/shop/featured ➔ /lookbook/summer-2026' },
      { id: 'rep_ecom_04', sessionId: 'ses_ecom_9179', geo: '🇩🇪 Berlim', device: 'Galaxy S24 / Chrome', duration: '1m 05s', events: 19, path: '/support/tracking' },
    ],
    goals: [
      { name: 'Compra Finalizada (Checkout)', current: 342630, target: 350000, pct: 97.8, convRate: '8.0%', value: 'R$ 14.892.400' },
      { name: 'Adição ao Carrinho', current: 1284864, target: 1300000, pct: 98.8, convRate: '30.0%', value: 'R$ 38.410.000' },
      { name: 'Ticket Alto (> R$ 400)', current: 198400, target: 200000, pct: 99.2, convRate: '4.6%', value: 'R$ 8.928.000' },
    ],
    utm: [
      { source: 'instagram', medium: 'reels_ad', campaign: 'summer_drop_2026', visitors: 133840, views: 428200, conv: 14280, convRate: '10.66%' },
      { source: 'google', medium: 'shopping', campaign: 'smart_pmax_brazil', visitors: 107072, views: 342600, conv: 9850, convRate: '9.19%' },
      { source: 'tiktok', medium: 'spark_ads', campaign: 'viral_sneaker_v2', visitors: 68832, views: 198400, conv: 5420, convRate: '7.87%' },
      { source: 'klaviyo', medium: 'abandoned_cart', campaign: 'flow_recovery_v3', visitors: 42084, views: 112500, conv: 4890, convRate: '11.61%' },
    ],
    attribution: [
      { channel: 'Instagram & TikTok Ads', first: 48.2, last: 38.5, linear: 42.4, visitors: 133840 },
      { channel: 'Google Shopping (PMax)', first: 28.6, last: 35.1, linear: 31.8, visitors: 107072 },
      { channel: 'Email Marketing (Klaviyo)', first: 5.4, last: 14.8, linear: 11.2, visitors: 42084 },
      { channel: 'Tráfego Direto & App Mobile', first: 17.8, last: 11.6, linear: 14.6, visitors: 30592 },
    ],
    links: [
      { slug: 'umami.sh/quantum-drop', target: 'https://store.quantum-engine.com/deals/black-edition', clicks: 142890, unique: 98410, created: '2026-11-20' },
      { slug: 'umami.sh/reels-promo', target: 'https://store.quantum-engine.com/shop/featured?utm_source=instagram', clicks: 84320, unique: 64910, created: '2026-11-22' },
      { slug: 'umami.sh/summer-look', target: 'https://store.quantum-engine.com/lookbook/summer-2026', clicks: 38210, unique: 29180, created: '2026-11-25' },
    ],
    pixels: [
      { name: 'Pixel Email Confirmação de Pedido', code: 'https://umami-demo-omega.vercel.app/pixel/ecom_order.gif', fires: 342630, unique: 318420, rate: '92.9%' },
      { name: 'Pixel Newsletter Carrinho Abandonado', code: 'https://umami-demo-omega.vercel.app/pixel/ecom_abandon.gif', fires: 184200, unique: 142910, rate: '77.5%' },
    ],
    teams: [
      { name: 'Mateus Celestino', email: '202405039459@alunos.estacio.br', role: 'Proprietário (Owner)', status: 'Ativo', avatar: 'MC' },
      { name: 'Gerência de E-commerce', email: 'ecommerce@quantum-store.com', role: 'Administrador', status: 'Ativo', avatar: 'GE' },
      { name: 'Marketing de Performance', email: 'traffic@quantum-store.com', role: 'Analista', status: 'Ativo', avatar: 'MP' },
    ]
  }
];

export class UmamiDemoApp {
  constructor() {
    this.currentSiteIndex = 0;
    this.currentTimeRange = '7d';
    this.currentEntity = 'websites';
    this.currentView = 'overview';
    const savedShader = localStorage.getItem('mcp_os_shader');
    this.activeShader = SHADER_PRESETS.some(p => p.id === savedShader) ? savedShader : 'auto';
    this.shaderCycleInterval = null;
    this.shaderCycleQueue = [];
    this.shaderCycleIndex = 0;
    this.isReplayPlaying = false;
    this.replayProgress = 0;
    this.replayInterval = null;

    this.init();
  }

  get site() {
    return MOCK_WEBSITES[this.currentSiteIndex] || MOCK_WEBSITES[0];
  }

  init() {
    const appShell = document.getElementById('app-shell');
    if (appShell) appShell.classList.add('revealed', 'visible');
    document.body.classList.add('revealed', 'visible');

    this.setupBootSequence();
    this.setupShaderEngine();
    this.startShader(this.activeShader);
    this.setupNavigation();
    this.setupEntitySwitcher();
    this.setupWebsiteSwitcher();
    this.setupTimeRange();
    this.setupBreakdownTabs();
    this.setupLiveSimulation();
    this.setupChart();
    this.setupModal();
    this.setupReplayPlayer();
    this.setupSettingsSnippet();

    this.renderAllViews();
  }

  // =========================================================
  // 1. BOOT SEQUENCE
  // =========================================================
  setupBootSequence() {
    const splash = document.getElementById('demo-splash-screen');
    const appShell = document.getElementById('app-shell');
    const progressBar = document.getElementById('demo-progress-bar');
    const progressPct = document.getElementById('demo-progress-pct');
    const progressStatus = document.getElementById('demo-progress-status');
    const btnEnter = document.getElementById('btn-enter-demo');

    const dismissSplash = () => {
      if (splash) {
        splash.classList.add('hidden', 'fade-out', 'dismissed');
        splash.style.opacity = '0';
        splash.style.pointerEvents = 'none';
        splash.style.display = 'none';
      }
      if (appShell) appShell.classList.add('visible');
    };

    // Permite fechar a qualquer instante clicando no botão ou teclando Enter/Espaço/Escape
    if (btnEnter) {
      btnEnter.addEventListener('click', dismissSplash);
    }
    if (splash) {
      splash.addEventListener('click', (e) => {
        if (e.target === splash || e.target.closest('#btn-enter-demo')) {
          dismissSplash();
        }
      });
    }
    window.addEventListener('keydown', (e) => {
      if (['Enter', 'Space', 'Escape'].includes(e.code) && splash && !splash.classList.contains('hidden')) {
        dismissSplash();
      }
    });

    const bootSteps = [
      { pct: 25, status: 'ALOCANDO BUFFERS DE TELEMETRIA...', lineId: 'boot-line-1' },
      { pct: 55, status: 'CARREGANDO 34 SHADERS WEBGL GPU...', lineId: 'boot-line-2' },
      { pct: 85, status: 'SINTETIZANDO DATASETS DE ALTA FIDELIDADE...', lineId: 'boot-line-3' },
      { pct: 100, status: 'PIPELINE PRONTO PARA EXPLORAÇÃO.', lineId: 'boot-line-4' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < bootSteps.length) {
        const step = bootSteps[currentStep];
        if (progressBar) progressBar.style.width = step.pct + '%';
        if (progressPct) progressPct.textContent = step.pct + '%';
        if (progressStatus) progressStatus.textContent = step.status;
        const line = document.getElementById(step.lineId);
        if (line) line.classList.add('active');
        currentStep++;
      } else {
        clearInterval(interval);
        if (btnEnter) btnEnter.classList.add('ready');
        // Transiciona automaticamente após a conclusão para o usuário não ficar preso
        setTimeout(dismissSplash, 400);
      }
    }, 180);
  }

  // =========================================================
  // 1B. SHADER ENGINE (34 WEBGL SHADERS)
  // =========================================================
  setupShaderEngine() {
    const triggerBtn = document.getElementById('shader-switcher-btn');
    const dropdown = document.getElementById('shader-dropdown');
    const currentName = document.getElementById('current-shader-name');

    if (!triggerBtn || !dropdown) return;

    dropdown.innerHTML = '';
    SHADER_PRESETS.forEach(preset => {
      const opt = document.createElement('div');
      opt.className = `shader-opt ${preset.id === this.activeShader ? 'selected' : ''}`;
      opt.dataset.shaderId = preset.id;
      opt.innerHTML = `
        <span style="display:flex; align-items:center; gap:8px;">
          <span style="width:6px; height:6px; border-radius:50%; background:#38bdf8;"></span>
          ${preset.name}
        </span>
        <span class="shader-badge">${preset.badge}</span>
      `;
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        this.switchShader(preset.id);
        dropdown.classList.remove('active');
      });
      dropdown.appendChild(opt);
    });

    const activePreset = SHADER_PRESETS.find(p => p.id === this.activeShader) || SHADER_PRESETS[0];
    if (currentName) currentName.textContent = activePreset.name;

    triggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      dropdown.classList.remove('active');
    });
  }

  switchShader(shaderId) {
    this.activeShader = shaderId;
    localStorage.setItem('mcp_os_shader', shaderId);

    const currentName = document.getElementById('current-shader-name');
    const activePreset = SHADER_PRESETS.find(p => p.id === shaderId) || SHADER_PRESETS[0];
    if (currentName) currentName.textContent = activePreset.name;

    const opts = document.querySelectorAll('.shader-opt');
    opts.forEach(opt => {
      opt.classList.toggle('selected', opt.dataset.shaderId === activePreset.id);
    });

    this.startShader(shaderId);
  }

  renderSingleShader(shaderId) {
    const safeRender = () => {
      try {
        if (typeof window.renderWebGLBackground === 'function') {
          window.renderWebGLBackground(shaderId);
        }
      } catch (err) {
        console.warn('WebGL shader render skipped:', err);
      }
    };
    if (typeof window !== 'undefined' && typeof window.renderWebGLBackground === 'function') {
      safeRender();
    } else if (typeof window !== 'undefined') {
      setTimeout(safeRender, 150);
    }
  }

  startShader(shaderId) {
    if (this.shaderCycleInterval) {
      clearInterval(this.shaderCycleInterval);
      this.shaderCycleInterval = null;
    }

    if (shaderId === 'auto') {
      const cycleList = SHADER_PRESETS.filter(p => p.id !== 'auto');
      const shuffleQueue = (list, lastPlayedId = null) => {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        if (lastPlayedId && arr.length > 1 && arr[0].id === lastPlayedId) {
          const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
          [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
        }
        return arr;
      };
      this.shaderCycleQueue = shuffleQueue(cycleList);
      this.shaderCycleIndex = 0;
      const renderNext = () => {
        if (typeof document !== 'undefined' && document.hidden) return;
        if (this.activeShader !== 'auto' || cycleList.length === 0) return;
        const preset = this.shaderCycleQueue[this.shaderCycleIndex];
        this.shaderCycleIndex++;
        if (this.shaderCycleIndex >= this.shaderCycleQueue.length) {
          this.shaderCycleQueue = shuffleQueue(cycleList, preset.id);
          this.shaderCycleIndex = 0;
        }
        this.renderSingleShader(preset.id);
      };
      this.shaderCycleInterval = setInterval(renderNext, 3000);
      renderNext();
      return;
    }

    this.renderSingleShader(shaderId);
  }

  // =========================================================
  // 2. NAVEGAÇÃO ENTRE ENTIDADES E SUB-VIEWS
  // =========================================================
  setupNavigation() {
    // Subtabs na barra de categorias
    const subtabs = document.querySelectorAll('.nav-subtab');
    subtabs.forEach(tab => {
      tab.addEventListener('click', () => {
        subtabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const view = tab.getAttribute('data-view');
        this.switchView(view);
      });
    });

    // Refresh Button
    const refreshBtn = document.getElementById('refresh-data-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        refreshBtn.style.transform = 'rotate(360deg)';
        refreshBtn.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        setTimeout(() => {
          refreshBtn.style.transform = 'none';
          refreshBtn.style.transition = 'none';
        }, 600);
        this.renderAllViews();
      });
    }
  }

  setupEntitySwitcher() {
    const trigger = document.getElementById('entity-selector-trigger');
    const dropdown = document.getElementById('entity-dropdown');
    const entityName = document.getElementById('current-entity-name');
    const websitePicker = document.getElementById('website-picker-wrap');
    const websiteSubnav = document.getElementById('website-subnav-panel');

    if (trigger && dropdown) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
      });

      document.addEventListener('click', () => dropdown.classList.remove('active'));

      dropdown.querySelectorAll('.website-opt').forEach(opt => {
        opt.addEventListener('click', () => {
          const entity = opt.getAttribute('data-entity');
          this.currentEntity = entity;
          if (entityName) entityName.textContent = opt.querySelector('.website-opt-title').textContent.split(' ')[0];
          dropdown.querySelectorAll('.website-opt').forEach(o => o.classList.remove('active'));
          opt.classList.add('active');

          if (entity === 'websites') {
            if (websitePicker) websitePicker.style.display = 'block';
            if (websiteSubnav) websiteSubnav.style.display = 'block';
            this.switchView('overview');
          } else {
            if (websitePicker) websitePicker.style.display = 'none';
            if (websiteSubnav) websiteSubnav.style.display = 'none';
            this.switchView(entity);
          }
        });
      });
    }
  }

  setupWebsiteSwitcher() {
    const trigger = document.getElementById('website-selector-trigger');
    const dropdown = document.getElementById('website-dropdown');
    const currentName = document.getElementById('current-website-name');

    if (!trigger || !dropdown) return;

    dropdown.innerHTML = '';
    MOCK_WEBSITES.forEach((w, idx) => {
      const opt = document.createElement('div');
      opt.className = `website-opt ${idx === this.currentSiteIndex ? 'active' : ''}`;
      opt.innerHTML = `
        <div class="website-opt-title">${w.name}</div>
        <div class="website-opt-domain">${w.domain}</div>
      `;
      opt.addEventListener('click', () => {
        this.currentSiteIndex = idx;
        if (currentName) currentName.textContent = w.name;
        document.querySelectorAll('#website-dropdown .website-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        this.renderAllViews();
      });
      dropdown.appendChild(opt);
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => dropdown.classList.remove('active'));
  }

  setupTimeRange() {
    const btns = document.querySelectorAll('.range-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentTimeRange = btn.getAttribute('data-range');
        this.renderAllViews();
      });
    });
  }

  setupBreakdownTabs() {
    const pageTabs = document.querySelectorAll('.pages-tab-btn');
    pageTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        pageTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderPagesList();
      });
    });

    const refTabs = document.querySelectorAll('.ref-tab-btn');
    refTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        refTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderReferrersList();
      });
    });
  }

  switchView(view) {
    this.currentView = view;
    const allSections = document.querySelectorAll('.content-view-section');
    allSections.forEach(sec => sec.style.display = 'none');

    const targetSection = document.getElementById(`${view}-section`);
    if (targetSection) {
      targetSection.style.display = 'flex';
    }

    // Marca a subtab correta se aplicável
    document.querySelectorAll('.nav-subtab').forEach(tab => {
      if (tab.getAttribute('data-view') === view) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    // Renderiza a view correspondente
    this.renderActiveView(view);
  }

  renderActiveView(view) {
    switch (view) {
      case 'overview':
        this.renderOverview();
        break;
      case 'events':
        this.renderEventsTable();
        break;
      case 'sessions':
        this.renderSessionsTable();
        break;
      case 'realtime':
        // Radar ativo
        break;
      case 'performance':
        // Vitals
        break;
      case 'compare':
        // Comparação
        break;
      case 'breakdown':
        this.renderBreakdownMatrix();
        break;
      case 'funnels':
        this.renderFunnels();
        break;
      case 'retention':
        this.renderRetentionMatrix();
        break;
      case 'replays':
        this.renderReplaysTable();
        break;
      case 'goals':
        this.renderGoalsTable();
        break;
      case 'journeys':
        this.renderJourneys();
        break;
      case 'cohorts':
        this.renderCohortsTable();
        break;
      case 'utm':
        this.renderUtmTable();
        break;
      case 'revenue':
        // Revenue já preenchido
        break;
      case 'attribution':
        this.renderAttributionTable();
        break;
      case 'websites':
        this.renderWebsitesDirectory();
        break;
      case 'links':
        this.renderLinksTable();
        break;
      case 'pixels':
        this.renderPixelsTable();
        break;
      case 'boards':
        this.renderBoardsGrid();
        break;
      case 'teams':
        this.renderTeamsTable();
        break;
    }
  }

  renderAllViews() {
    this.renderOverview();
    this.renderEventsTable();
    this.renderSessionsTable();
    this.renderFunnels();
    this.renderRetentionMatrix();
    this.renderReplaysTable();
    this.renderGoalsTable();
    this.renderJourneys();
    this.renderCohortsTable();
    this.renderUtmTable();
    this.renderAttributionTable();
    this.renderWebsitesDirectory();
    this.renderLinksTable();
    this.renderPixelsTable();
    this.renderBoardsGrid();
    this.renderTeamsTable();
  }

  // =========================================================
  // 3. RENDERIZADORES DAS VIEWS
  // =========================================================

  renderOverview() {
    const s = this.site;
    const title = document.getElementById('active-site-title');
    const domain = document.getElementById('active-site-domain');
    if (title) title.textContent = s.name;
    if (domain) domain.textContent = s.domain;

    const views = document.getElementById('metric-views-val');
    const visitors = document.getElementById('metric-visitors-val');
    const visits = document.getElementById('metric-visits-val');
    const bounce = document.getElementById('metric-bounce-val');
    const duration = document.getElementById('metric-duration-val');

    if (views) views.textContent = s.baseViews.toLocaleString('pt-BR');
    if (visitors) visitors.textContent = s.baseVisitors.toLocaleString('pt-BR');
    if (visits) visits.textContent = s.baseVisits.toLocaleString('pt-BR');
    if (bounce) bounce.textContent = `${s.bounceRate}%`;
    if (duration) duration.textContent = `${Math.floor(s.avgDurationSec / 60)}m ${s.avgDurationSec % 60}s`;

    this.renderPagesList();
    this.renderReferrersList();
    this.renderBrowsersList();
    this.renderOSList();
    this.renderCountriesList();
    this.renderEventsList();
    this.renderDevicesList();
    this.drawAnalyticsChart();
  }

  renderPagesList() {
    const container = document.getElementById('pages-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.pages.forEach(p => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-bar-fill" style="width: ${p.pct}%;"></div>
        <div class="data-label-group">
          <span class="data-label mono">${p.path}</span>
        </div>
        <div class="data-value-group">
          <span>${p.count.toLocaleString('pt-BR')}</span>
          <span class="data-pct">${p.pct}%</span>
        </div>
      `;
      container.appendChild(row);
    });
  }

  renderReferrersList() {
    const container = document.getElementById('referrers-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.referrers.forEach(r => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-bar-fill" style="width: ${r.pct}%;"></div>
        <div class="data-label-group">
          <span class="data-icon">${r.icon}</span>
          <span class="data-label">${r.domain}</span>
        </div>
        <div class="data-value-group">
          <span>${r.count.toLocaleString('pt-BR')}</span>
          <span class="data-pct">${r.pct}%</span>
        </div>
      `;
      container.appendChild(row);
    });
  }

  renderBrowsersList() {
    const container = document.getElementById('browsers-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.browsers.forEach(b => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-bar-fill" style="width: ${b.pct}%;"></div>
        <div class="data-label-group"><span class="data-icon">${b.icon}</span><span class="data-label">${b.name}</span></div>
        <div class="data-value-group"><span>${b.count.toLocaleString('pt-BR')}</span><span class="data-pct">${b.pct}%</span></div>
      `;
      container.appendChild(row);
    });
  }

  renderOSList() {
    const container = document.getElementById('os-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.os.forEach(o => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-bar-fill" style="width: ${o.pct}%;"></div>
        <div class="data-label-group"><span class="data-icon">${o.icon}</span><span class="data-label">${o.name}</span></div>
        <div class="data-value-group"><span>${o.count.toLocaleString('pt-BR')}</span><span class="data-pct">${o.pct}%</span></div>
      `;
      container.appendChild(row);
    });
  }

  renderCountriesList() {
    const container = document.getElementById('countries-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.countries.forEach(c => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-bar-fill" style="width: ${c.pct}%;"></div>
        <div class="data-label-group"><span class="data-icon">${c.flag}</span><span class="data-label">${c.name}</span></div>
        <div class="data-value-group"><span>${c.count.toLocaleString('pt-BR')}</span><span class="data-pct">${c.pct}%</span></div>
      `;
      container.appendChild(row);
    });
  }

  renderEventsList() {
    const container = document.getElementById('events-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.events.forEach(e => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-label-group"><span class="data-icon" style="color:#38bdf8;">⚡</span><span class="data-label mono">${e.name}</span></div>
        <div class="data-value-group"><span>${e.count.toLocaleString('pt-BR')}</span><span class="data-pct" style="color:#34d399;">${e.rate}</span></div>
      `;
      container.appendChild(row);
    });
  }

  renderDevicesList() {
    const container = document.getElementById('devices-breakdown-list');
    if (!container) return;
    container.innerHTML = '';
    this.site.devices.forEach(d => {
      const row = document.createElement('div');
      row.className = 'data-row';
      row.innerHTML = `
        <div class="data-bar-fill" style="width: ${d.pct}%;"></div>
        <div class="data-label-group"><span class="data-icon">${d.icon}</span><span class="data-label">${d.name}</span></div>
        <div class="data-value-group"><span>${d.count.toLocaleString('pt-BR')}</span><span class="data-pct">${d.pct}%</span></div>
      `;
      container.appendChild(row);
    });
  }

  renderEventsTable() {
    const tbody = document.getElementById('events-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.events.forEach(e => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono" style="font-weight:700; color:#fff;">⚡ ${e.name}</td>
        <td>${e.count.toLocaleString('pt-BR')}</td>
        <td>${e.users.toLocaleString('pt-BR')}</td>
        <td class="mono" style="color:#34d399;">${e.rate}</td>
        <td style="color:var(--text-tertiary);">${e.last}</td>
        <td><button class="table-btn" onclick="alert('Payload do evento: { name: \'${e.name}\', timestamp: Date.now(), website_id: \'${this.site.id}\' }')">Inspecionar</button></td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderSessionsTable() {
    const tbody = document.getElementById('sessions-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.sessions.forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="width:28px; height:28px; border-radius:50%; background:#38bdf8; color:#000; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:11px;">${s.user.charAt(0)}</div>
            <div>
              <div style="font-weight:600; color:#fff;">${s.user}</div>
              <div class="mono" style="font-size:10px; color:var(--text-tertiary);">${s.id}</div>
            </div>
          </div>
        </td>
        <td>${s.geo}</td>
        <td>${s.platform}</td>
        <td><span class="status-badge blue">${s.device}</span></td>
        <td>${s.pages} páginas</td>
        <td class="mono" style="color:#34d399;">${s.duration}</td>
        <td style="color:var(--text-tertiary);">${s.time}</td>
        <td><button class="table-btn active btn-session-detail" data-id="${s.id}">Ver Sessão</button></td>
      `;
      tr.querySelector('.btn-session-detail').addEventListener('click', () => this.openSessionDetail(s));
      tbody.appendChild(tr);
    });
  }

  renderFunnels() {
    const container = document.getElementById('funnel-steps-container');
    if (!container) return;
    container.innerHTML = '';
    this.site.funnel.forEach(step => {
      const card = document.createElement('div');
      card.className = 'funnel-step-card';
      card.innerHTML = `
        <div class="funnel-step-header">
          <div class="funnel-step-title">
            <span class="funnel-step-num">${step.step}</span>
            <span>${step.name}</span>
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            ${step.dropPct > 0 ? `<span class="funnel-drop-badge">↓ -${step.dropPct}% abandono</span>` : ''}
            <span class="mono" style="font-size:14px; font-weight:700; color:#fff;">${step.count.toLocaleString('pt-BR')}</span>
            <span class="status-badge purple mono">${step.pct}%</span>
          </div>
        </div>
        <div class="funnel-bar-track">
          <div class="funnel-bar-fill" style="width: ${step.pct}%;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-tertiary);">
          <span>Tempo Médio na Etapa: ${step.avgTime}</span>
          <span>Conversão Relativa: ${step.pct}%</span>
        </div>
      `;
      container.appendChild(card);
    });
  }

  renderRetentionMatrix() {
    const container = document.getElementById('retention-cohort-matrix');
    if (!container) return;
    const days = [0, 1, 2, 3, 4, 5, 6, 7, 14, 21, 28];
    const cohorts = [
      { date: 'Semana 47 (17 Nov)', users: 14210, rates: [100, 48.2, 38.5, 32.1, 28.4, 25.1, 22.8, 20.4, 16.2, 14.1, 12.8] },
      { date: 'Semana 46 (10 Nov)', users: 12890, rates: [100, 46.8, 36.2, 30.8, 26.9, 24.0, 21.5, 19.8, 15.4, 13.5, 11.9] },
      { date: 'Semana 45 (03 Nov)', users: 11450, rates: [100, 45.1, 35.4, 29.5, 25.4, 22.8, 20.1, 18.9, 14.8, 12.6, 11.2] },
      { date: 'Semana 44 (27 Out)', users: 9800, rates: [100, 44.0, 33.8, 28.1, 24.2, 21.5, 19.2, 17.8, 13.9, 11.8, 10.5] }
    ];

    let html = `
      <div class="retention-grid" style="grid-template-columns: 180px repeat(${days.length}, 1fr);">
        <div class="retention-cell header">Coorte / Data</div>
    `;
    days.forEach(d => {
      html += `<div class="retention-cell header">${d === 0 ? 'Dia 0' : 'Dia ' + d}</div>`;
    });

    cohorts.forEach(c => {
      html += `<div class="retention-cell date">${c.date}<br><span style="font-size:10px; color:var(--text-tertiary);">${c.users.toLocaleString('pt-BR')} visitantes</span></div>`;
      c.rates.forEach(rate => {
        const alpha = Math.min(0.85, Math.max(0.08, rate / 100));
        html += `<div class="retention-cell" style="background: rgba(167, 139, 250, ${alpha}); color:#fff;">${rate}%</div>`;
      });
    });

    html += '</div>';
    container.innerHTML = html;
  }

  renderReplaysTable() {
    const tbody = document.getElementById('replays-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.replays.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono" style="font-weight:700; color:#fff;">${r.id}</td>
        <td class="mono" style="color:var(--text-tertiary);">${r.sessionId}</td>
        <td>${r.geo}</td>
        <td>${r.device}</td>
        <td class="mono" style="color:#34d399;">${r.duration}</td>
        <td>${r.events} eventos</td>
        <td class="mono" style="font-size:11px; color:#38bdf8;">${r.path}</td>
        <td><button class="table-btn active btn-watch-replay" data-id="${r.id}">▶ Assistir Replay</button></td>
      `;
      tr.querySelector('.btn-watch-replay').addEventListener('click', () => this.openReplayModal(r));
      tbody.appendChild(tr);
    });
  }

  renderGoalsTable() {
    const tbody = document.getElementById('goals-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.goals.forEach(g => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:700; color:#fff;">🎯 ${g.name}</td>
        <td style="width:240px;">
          <div class="funnel-bar-track">
            <div class="funnel-bar-fill" style="width:${g.pct}%;"></div>
          </div>
        </td>
        <td>${g.current.toLocaleString('pt-BR')} / ${g.target.toLocaleString('pt-BR')} (${g.pct}%)</td>
        <td class="mono" style="color:#34d399;">${g.convRate}</td>
        <td class="mono" style="font-weight:700; color:#38bdf8;">${g.value}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderJourneys() {
    const container = document.getElementById('journeys-graph-container');
    if (!container) return;
    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap;">
        <div class="glass-panel" style="flex:1; padding:18px; min-width:260px;">
          <div style="font-size:11px; color:var(--text-tertiary); text-transform:uppercase; margin-bottom:8px;">Etapa 1: Ponto de Entrada</div>
          <div style="font-weight:700; color:#fff; font-size:15px;" class="mono">/ (Landing Page)</div>
          <div style="font-size:12px; color:#34d399; margin-top:4px;">248.930 acessos (100%)</div>
        </div>
        <div style="display:flex; align-items:center; color:var(--text-tertiary);">➔</div>
        <div class="glass-panel" style="flex:1; padding:18px; min-width:260px;">
          <div style="font-size:11px; color:var(--text-tertiary); text-transform:uppercase; margin-bottom:8px;">Etapa 2: Exploração de Valor</div>
          <div style="font-weight:700; color:#fff; font-size:15px;" class="mono">/pricing (42.4%)</div>
          <div style="font-size:12px; color:var(--text-secondary); margin-top:4px;">105.546 transições</div>
        </div>
        <div style="display:flex; align-items:center; color:var(--text-tertiary);">➔</div>
        <div class="glass-panel" style="flex:1; padding:18px; min-width:260px;">
          <div style="font-size:11px; color:var(--text-tertiary); text-transform:uppercase; margin-bottom:8px;">Etapa 3: Conversão Final</div>
          <div style="font-weight:700; color:#fff; font-size:15px;" class="mono">/signup ➔ Checkout</div>
          <div style="font-size:12px; color:#38bdf8; margin-top:4px;">12.944 pagamentos aprovados</div>
        </div>
      </div>
    `;
  }

  renderCohortsTable() {
    const tbody = document.getElementById('cohorts-table-body');
    if (!tbody) return;
    tbody.innerHTML = `
      <tr><td class="mono">Semana 47 (17 Nov)</td><td>14.210</td><td class="mono" style="color:#34d399;">48.2%</td><td class="mono" style="color:#34d399;">38.5%</td><td class="mono" style="color:#34d399;">32.1%</td><td class="mono" style="color:#34d399;">28.4%</td></tr>
      <tr><td class="mono">Semana 46 (10 Nov)</td><td>12.890</td><td class="mono" style="color:#34d399;">46.8%</td><td class="mono" style="color:#34d399;">36.2%</td><td class="mono" style="color:#34d399;">30.8%</td><td class="mono" style="color:#34d399;">26.9%</td></tr>
      <tr><td class="mono">Semana 45 (03 Nov)</td><td>11.450</td><td class="mono" style="color:#34d399;">45.1%</td><td class="mono" style="color:#34d399;">35.4%</td><td class="mono" style="color:#34d399;">29.5%</td><td class="mono" style="color:#34d399;">25.4%</td></tr>
    `;
  }

  renderUtmTable() {
    const tbody = document.getElementById('utm-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.utm.forEach(u => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono" style="font-weight:700; color:#fff;">${u.source}</td>
        <td><span class="status-badge purple">${u.medium}</span></td>
        <td class="mono">${u.campaign}</td>
        <td>${u.visitors.toLocaleString('pt-BR')}</td>
        <td>${u.views.toLocaleString('pt-BR')}</td>
        <td>${u.conv.toLocaleString('pt-BR')}</td>
        <td class="mono" style="font-weight:700; color:#34d399;">${u.convRate}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderAttributionTable() {
    const tbody = document.getElementById('attribution-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.attribution.forEach(a => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:600; color:#fff;">${a.channel}</td>
        <td class="mono" style="color:#38bdf8;">${a.first}%</td>
        <td class="mono" style="color:#38bdf8;">${a.last}%</td>
        <td class="mono" style="color:#34d399;">${a.linear}%</td>
        <td>${a.visitors.toLocaleString('pt-BR')}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderLinksTable() {
    const tbody = document.getElementById('links-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.links.forEach(l => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono" style="font-weight:700; color:#38bdf8;">${l.slug}</td>
        <td class="mono" style="font-size:11px; color:var(--text-secondary);">${l.target}</td>
        <td class="mono" style="font-weight:700; color:#fff;">${l.clicks.toLocaleString('pt-BR')}</td>
        <td class="mono" style="color:#34d399;">${l.unique.toLocaleString('pt-BR')}</td>
        <td style="color:var(--text-tertiary);">${l.created}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderPixelsTable() {
    const tbody = document.getElementById('pixels-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.pixels.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:700; color:#fff;">${p.name}</td>
        <td><code class="mono" style="font-size:10px; color:#38bdf8;">${p.code}</code></td>
        <td>${p.fires.toLocaleString('pt-BR')}</td>
        <td>${p.unique.toLocaleString('pt-BR')}</td>
        <td class="mono" style="font-weight:700; color:#34d399;">${p.rate}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderBoardsGrid() {
    const container = document.getElementById('boards-grid');
    if (!container) return;
    container.innerHTML = `
      <div class="glass-panel" style="padding:22px; cursor:pointer;">
        <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
          <h3 style="font-size:16px; font-weight:700; color:#fff;">Executive Overview Dashboard</h3>
          <span class="status-badge purple">6 WIDGETS</span>
        </div>
        <p style="font-size:12px; color:var(--text-secondary); margin-bottom:16px;">Painel consolidado para C-Level com tráfego, receita bruta e conversão global.</p>
        <div style="font-size:11px; color:var(--text-tertiary);">Última sincronização: Hoje às 12:30</div>
      </div>
      <div class="glass-panel" style="padding:22px; cursor:pointer;">
        <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
          <h3 style="font-size:16px; font-weight:700; color:#fff;">Growth & E-commerce Pulse</h3>
          <span class="status-badge blue">8 WIDGETS</span>
        </div>
        <p style="font-size:12px; color:var(--text-secondary); margin-bottom:16px;">Métricas de campanhas UTM, pedidos e transações de alto valor em tempo real.</p>
        <div style="font-size:11px; color:var(--text-tertiary);">Última sincronização: Ontem às 18:00</div>
      </div>
    `;
  }

  renderTeamsTable() {
    const tbody = document.getElementById('teams-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    this.site.teams.forEach(m => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="width:28px; height:28px; border-radius:50%; background:#38bdf8; color:#000; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:11px;">${m.avatar}</div>
            <span style="font-weight:600; color:#fff;">${m.name}</span>
          </div>
        </td>
        <td class="mono" style="font-size:11px;">${m.email}</td>
        <td><span class="status-badge purple">${m.role}</span></td>
        <td><span class="status-badge green">${m.status}</span></td>
        <td><button class="table-btn">Gerenciar</button></td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderBreakdownMatrix() {
    const cross = document.getElementById('breakdown-cross-list');
    const geo = document.getElementById('breakdown-geo-device-list');
    if (cross) {
      cross.innerHTML = `
        <div class="data-row"><div class="data-label-group"><span class="data-label">Chrome + macOS</span></div><div class="data-value-group"><span>84.200</span><span class="data-pct">33.8%</span></div></div>
        <div class="data-row"><div class="data-label-group"><span class="data-label">Chrome + Windows</span></div><div class="data-value-group"><span>52.600</span><span class="data-pct">21.1%</span></div></div>
        <div class="data-row"><div class="data-label-group"><span class="data-label">Safari + iOS</span></div><div class="data-value-group"><span>42.100</span><span class="data-pct">16.9%</span></div></div>
      `;
    }
    if (geo) {
      geo.innerHTML = `
        <div class="data-row"><div class="data-label-group"><span class="data-label">Brasil + Desktop</span></div><div class="data-value-group"><span>72.400</span><span class="data-pct">29.1%</span></div></div>
        <div class="data-row"><div class="data-label-group"><span class="data-label">EUA + Desktop</span></div><div class="data-value-group"><span>58.900</span><span class="data-pct">23.6%</span></div></div>
        <div class="data-row"><div class="data-label-group"><span class="data-label">Brasil + Mobile</span></div><div class="data-value-group"><span>22.100</span><span class="data-pct">8.8%</span></div></div>
      `;
    }
  }

  renderWebsitesDirectory() {
    const container = document.getElementById('websites-directory-grid');
    if (!container) return;
    container.innerHTML = '';
    MOCK_WEBSITES.forEach((site, idx) => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.padding = '20px';
      card.style.cursor = 'pointer';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div>
            <h3 style="font-size:16px; font-weight:700; color:#fff;">${site.name}</h3>
            <span style="font-size:12px; color:var(--text-tertiary);">${site.domain}</span>
          </div>
          <span style="font-size:10px; font-weight:700; background:rgba(16,185,129,0.15); border:1px solid rgba(16,185,129,0.3); color:#6ee7b7; padding:2px 8px; border-radius:6px;">ATIVO</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:13px; margin-top:16px; border-top:1px solid rgba(255,255,255,0.08); padding-top:12px;">
          <div><div style="color:var(--text-tertiary); font-size:11px;">Visualizações</div><div style="font-weight:700; font-size:16px; color:#fff;">${site.baseViews.toLocaleString('pt-BR')}</div></div>
          <div><div style="color:var(--text-tertiary); font-size:11px;">Visitantes</div><div style="font-weight:700; font-size:16px; color:#fff;">${site.baseVisitors.toLocaleString('pt-BR')}</div></div>
          <div><div style="color:var(--text-tertiary); font-size:11px;">Ao Vivo</div><div style="font-weight:700; font-size:16px; color:#34d399;">${site.activeUsers}</div></div>
        </div>
      `;
      card.addEventListener('click', () => {
        this.currentSiteIndex = idx;
        const trigger = document.getElementById('entity-selector-trigger');
        if (trigger) {
          const optWebsites = document.querySelector('.website-opt[data-entity="websites"]');
          if (optWebsites) optWebsites.click();
        }
      });
      container.appendChild(card);
    });
  }

  // =========================================================
  // 4. REPLAY PLAYER INTERATIVO
  // =========================================================
  setupReplayPlayer() {
    const modal = document.getElementById('replay-player-modal');
    const closeBtn = document.getElementById('close-replay-btn');
    const togglePlay = document.getElementById('replay-toggle-play-btn');
    const playIcon = document.getElementById('replay-play-icon');
    const scrubber = document.getElementById('replay-scrubber');
    const scrubberFill = document.getElementById('replay-scrubber-fill');
    const timerDisplay = document.getElementById('replay-timer-display');
    const cursor = document.getElementById('replay-mouse-cursor');
    const viewport = document.getElementById('replay-viewport');
    const eventsLog = document.getElementById('replay-events-log');

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        this.stopReplaySimulation();
      });
    }

    if (togglePlay) {
      togglePlay.addEventListener('click', () => {
        this.isReplayPlaying = !this.isReplayPlaying;
        if (this.isReplayPlaying) {
          playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
          this.startReplaySimulation();
        } else {
          playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
          this.stopReplaySimulation();
        }
      });
    }

    if (scrubber) {
      scrubber.addEventListener('click', (e) => {
        const rect = scrubber.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        this.replayProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
        if (scrubberFill) scrubberFill.style.width = `${this.replayProgress}%`;
      });
    }
  }

  openReplayModal(replay) {
    const modal = document.getElementById('replay-player-modal');
    const badge = document.getElementById('replay-id-badge');
    const urlBar = document.getElementById('replay-current-url');
    if (badge) badge.textContent = `REPLAY: ${replay.id}`;
    if (urlBar) urlBar.textContent = `https://${this.site.domain}/shop/featured`;
    if (modal) modal.classList.add('active');

    this.replayProgress = 0;
    this.populateReplayEventsLog();
    this.isReplayPlaying = true;
    const playIcon = document.getElementById('replay-play-icon');
    if (playIcon) playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
    this.startReplaySimulation();
  }

  populateReplayEventsLog() {
    const container = document.getElementById('replay-events-log');
    if (!container) return;
    const events = [
      { time: '00:02', text: 'Navegação iniciada: /pricing' },
      { time: '00:14', text: 'Movimento de cursor sobre card Pro' },
      { time: '00:32', text: 'Scroll suave até tabela comparativa' },
      { time: '01:05', text: 'Clique em botão [Assinar Plano Pro]' },
      { time: '01:42', text: 'Redirecionamento para /signup' },
      { time: '02:18', text: 'Fim da sessão (conversão iniciada)' }
    ];
    container.innerHTML = '';
    events.forEach((ev, i) => {
      const item = document.createElement('div');
      item.className = `replay-log-item ${i === 0 ? 'active' : ''}`;
      item.innerHTML = `<span class="mono" style="color:#38bdf8;">${ev.time}</span> <span>${ev.text}</span>`;
      container.appendChild(item);
    });
  }

  startReplaySimulation() {
    this.stopReplaySimulation();
    const cursor = document.getElementById('replay-mouse-cursor');
    const scrubberFill = document.getElementById('replay-scrubber-fill');
    const timerDisplay = document.getElementById('replay-timer-display');
    const viewport = document.getElementById('replay-viewport');

    const keyframes = [
      { x: 30, y: 40 },
      { x: 45, y: 48 },
      { x: 60, y: 70 },
      { x: 35, y: 72, click: true },
      { x: 50, y: 35 },
      { x: 70, y: 60 }
    ];

    let frame = 0;
    this.replayInterval = setInterval(() => {
      if (!this.isReplayPlaying) return;
      this.replayProgress += 2;
      if (this.replayProgress > 100) this.replayProgress = 0;

      if (scrubberFill) scrubberFill.style.width = `${this.replayProgress}%`;
      const currentSec = Math.floor((this.replayProgress / 100) * 138);
      const min = Math.floor(currentSec / 60).toString().padStart(2, '0');
      const sec = (currentSec % 60).toString().padStart(2, '0');
      if (timerDisplay) timerDisplay.textContent = `${min}:${sec} / 02:18`;

      const targetPos = keyframes[frame % keyframes.length];
      if (cursor) {
        cursor.style.left = `${targetPos.x}%`;
        cursor.style.top = `${targetPos.y}%`;
        if (targetPos.click && viewport) {
          const ripple = document.createElement('div');
          ripple.className = 'click-ripple';
          ripple.style.left = `${targetPos.x}%`;
          ripple.style.top = `${targetPos.y}%`;
          viewport.appendChild(ripple);
          setTimeout(() => ripple.remove(), 600);
        }
      }
      frame++;
    }, 400);
  }

  stopReplaySimulation() {
    if (this.replayInterval) clearInterval(this.replayInterval);
    this.replayInterval = null;
  }

  // =========================================================
  // 5. SESSION DETAIL MODAL
  // =========================================================
  openSessionDetail(session) {
    const modal = document.getElementById('session-detail-modal');
    const avatar = document.getElementById('session-modal-avatar');
    const title = document.getElementById('session-modal-title');
    const id = document.getElementById('session-modal-id');
    const geo = document.getElementById('session-modal-geo');
    const platform = document.getElementById('session-modal-platform');
    const duration = document.getElementById('session-modal-duration');
    const timeline = document.getElementById('session-modal-timeline');

    if (avatar) avatar.textContent = session.user.charAt(0);
    if (title) title.textContent = session.user;
    if (id) id.textContent = `ID da Sessão: ${session.id}`;
    if (geo) geo.textContent = session.geo;
    if (platform) platform.textContent = session.platform;
    if (duration) duration.textContent = session.duration;

    if (timeline) {
      timeline.innerHTML = `
        <div style="display:flex; gap:12px; align-items:flex-start; font-size:12px;">
          <span class="mono" style="color:#38bdf8;">12:04:10</span>
          <div><span style="font-weight:600; color:#fff;">Entrada na aplicação:</span> <span class="mono" style="color:#38bdf8;">/</span></div>
        </div>
        <div style="display:flex; gap:12px; align-items:flex-start; font-size:12px;">
          <span class="mono" style="color:#38bdf8;">12:04:35</span>
          <div><span style="font-weight:600; color:#fff;">Navegação para página de planos:</span> <span class="mono" style="color:#38bdf8;">/pricing</span></div>
        </div>
        <div style="display:flex; gap:12px; align-items:flex-start; font-size:12px;">
          <span class="mono" style="color:#38bdf8;">12:05:12</span>
          <div><span style="font-weight:600; color:#fff;">Disparo de evento customizado:</span> <span class="mono" style="color:#34d399;">click_signup</span></div>
        </div>
        <div style="display:flex; gap:12px; align-items:flex-start; font-size:12px;">
          <span class="mono" style="color:#38bdf8;">12:08:22</span>
          <div><span style="font-weight:600; color:#fff;">Sessão finalizada com sucesso.</span></div>
        </div>
      `;
    }

    if (modal) modal.classList.add('active');
    const closeBtn = document.getElementById('close-session-modal-btn');
    if (closeBtn) closeBtn.onclick = () => modal.classList.remove('active');
  }

  // =========================================================
  // 6. COPY SNIPPET
  // =========================================================
  setupSettingsSnippet() {
    const copyBtn = document.getElementById('btn-copy-snippet');
    const snippetCode = document.getElementById('tracking-snippet-code');
    if (copyBtn && snippetCode) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(snippetCode.textContent).then(() => {
          const original = copyBtn.textContent;
          copyBtn.textContent = 'Copiado!';
          setTimeout(() => copyBtn.textContent = original, 2000);
        });
      });
    }
  }

  // =========================================================
  // 7. CHART & CANVAS RENDERING
  // =========================================================
  setupChart() {
    this.drawAnalyticsChart();
    window.addEventListener('resize', () => this.drawAnalyticsChart());
  }

  drawAnalyticsChart() {
    const canvas = document.getElementById('main-analytics-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const points = [
      { v: 120, u: 40 }, { v: 180, u: 65 }, { v: 140, u: 50 }, { v: 220, u: 85 },
      { v: 310, u: 110 }, { v: 280, u: 95 }, { v: 340, u: 130 }, { v: 420, u: 160 },
      { v: 390, u: 145 }, { v: 480, u: 190 }, { v: 520, u: 210 }, { v: 460, u: 175 }
    ];

    const maxVal = 600;
    const stepX = w / (points.length - 1);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const y = (h / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Line 1: Views (Cyan)
    ctx.beginPath();
    points.forEach((pt, idx) => {
      const x = idx * stepX;
      const y = h - (pt.v / maxVal) * (h - 20) - 10;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Line 2: Visitors (Purple)
    ctx.beginPath();
    points.forEach((pt, idx) => {
      const x = idx * stepX;
      const y = h - (pt.u / maxVal) * (h - 20) - 10;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // =========================================================
  // 8. LIVE SIMULATION
  // =========================================================
  setupLiveSimulation() {
    setInterval(() => {
      const countEl = document.getElementById('live-visitor-count');
      const radarCount = document.getElementById('realtime-active-counter');
      const drift = Math.floor(Math.random() * 5) - 2;
      const newCount = Math.max(90, this.site.activeUsers + drift);
      this.site.activeUsers = newCount;
      if (countEl) countEl.textContent = `${newCount} ONLINE`;
      if (radarCount) radarCount.textContent = newCount;
    }, 2400);

    // Live Feed Items
    const feed = document.getElementById('realtime-stream-feed');
    if (!feed) return;
    const locations = ['🇧🇷 São Paulo', '🇺🇸 Ashburn', '🇩🇪 Frankfurt', '🇯🇵 Tóquio', '🇬🇧 Londres'];
    const paths = ['/pricing', '/docs/quickstart', '/dashboard', '/features/ai-agents'];

    setInterval(() => {
      if (this.currentView !== 'overview') return;
      const loc = locations[Math.floor(Math.random() * locations.length)];
      const p = paths[Math.floor(Math.random() * paths.length)];
      const item = document.createElement('div');
      item.className = 'feed-item';
      item.innerHTML = `
        <div class="feed-left">
          <span class="feed-pulse"></span>
          <span class="feed-location">${loc}</span>
          <span class="feed-path mono">${p}</span>
        </div>
        <div class="feed-right">
          <span class="feed-tag mono">NOW</span>
        </div>
      `;
      feed.insertBefore(item, feed.firstChild);
      if (feed.children.length > 8) feed.removeChild(feed.lastChild);
    }, 3200);
  }

  setupModal() {
    const modal = document.getElementById('demo-info-modal');
    const openBtn = document.getElementById('open-demo-info-btn');
    const closeBtn = document.getElementById('close-demo-info-btn');

    if (openBtn && modal) openBtn.addEventListener('click', () => modal.classList.add('active'));
    if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }
  }
}

// Inicialização resiliente a qualquer estado de carregamento do DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.umamiApp = new UmamiDemoApp();
  });
} else {
  window.umamiApp = new UmamiDemoApp();
}
