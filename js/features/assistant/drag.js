/* VALHAN AI — Grab & Drag Pointer/Touch Interaction */
(() => {
  'use strict';

  function createDragController({ actorEl, handleEl, character, behavior, onClick, onDragStart, onDragEnd }) {
    const DRAG_THRESHOLD = 6;
    let dragState = null;
    let suppressNextClick = false;
    let settleTimer = 0;

    const onPointerDown = event => {
      if (event.button !== undefined && event.button !== 0) return;
      if (event.target.closest('.va-bubble')) return;

      const pos = behavior.getPosition();
      dragState = {
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        startX: pos.x,
        startY: pos.y,
        lastClientX: event.clientX,
        active: false,
        movedFar: false
      };

      try {
        handleEl.setPointerCapture(event.pointerId);
      } catch {}
    };

    const onPointerMove = event => {
      if (!dragState || dragState.pointerId !== event.pointerId) return;
      const dx = event.clientX - dragState.startClientX;
      const dy = event.clientY - dragState.startClientY;
      const distance = Math.hypot(dx, dy);

      if (!dragState.active && distance > DRAG_THRESHOLD) {
        dragState.active = true;
        suppressNextClick = true;
        clearTimeout(settleTimer);
        actorEl.classList.add('is-grabbed');
        character.setGrabbed(true);
        behavior.setDragging(true);
        character.setMood('Surprised');
        actorEl.dataset.mood = 'Surprised';
        onDragStart?.();
      }

      if (!dragState.active) return;

      const vx = event.clientX - dragState.lastClientX;
      dragState.lastClientX = event.clientX;
      const tilt = Math.max(-14, Math.min(14, vx * 0.9));
      actorEl.style.setProperty('--va-tilt', `${tilt.toFixed(1)}deg`);

      if (Math.abs(vx) > 2) {
        character.setFacing(vx < 0 ? 'left' : 'right');
      }

      if (distance > 42 && !dragState.movedFar) {
        dragState.movedFar = true;
        character.setMood('Excited');
        actorEl.dataset.mood = 'Excited';
      }

      behavior.setPosition(dragState.startX + dx, dragState.startY + dy, false);
    };

    const endDrag = event => {
      if (!dragState || (event && dragState.pointerId !== event.pointerId)) return;
      const wasActive = dragState.active;
      const pid = dragState.pointerId;
      dragState = null;

      try {
        if (handleEl.hasPointerCapture(pid)) handleEl.releasePointerCapture(pid);
      } catch {}

      actorEl.style.removeProperty('--va-tilt');
      actorEl.classList.remove('is-grabbed');
      character.setGrabbed(false);

      if (wasActive) {
        const pos = behavior.getPosition();
        behavior.setPosition(pos.x, pos.y, true);
        actorEl.classList.add('is-released');
        character.setMood('Happy');
        actorEl.dataset.mood = 'Happy';
        settleTimer = window.setTimeout(() => actorEl.classList.remove('is-released'), 480);
        behavior.setDragging(false);
        onDragEnd?.(true);
        window.setTimeout(() => { suppressNextClick = false; }, 80);
      }
    };

    const onClickHandler = event => {
      if (suppressNextClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressNextClick = false;
        return;
      }
      character.setMood('Happy');
      actorEl.dataset.mood = 'Happy';
      onClick?.();
    };

    handleEl.addEventListener('pointerdown', onPointerDown);
    handleEl.addEventListener('pointermove', onPointerMove);
    handleEl.addEventListener('pointerup', endDrag);
    handleEl.addEventListener('pointercancel', endDrag);
    handleEl.addEventListener('lostpointercapture', endDrag);
    handleEl.addEventListener('click', onClickHandler);

    return {
      destroy() {
        clearTimeout(settleTimer);
        handleEl.removeEventListener('pointerdown', onPointerDown);
        handleEl.removeEventListener('pointermove', onPointerMove);
        handleEl.removeEventListener('pointerup', endDrag);
        handleEl.removeEventListener('pointercancel', endDrag);
        handleEl.removeEventListener('lostpointercapture', endDrag);
        handleEl.removeEventListener('click', onClickHandler);
      }
    };
  }

  window.ValhanAssistantModules = window.ValhanAssistantModules || {};
  window.ValhanAssistantModules.drag = { createDragController };
})();
