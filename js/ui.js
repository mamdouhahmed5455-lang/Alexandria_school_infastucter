/**
 * ui.js — Animated counters + misc UI helpers
 */
'use strict';

const GISui = (() => {

  function animateCounter(id, target, duration = 700) {
    const el = document.getElementById(id);
    if (!el) return;
    const start = performance.now();
    function step(now) {
      const p    = Math.min((now - start) / duration, 1);
      const ease = p < 0.5 ? 2*p*p : -1+(4-2*p)*p;
      el.textContent = Math.round(ease * target);
      if (p < 1) requestAnimationFrame(step);
      else {
        el.textContent = target;
        el.classList.add('count-pop');
        setTimeout(() => el.classList.remove('count-pop'), 400);
      }
    }
    requestAnimationFrame(step);
  }

  return { animateCounter };
})();
