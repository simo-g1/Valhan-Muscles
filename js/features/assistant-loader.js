(() => {
  'use strict';
  // Load the AI interface only after the current page and its content modules have settled.
  const load = () => {
    if (window.ValhanAssistant || document.querySelector('[data-valhan-assistant-script]')) return;
    const root = (document.body?.dataset.root || '.').replace(/\/+$/, '');
    const script = document.createElement('script');
    script.src = `${root}/js/features/assistant.js`;
    script.defer = true;
    script.dataset.valhanAssistantScript = 'true';
    script.onerror = () => console.warn('VALHAN AI assistant UI failed to load.');
    document.head.append(script);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load, { once: true });
  else load();
})();
