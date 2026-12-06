(() => {
  'use strict';
  // Load the VALHAN AI character, behavior, drag, guide, chat, and orchestrator modules in order.
  const load = () => {
    if (window.ValhanAssistant || document.querySelector('[data-valhan-assistant-script]')) return;
    const root = (document.body?.dataset.root || '.').replace(/\/+$/, '');
    const files = [
      'js/features/assistant/character.js',
      'js/features/assistant/behavior.js',
      'js/features/assistant/drag.js',
      'js/features/assistant/knowledge.js',
      'js/features/assistant/guide.js',
      'js/features/assistant/chat.js',
      'js/features/assistant.js'
    ];
    files.forEach((path, index) => {
      const script = document.createElement('script');
      script.src = `${root}/${path}`;
      script.async = false;
      script.defer = true;
      if (index === files.length - 1) {
        script.dataset.valhanAssistantScript = 'true';
      }
      script.onerror = () => console.warn(`VALHAN AI module failed to load: ${path}`);
      document.head.append(script);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load, { once: true });
  else load();
})();
