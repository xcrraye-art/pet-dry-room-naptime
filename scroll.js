(() => {
  'use strict';
  const room = document.getElementById('room');
  const models = document.getElementById('models');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const boundary = () => models.offsetTop;
  // On short screens leave enough native scroll to reach the picker and sound.
  const roomEnd = () => Math.max(0, boundary() - innerHeight);
  const busy = () => room.dataset.mode === 'drag' || document.querySelector('dialog[open]') ||
    (window.visualViewport && visualViewport.scale > 1.01);

  let frame = 0;
  let lastWheel = 0;
  let lastMagnitude = 0;
  let momentumUntil = 0;
  let direction = 0;
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    direction = 0;
  }

  function go(section, focus = false) {
    stop();
    const from = scrollY;
    const distance = (typeof section === 'number' ? section : section.offsetTop) - from;
    const start = performance.now();
    const duration = reduce.matches ? 0 : Math.min(800, 330 + Math.abs(distance) * .32);
    function step(now) {
      const t = duration ? Math.max(0, Math.min(1, (now - start) / duration)) : 1;
      const ease = t * t * (3 - 2 * t);
      window.scrollTo(0, from + distance * ease);
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        frame = 0;
        if (focus) section.focus({preventScroll:true});
      }
    }
    step(start);
  }

  // A wheel gesture crosses just the room/collection seam. Ignore the tail of
  // that same trackpad gesture, then leave scrolling throughout the store native.
  window.addEventListener('wheel', e => {
    if (e.ctrlKey || e.shiftKey || e.defaultPrevented || !e.deltaY ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (room.dataset.mode === 'drag') { e.preventDefault(); return; }
    if (busy()) return;
    const now = performance.now();
    const sign = Math.sign(e.deltaY);
    const magnitude = Math.abs(e.deltaY);
    const continuing = sign === direction && now - lastWheel < 155 &&
      (now < momentumUntil || magnitude < lastMagnitude);
    lastMagnitude = magnitude;
    lastWheel = now;
    if (frame || continuing) {
      e.preventDefault();
      return;
    }
    direction = 0;
    const y = scrollY;
    if (y < roomEnd() - 1 || y > boundary() + 1) return;
    if (sign > 0 && y >= boundary() - 1 || sign < 0 && y <= roomEnd() + 1) return;
    e.preventDefault();
    go(sign > 0 ? models : room);
    direction = sign;
    momentumUntil = now + 1200;
  }, {passive:false});

  // Track a single vertical swipe at the seam, so even a fast flick cannot
  // carry momentum beyond the lineup. Leave taps, pinches and cat drags alone.
  let swipe;
  window.addEventListener('touchstart', e => {
    swipe = null;
    if (frame) stop();
    if (e.touches.length !== 1 || busy() || e.target.closest('#cat-hit,select')) return;
    const {clientX:x, clientY:y} = e.touches[0];
    swipe = {x, y, start:scrollY, tracking:false};
  }, {passive:true});
  window.addEventListener('touchmove', e => {
    if (!swipe || !e.cancelable || e.touches.length !== 1) return;
    const dy = swipe.y - e.touches[0].clientY;
    if (!swipe.tracking) {
      if (Math.abs(dy) <= Math.abs(swipe.x - e.touches[0].clientX)) return;
      const start = swipe.start;
      if (start < roomEnd() - 1 || start > boundary() + 1) return;
      if (dy > 0 && start >= boundary() - 1 || dy < 0 && start <= roomEnd() + 1) return;
      swipe.tracking = true;
    }
    e.preventDefault();
    scrollTo(0, Math.max(0, Math.min(boundary(), swipe.start + dy)));
  }, {passive:false});
  window.addEventListener('touchcancel', () => {
    if (swipe?.tracking) go(swipe.start >= boundary() - 1 ? models : room);
    swipe = null;
  });
  window.addEventListener('touchend', e => {
    const origin = swipe;
    swipe = null;
    if (!origin || busy() || e.touches.length) return;
    const dy = origin.y - e.changedTouches[0].clientY;
    if (origin.tracking) {
      const target = Math.abs(dy) < 24 ? origin.start : dy > 0 ? boundary() : 0;
      go(target >= boundary() - 1 ? models : room);
      return;
    }
    if (Math.abs(dy) < 24 || Math.abs(dy) <= Math.abs(origin.x - e.changedTouches[0].clientX)) return;
    if (dy > 0 && origin.start < boundary() - 1 && scrollY >= roomEnd() - 1) {
      go(origin.start < roomEnd() - 44 ? roomEnd() : models);
    }
    if (dy < 0 && origin.start >= roomEnd() + 1 && scrollY <= boundary() + 1) go(room);
  }, {passive:true});

  // Very long flings from further down can cross the seam after touchend.
  window.addEventListener('scrollend', () => {
    if (frame || swipe || busy()) return;
    if (scrollY > roomEnd() + 2 && scrollY < boundary() - 2) {
      const onCatalog = models.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
      go(onCatalog || scrollY >= (boundary() + roomEnd()) / 2 ? models : roomEnd());
    }
  });

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    e.preventDefault();
    go(section, true);
  });
  window.addEventListener('pointerdown', () => { if (frame) stop(); }, {passive:true});
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') { stop(); return; }
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || busy() ||
        e.target.closest('select,textarea,input,[contenteditable]') ||
        (e.key === ' ' && e.target.closest('button,summary'))) return;
    const down = ['PageDown','ArrowDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey);
    const up = ['PageUp','ArrowUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
    if (!up && !down) return;
    if (frame) { e.preventDefault(); return; }
    if (scrollY < roomEnd() - 1 || scrollY > boundary() + 1) return;
    if (down && scrollY < boundary() - 1 || up && scrollY > roomEnd() + 1) {
      e.preventDefault();
      go(down ? models : room, true);
    }
  });
})();
