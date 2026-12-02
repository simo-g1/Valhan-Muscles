(() => {
  'use strict';

  const body = document.body;
  if (!body || body.dataset.page !== 'home') return;

  const root = document.documentElement;
  const hero = document.querySelector('.hook-hero');
  const reducedMotion = typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cleanupLock = () => {
    delete root.dataset.valhanHookIntro;
    root.classList.remove('vhi-mounted');
  };

  const revealHero = () => {
    if (hero) hero.classList.add('vhi-hero-reveal');
  };

  if (reducedMotion) {
    cleanupLock();
    revealHero();
    return;
  }

  const isArabic = () => (window.ValhanLang?.() || root.lang || 'ar') === 'ar';
  const tr = (ar, en) => (isArabic() ? ar : en);

  const existing = document.getElementById('valhan-hook-intro');
  if (existing) existing.remove();

  const CIRCUMFERENCE = 2 * Math.PI * 98; // r = 98 -> ~615.75
  const COUNTER_DURATION = 2200; // ms from 00 -> 100

  const intro = document.createElement('div');
  intro.id = 'valhan-hook-intro';
  intro.setAttribute('role', 'dialog');
  intro.setAttribute('aria-modal', 'true');
  intro.setAttribute('aria-label', tr('مشهد الترحيب — VALHAN MUSCLES', 'Welcome Intro — VALHAN MUSCLES'));

  intro.innerHTML = `
    <div class="vhi-curtain vhi-curtain-top" aria-hidden="true"></div>
    <div class="vhi-curtain vhi-curtain-bottom" aria-hidden="true"></div>
    <div class="vhi-seam" aria-hidden="true"></div>

    <div class="vhi-stage">
      <div class="vhi-core-wrap" aria-hidden="true">
        <span class="vhi-halo"></span>
        <span class="vhi-pulse"></span>
        <svg class="vhi-svg" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
          <g class="vhi-ring-outer">
            <circle cx="130" cy="130" r="118" fill="none" stroke-width="1.25" stroke-dasharray="14 10 4 10" class="vhi-ring-stroke" />
            <line x1="130" y1="6" x2="130" y2="18" stroke-width="2" class="vhi-ring-accent" />
            <line x1="130" y1="242" x2="130" y2="254" stroke-width="2" class="vhi-ring-accent" />
            <line x1="6" y1="130" x2="18" y2="130" stroke-width="2" class="vhi-ring-accent" />
            <line x1="242" y1="130" x2="254" y2="130" stroke-width="2" class="vhi-ring-accent" />
          </g>

          <circle cx="130" cy="130" r="98" fill="none" stroke-width="2" class="vhi-progress-track" />
          <circle cx="130" cy="130" r="98" fill="none" stroke-width="3" stroke-linecap="round"
            class="vhi-progress-arc" id="vhi-progress-arc"
            stroke-dasharray="${CIRCUMFERENCE.toFixed(2)}"
            stroke-dashoffset="${CIRCUMFERENCE.toFixed(2)}" />

          <g class="vhi-ring-inner">
            <circle cx="130" cy="130" r="78" fill="none" stroke-width="1.2" stroke-dasharray="6 9" class="vhi-ring-stroke" />
            <circle cx="130" cy="52" r="3.8" class="vhi-node" />
            <circle cx="130" cy="208" r="3.8" class="vhi-node" />
          </g>

          <polygon points="88,92 130,174 172,92 152,92 130,136 108,92" class="vhi-v-fill" />
          <path d="M84 88 L130 178 L176 88" class="vhi-v-stroke" />
          <path d="M102 94 L130 150 L158 94" class="vhi-v-accent" />
        </svg>
      </div>

      <div class="vhi-readout">
        <div class="vhi-counter-row">
          <span class="vhi-counter" id="vhi-counter">00</span>
          <span class="vhi-counter-unit">%</span>
        </div>
        <div class="vhi-brand-mask">
          <span class="vhi-brand">VALHAN <b>MUSCLES</b></span>
        </div>
        <div class="vhi-tag-mask">
          <span class="vhi-tagline">${tr('قوة في التركيز · تدريب بوعي', 'STRENGTH IN FOCUS · TRAIN WITH PURPOSE')}</span>
        </div>
        <span class="vhi-status" id="vhi-status" aria-live="polite">${tr('تهيئة النظام التدريبي...', 'Calibrating training system...')}</span>
      </div>
    </div>
  `;

  root.dataset.valhanHookIntro = 'active';
  body.appendChild(intro);
  root.classList.add('vhi-mounted');

  const counterEl = document.getElementById('vhi-counter');
  const arcEl = document.getElementById('vhi-progress-arc');
  const statusEl = document.getElementById('vhi-status');

  let rafId = 0;
  let finishing = false;
  let finished = false;
  let currentStage = -1;
  let splitTimer = 0;
  let removeTimer = 0;
  let failsafeTimer = 0;

  const setProgress = pct => {
    const clamped = Math.max(0, Math.min(100, pct));
    const display = String(Math.round(clamped)).padStart(2, '0');
    if (counterEl && counterEl.textContent !== display) {
      counterEl.textContent = display;
    }
    if (arcEl) {
      const offset = CIRCUMFERENCE * (1 - clamped / 100);
      arcEl.style.strokeDashoffset = offset.toFixed(2);
    }
    const nextStage = clamped < 38 ? 0 : clamped < 86 ? 1 : 2;
    if (statusEl && nextStage !== currentStage) {
      currentStage = nextStage;
      if (nextStage === 0) {
        statusEl.textContent = tr('تهيئة النظام التدريبي...', 'Calibrating training system...');
      } else if (nextStage === 1) {
        statusEl.textContent = tr('مزامنة التمارين والخطط...', 'Syncing movements & splits...');
      } else {
        statusEl.textContent = tr('جاهز لبناء قوتك', 'Ready to build strength');
      }
    }
  };

  const destroyOverlay = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(rafId);
    clearTimeout(splitTimer);
    clearTimeout(removeTimer);
    clearTimeout(failsafeTimer);
    cleanupLock();
    revealHero();
    intro.remove();
  };

  const triggerExit = () => {
    if (finishing) return;
    finishing = true;
    cancelAnimationFrame(rafId);
    setProgress(100);

    intro.classList.add('is-ignition');
    const ignitionHold = 280;
    const splitDuration = 780;

    splitTimer = setTimeout(() => {
      intro.classList.add('is-splitting');
      revealHero();
      setTimeout(cleanupLock, Math.round(splitDuration * 0.6));
      removeTimer = setTimeout(destroyOverlay, splitDuration + 60);
    }, ignitionHold);
  };

  // Clean up automatically on bfcache restore (Back/Forward navigation)
  window.addEventListener('pageshow', event => {
    if (event.persisted) destroyOverlay();
  });

  // Safety timeout guarantees user is never trapped on backgrounded/throttled tabs
  failsafeTimer = setTimeout(destroyOverlay, 4800);

  // Eased nonlinear Awwwards counter curve (fast takeoff, smooth mid glide, crisp lock at 100)
  const easeIntro = x => {
    if (x < 0.4) {
      const p = x / 0.4;
      return 0.46 * (1 - Math.pow(1 - p, 2.2));
    }
    if (x < 0.85) {
      const p = (x - 0.4) / 0.45;
      return 0.46 + 0.44 * p;
    }
    const p = (x - 0.85) / 0.15;
    return 0.90 + 0.10 * (1 - Math.pow(1 - p, 2));
  };

  const startTime = performance.now();
  const tick = now => {
    if (finishing || finished) return;
    const elapsed = now - startTime;
    const rawProgress = Math.min(1, elapsed / COUNTER_DURATION);
    setProgress(easeIntro(rawProgress) * 100);

    if (rawProgress < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      triggerExit();
    }
  };

  rafId = requestAnimationFrame(tick);
})();
