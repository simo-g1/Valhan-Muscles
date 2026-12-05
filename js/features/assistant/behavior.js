/* VALHAN AI — Autonomous Living Robot Movement & Activity State Machine */
(() => {
  'use strict';

  function createBehavior({ actorEl, character, onMoodChange, onActivityChange, onPositionChange, isReducedMotion }) {
    const STORAGE_POS_KEY = 'valhan-ai-robot-pos-v3';
    const ACTIVITY_POOL = ['roam', 'explore', 'flying', 'playing', 'training', 'resting'];
    const HOVER_COOLDOWN_MS = 6000;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let isMoving = false;
    let paused = false;
    let isDragging = false;
    let isChatOpen = false;
    let currentActivity = 'idle';
    let lastActivity = 'resting';
    let lastHoverGreetingAt = 0;
    let rafId = 0;
    let lastFrameTime = 0;
    let activityTimer = 0;
    let resumeTimer = 0;
    let initialized = false;

    const getActorSize = () => {
      const rect = actorEl.getBoundingClientRect();
      return {
        w: rect.width || (window.innerWidth <= 520 ? 74 : 92),
        h: rect.height || (window.innerWidth <= 520 ? 92 : 114)
      };
    };

    const getSafeBounds = () => {
      const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
      const vh = window.innerHeight || document.documentElement.clientHeight || 768;
      const { w, h } = getActorSize();
      const header = document.getElementById('site-header');
      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      const padX = vw <= 520 ? 10 : 18;
      const topMin = Math.max(16, Math.min(vh * 0.35, headerBottom + 14));
      const bottomMax = Math.max(topMin, vh - h - (vw <= 520 ? 16 : 20));
      const leftMin = padX;
      const rightMax = Math.max(leftMin, vw - w - padX);
      return { leftMin, rightMax, topMin, bottomMax, vw, vh, w, h };
    };

    const clampPosition = (nx, ny) => {
      const b = getSafeBounds();
      return {
        x: Math.max(b.leftMin, Math.min(b.rightMax, nx)),
        y: Math.max(b.topMin, Math.min(b.bottomMax, ny))
      };
    };

    const applyPosition = (nx, ny, save = false) => {
      const clamped = clampPosition(nx, ny);
      x = clamped.x;
      y = clamped.y;
      actorEl.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
      if (save) {
        try {
          sessionStorage.setItem(STORAGE_POS_KEY, JSON.stringify({ xRatio: x / (window.innerWidth || 1), yRatio: y / (window.innerHeight || 1) }));
        } catch {}
      }
      onPositionChange?.({ x, y, ...getActorSize() });
    };

    const getInteractiveObstacles = () => {
      const selectors = 'main .btn, main input, main select, main textarea, .modal.open .modal-box';
      const nodes = document.querySelectorAll(selectors);
      const obstacles = [];
      for (let i = 0; i < nodes.length && obstacles.length < 36; i += 1) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) {
          obstacles.push(r);
        }
      }
      return obstacles;
    };

    const overlapArea = (ax, ay, aw, ah, rect) => {
      const ox = Math.max(0, Math.min(ax + aw, rect.right) - Math.max(ax, rect.left));
      const oy = Math.max(0, Math.min(ay + ah, rect.bottom) - Math.max(ay, rect.top));
      return ox * oy;
    };

    const pickSafeWaypoint = (preferUpper = false) => {
      const b = getSafeBounds();
      const obstacles = getInteractiveObstacles();
      let best = null;
      let bestPenalty = Infinity;

      for (let attempt = 0; attempt < 10; attempt += 1) {
        const useEdgeBand = attempt < 7 && b.vw > 680;
        let cx;
        if (useEdgeBand) {
          const onLeft = Math.random() < 0.5;
          const bandWidth = Math.min(180, (b.rightMax - b.leftMin) * 0.25);
          cx = onLeft
            ? b.leftMin + Math.random() * bandWidth
            : b.rightMax - Math.random() * bandWidth;
        } else {
          cx = b.leftMin + Math.random() * (b.rightMax - b.leftMin);
        }
        const ySpan = b.bottomMax - b.topMin;
        const cy = preferUpper
          ? b.topMin + Math.random() * Math.max(40, ySpan * 0.45)
          : b.topMin + ySpan * (0.42 + Math.random() * 0.58);

        let penalty = 0;
        for (const rect of obstacles) {
          penalty += overlapArea(cx - 8, cy - 8, b.w + 16, b.h + 16, rect);
        }
        const dist = Math.hypot(cx - x, cy - y);
        if (dist < 70) penalty += 1200;
        if (penalty < bestPenalty) {
          bestPenalty = penalty;
          best = { x: cx, y: cy };
          if (penalty === 0) break;
        }
      }
      return best || { x: b.rightMax, y: b.bottomMax };
    };

    const setMood = mood => {
      character.setMood(mood);
      actorEl.dataset.mood = character.getMood();
      onMoodChange?.(character.getMood());
    };

    const setActivity = activity => {
      currentActivity = activity;
      actorEl.dataset.activity = activity;
      onActivityChange?.(activity, character.getMood());
    };

    const stopMotion = () => {
      isMoving = false;
      character.setMoving(false);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const moveTo = (nx, ny, speedPxPerSec = 105, onArrive = null) => {
      if (isReducedMotion()) {
        applyPosition(nx, ny);
        onArrive?.();
        return;
      }
      const clamped = clampPosition(nx, ny);
      targetX = clamped.x;
      targetY = clamped.y;
      if (Math.hypot(targetX - x, targetY - y) < 4) {
        stopMotion();
        onArrive?.();
        return;
      }
      character.setFacing(targetX < x ? 'left' : 'right');
      isMoving = true;
      character.setMoving(true);
      lastFrameTime = performance.now();

      const step = now => {
        if (!isMoving || paused || isDragging || isChatOpen || document.visibilityState === 'hidden') {
          stopMotion();
          return;
        }
        const dt = Math.min(0.05, Math.max(0.008, (now - lastFrameTime) / 1000));
        lastFrameTime = now;
        const dx = targetX - x;
        const dy = targetY - y;
        const dist = Math.hypot(dx, dy);

        if (dist <= 3) {
          applyPosition(targetX, targetY);
          stopMotion();
          onArrive?.();
          return;
        }

        const easeFactor = dist < 48 ? Math.max(0.45, dist / 48) : 1;
        const stepDist = Math.min(dist, speedPxPerSec * easeFactor * dt);
        applyPosition(x + (dx / dist) * stepDist, y + (dy / dist) * stepDist);
        rafId = requestAnimationFrame(step);
      };

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(step);
    };

    const scheduleNextActivity = (delayMs) => {
      clearTimeout(activityTimer);
      if (isReducedMotion() || paused || isDragging || isChatOpen || document.visibilityState === 'hidden') return;
      const wait = delayMs ?? (3400 + Math.random() * 3600);
      activityTimer = window.setTimeout(() => runRandomActivity(), wait);
    };

    const performActivity = (name, durationMs = null) => {
      clearTimeout(activityTimer);
      clearTimeout(resumeTimer);
      stopMotion();

      if (name === 'roam' || name === 'walk') {
        setActivity('roam');
        setMood('Idle');
        if (isReducedMotion()) {
          scheduleNextActivity(5000);
          return;
        }
        const dest = pickSafeWaypoint(false);
        moveTo(dest.x, dest.y, 92, () => {
          setMood('Idle');
          setActivity('idle');
          character.setFacing(Math.random() < 0.5 ? 'left' : 'right');
          scheduleNextActivity(3200 + Math.random() * 3200);
        });
        return;
      }

      if (name === 'explore') {
        setActivity('explore');
        setMood('Happy');
        if (isReducedMotion()) {
          scheduleNextActivity(4800);
          return;
        }
        const dest = pickSafeWaypoint(false);
        moveTo(dest.x, dest.y, 112, () => {
          setMood('Idle');
          setActivity('idle');
          window.setTimeout(() => {
            if (!isMoving && !isDragging && !isChatOpen) {
              character.setFacing(character.el.dataset.facing === 'left' ? 'right' : 'left');
            }
          }, 900);
          scheduleNextActivity(3600 + Math.random() * 2800);
        });
        return;
      }

      if (name === 'flying' || name === 'fly') {
        setActivity('flying');
        setMood('Flying');
        if (isReducedMotion()) {
          activityTimer = window.setTimeout(() => {
            setMood('Idle');
            setActivity('idle');
            scheduleNextActivity(5000);
          }, durationMs || 3200);
          return;
        }
        const skyPoint = pickSafeWaypoint(true);
        moveTo(skyPoint.x, skyPoint.y, 155, () => {
          activityTimer = window.setTimeout(() => {
            if (isDragging || isChatOpen || paused) return;
            const landPoint = pickSafeWaypoint(false);
            moveTo(landPoint.x, landPoint.y, 130, () => {
              setMood('Happy');
              setActivity('idle');
              scheduleNextActivity(3800 + Math.random() * 2600);
            });
          }, durationMs || (1400 + Math.random() * 1100));
        });
        return;
      }

      if (name === 'playing' || name === 'play') {
        setActivity('playing');
        setMood('Playful');
        activityTimer = window.setTimeout(() => {
          setMood('Happy');
          setActivity('idle');
          scheduleNextActivity(3800 + Math.random() * 2800);
        }, durationMs || (4200 + Math.random() * 1800));
        return;
      }

      if (name === 'training' || name === 'train') {
        setActivity('training');
        setMood('Training');
        activityTimer = window.setTimeout(() => {
          setMood('Happy');
          setActivity('idle');
          scheduleNextActivity(4000 + Math.random() * 2800);
        }, durationMs || (4400 + Math.random() * 1800));
        return;
      }

      if (name === 'celebrating' || name === 'celebrate') {
        setActivity('celebrating');
        setMood('Excited');
        activityTimer = window.setTimeout(() => {
          setMood('Happy');
          setActivity('idle');
          scheduleNextActivity(3600 + Math.random() * 2400);
        }, durationMs || 2800);
        return;
      }

      if (name === 'resting' || name === 'rest' || name === 'sleep') {
        setActivity('resting');
        setMood('Resting');
        if (!isChatOpen) {
          activityTimer = window.setTimeout(() => {
            setMood('Idle');
            setActivity('idle');
            scheduleNextActivity(3600 + Math.random() * 3000);
          }, durationMs || (5200 + Math.random() * 2200));
        }
        return;
      }

      setMood('Idle');
      setActivity('idle');
      scheduleNextActivity(3500);
    };

    const wakeUp = ({ keepChatOpen = false } = {}) => {
      clearTimeout(activityTimer);
      clearTimeout(resumeTimer);
      stopMotion();
      const targetMood = keepChatOpen ? 'Happy' : 'Idle';
      setMood(targetMood);
      setActivity(keepChatOpen ? 'chatting' : 'idle');
      if (!keepChatOpen && !isChatOpen && !isReducedMotion()) {
        scheduleNextActivity(3400);
      }
    };

    const toggleResting = () => {
      if (currentActivity === 'resting' || character.getMood() === 'Resting') {
        wakeUp({ keepChatOpen: isChatOpen });
        return false;
      }
      performActivity('resting');
      return true;
    };

    const triggerHoverGreeting = () => {
      const now = Date.now();
      if (now - lastHoverGreetingAt < HOVER_COOLDOWN_MS) return false;
      if (paused || isDragging || isChatOpen || isMoving) return false;
      if (['resting', 'flying', 'playing', 'training'].includes(currentActivity)) return false;

      lastHoverGreetingAt = now;
      clearTimeout(activityTimer);
      setMood('Greeting');
      setActivity('greeting');
      activityTimer = window.setTimeout(() => {
        if (!isDragging && !isChatOpen && currentActivity === 'greeting') {
          setMood('Idle');
          setActivity('idle');
          scheduleNextActivity(3200);
        }
      }, 1750);
      return true;
    };

    const runRandomActivity = () => {
      if (paused || isDragging || isChatOpen || document.visibilityState === 'hidden' || isReducedMotion()) return;
      const candidates = ACTIVITY_POOL.filter(a => a !== lastActivity);
      const next = candidates[Math.floor(Math.random() * candidates.length)] || 'roam';
      lastActivity = next;
      performActivity(next);
    };

    const initPosition = () => {
      const b = getSafeBounds();
      const isRtl = document.documentElement.dir === 'rtl';
      let startX = isRtl ? b.leftMin + 8 : b.rightMax - 8;
      let startY = b.bottomMax;

      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_POS_KEY) || 'null');
        if (saved && typeof saved.xRatio === 'number' && typeof saved.yRatio === 'number') {
          startX = saved.xRatio * b.vw;
          startY = saved.yRatio * b.vh;
        }
      } catch {}

      applyPosition(startX, startY);
      character.setFacing(x > b.vw / 2 ? 'left' : 'right');
      initialized = true;
      if (!isReducedMotion()) {
        scheduleNextActivity(2200);
      }
    };

    const onResize = () => {
      if (!initialized) return;
      applyPosition(x, y);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        clearTimeout(activityTimer);
        stopMotion();
      } else if (!paused && !isDragging && !isChatOpen && !isReducedMotion()) {
        scheduleNextActivity(1800);
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return {
      init: initPosition,
      getPosition: () => ({ x, y, ...getActorSize() }),
      setPosition: (nx, ny, save = false) => applyPosition(nx, ny, save),
      getSafeBounds,
      getMood: () => character.getMood(),
      getActivity: () => currentActivity,
      performActivity,
      wakeUp,
      toggleResting,
      triggerHoverGreeting,
      react(mood, holdMs = 2200) {
        clearTimeout(activityTimer);
        stopMotion();
        setMood(mood);
        if (!isDragging && !isChatOpen && !isReducedMotion()) {
          activityTimer = window.setTimeout(() => {
            setMood('Idle');
            setActivity('idle');
            scheduleNextActivity(3200);
          }, holdMs);
        }
      },
      setDragging(active) {
        isDragging = active;
        if (active) {
          clearTimeout(activityTimer);
          clearTimeout(resumeTimer);
          stopMotion();
          setActivity('grabbed');
        } else if (!isChatOpen && !isReducedMotion()) {
          clearTimeout(resumeTimer);
          resumeTimer = window.setTimeout(() => {
            if (!isDragging && !isChatOpen && !paused) {
              setMood('Idle');
              setActivity('idle');
              scheduleNextActivity(2000);
            }
          }, 4200);
        }
      },
      setChatOpen(open, { keepActivity = false } = {}) {
        isChatOpen = open;
        if (open) {
          clearTimeout(activityTimer);
          clearTimeout(resumeTimer);
          stopMotion();
          setMood('Happy');
          setActivity('chatting');
        } else if (!keepActivity) {
          if (currentActivity === 'resting') {
            if (!isReducedMotion()) {
              activityTimer = window.setTimeout(() => {
                setMood('Idle');
                setActivity('idle');
                scheduleNextActivity(3400);
              }, 5500);
            }
          } else {
            setMood('Idle');
            setActivity('idle');
            if (!isReducedMotion()) scheduleNextActivity(2600);
          }
        }
      },
      setPaused(p) {
        paused = p;
        if (paused) {
          clearTimeout(activityTimer);
          stopMotion();
        } else if (!isDragging && !isChatOpen && !isReducedMotion()) {
          scheduleNextActivity(1800);
        }
      },
      destroy() {
        clearTimeout(activityTimer);
        clearTimeout(resumeTimer);
        stopMotion();
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };
  }

  window.ValhanAssistantModules = window.ValhanAssistantModules || {};
  window.ValhanAssistantModules.behavior = { createBehavior };
})();
