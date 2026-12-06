/* VALHAN AI V3 — Living Interactive Robot Companion Orchestrator */
(() => {
  'use strict';
  if (window.ValhanAssistant || !document.body) return;

  const mods = window.ValhanAssistantModules || {};
  if (!mods.character || !mods.behavior || !mods.drag || !mods.guide || !mods.chat) {
    console.warn('VALHAN AI modules incomplete; assistant disabled.');
    return;
  }

  const getRoot = () => (document.body.dataset.root || '.').replace(/\/+$/, '');
  const getLang = () => (window.ValhanSettings?.get().lang === 'en' || document.documentElement.lang === 'en' ? 'en' : 'ar');
  const isReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  function mount() {
    const ROOT = getRoot();
    if (!document.querySelector('[data-valhan-assistant-css]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = `${ROOT}/css/assistant.css`;
      css.dataset.valhanAssistantCss = 'true';
      document.head.append(css);
    }

    const rootEl = document.createElement('div');
    rootEl.id = 'valhan-assistant';
    rootEl.lang = getLang();
    rootEl.dir = getLang() === 'ar' ? 'rtl' : 'ltr';

    // Non-blocking overlay stage for roaming robot & contextual bubbles
    const stageEl = document.createElement('div');
    stageEl.className = 'va-stage';

    const actorEl = document.createElement('div');
    actorEl.className = 'va-actor';
    actorEl.dataset.mood = 'Idle';
    actorEl.dataset.activity = 'idle';

    const handleBtn = document.createElement('button');
    handleBtn.type = 'button';
    handleBtn.className = 'va-robot-btn';
    handleBtn.setAttribute('aria-expanded', 'false');
    handleBtn.setAttribute('aria-haspopup', 'dialog');

    const statusBadge = document.createElement('span');
    statusBadge.className = 'va-robot-status-dot';
    statusBadge.setAttribute('aria-hidden', 'true');

    const character = mods.character.createCharacter({ compact: false });
    handleBtn.append(character.el, statusBadge);
    actorEl.append(handleBtn);
    stageEl.append(actorEl);
    rootEl.append(stageEl);
    document.body.append(rootEl);

    let chat = null;
    let guide = null;

    const behavior = mods.behavior.createBehavior({
      actorEl,
      character,
      isReducedMotion,
      onMoodChange: mood => {
        chat?.syncMood(mood);
      },
      onActivityChange: (activity, mood) => {
        chat?.syncActivity(activity, mood);
      },
      onPositionChange: () => {
        guide?.syncPosition();
      }
    });

    const syncActorLabels = () => {
      const ar = getLang() === 'ar';
      rootEl.lang = ar ? 'ar' : 'en';
      rootEl.dir = ar ? 'rtl' : 'ltr';
      const open = chat?.isOpen() || false;
      handleBtn.setAttribute('aria-expanded', String(open));
      handleBtn.setAttribute(
        'aria-label',
        ar
          ? (open ? 'إغلاق مساعد فالـهان الذكي' : 'افتح مساعد فالـهان الذكي — أو اسحبه لتحريكه')
          : (open ? 'Close VALHAN AI assistant' : 'Open VALHAN AI assistant — drag to move')
      );
      handleBtn.title = ar ? 'اضغط للدردشة أو اسحب للتحريك' : 'Click to chat or drag to move';
    };

    chat = mods.chat.createChat({
      rootEl,
      getRoot,
      getLang,
      isReducedMotion,
      characterModule: mods.character,
      onMoodChange: mood => {
        character.setMood(mood);
        actorEl.dataset.mood = character.getMood();
      },
      onTriggerActivity: act => {
        if (act === 'resting') {
          behavior.toggleResting();
          return;
        }
        if (['roam', 'flying', 'playing', 'training'].includes(act)) {
          if (chat.isOpen()) {
            chat.close({ keepActivity: true });
          }
          behavior.performActivity(act);
          return;
        }
        behavior.performActivity(act);
      },
      onOpenChange: (open, { keepActivity = false } = {}) => {
        behavior.setChatOpen(open, { keepActivity });
        guide?.setChatOpen(open);
        rootEl.classList.toggle('is-chat-open', open);
        syncActorLabels();
        if (open) {
          chat?.syncActivity(behavior.getActivity(), behavior.getMood());
        }
      }
    });

    guide = mods.guide.createGuide({
      stageEl,
      behavior,
      getLang,
      getRoot,
      onOpenChat: () => chat.open()
    });

    const drag = mods.drag.createDragController({
      actorEl,
      handleEl: handleBtn,
      character,
      behavior,
      onDragStart: () => {
        guide.hide();
      },
      onDragEnd: () => {
        guide.syncPosition();
      },
      onClick: () => {
        if (chat.isOpen()) {
          chat.close();
        } else {
          chat.open();
        }
      }
    });

    const onRobotPointerEnter = event => {
      if (event.pointerType === 'touch') return;
      behavior.triggerHoverGreeting();
    };
    handleBtn.addEventListener('pointerenter', onRobotPointerEnter);

    syncActorLabels();
    behavior.init();
    guide.start();

    const onLanguageChange = () => {
      syncActorLabels();
      chat.translate();
      guide.refreshLanguage();
    };

    window.addEventListener('valhan:lang-change', onLanguageChange);
    window.addEventListener('valhan:settings-change', onLanguageChange);

    window.ValhanAssistant = {
      open: () => chat.open(),
      close: () => chat.close(),
      setMode: value => chat.setMode(value),
      setMood: mood => {
        character.setMood(mood);
        actorEl.dataset.mood = character.getMood();
        chat.syncMood(character.getMood());
      },
      performActivity: act => behavior.performActivity(act),
      notify: (tip, ms) => guide.notify(tip, ms),
      clear: () => chat.clear(),
      setLanguage: onLanguageChange,
      destroy: () => {
        handleBtn.removeEventListener('pointerenter', onRobotPointerEnter);
        drag.destroy();
        guide.destroy();
        behavior.destroy();
        character.destroy();
        window.removeEventListener('valhan:lang-change', onLanguageChange);
        window.removeEventListener('valhan:settings-change', onLanguageChange);
        rootEl.remove();
      }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
