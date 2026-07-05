/**
 * animation.js — Cinematic Intro Animation
 * Canvas-based Earth globe with zoom stages
 */
'use strict';

const GISAnimation = (() => {

  const STAGES = [
    { label: 'Planet Earth',          progress: 15,  zoom: 0.40, duration: 900 },
    { label: 'Africa',                progress: 35,  zoom: 0.60, duration: 800 },
    { label: 'Egypt',                 progress: 55,  zoom: 0.75, duration: 700 },
    { label: 'Alexandria Governorate',progress: 75,  zoom: 0.88, duration: 600 },
    { label: 'Study Area',            progress: 95,  zoom: 1.00, duration: 500 },
    { label: 'Loading Dashboard…',    progress: 100, zoom: 1.00, duration: 400 }
  ];

  let canvas, ctx, bar, label;
  let stageIdx = 0;
  let animFrame;
  let currentZoom = 0.3;
  let targetZoom  = 0.3;

  // Draw an abstract "Earth" with concentric rings + dot
  function drawGlobe(zoom) {
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2;
    const maxR = (Math.min(w, h) / 2) * 0.9;

    ctx.clearRect(0, 0, w, h);

    // Outer glow
    const grd = ctx.createRadialGradient(cx, cy, maxR * 0.1, cx, cy, maxR);
    grd.addColorStop(0, 'rgba(34,211,238,0.08)');
    grd.addColorStop(1, 'transparent');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Globe circle
    const globeGrd = ctx.createRadialGradient(cx - maxR * 0.2, cy - maxR * 0.2, maxR * 0.05, cx, cy, maxR);
    globeGrd.addColorStop(0, '#1a3a6b');
    globeGrd.addColorStop(0.5, '#0e2244');
    globeGrd.addColorStop(1, '#060d1a');
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.fillStyle = globeGrd;
    ctx.fill();

    // Globe border
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(34,211,238,0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Grid lines (lat/lon)
    ctx.strokeStyle = 'rgba(34,211,238,0.08)';
    ctx.lineWidth = 0.8;
    for (let i = 1; i < 6; i++) {
      // Latitude circles
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * (i / 6), 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      // Longitude lines
      const angle = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * maxR * 0.05, cy + Math.sin(angle) * maxR * 0.05);
      ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
      ctx.stroke();
    }

    // Zoom indicator dot (Alexandria)
    const dotR = maxR * zoom;
    // Animated crosshair at zoom target
    if (zoom > 0.5) {
      const dotX = cx + dotR * 0.15;
      const dotY = cy - dotR * 0.20;
      const pulse = 3 + Math.sin(Date.now() * 0.005) * 2;
      ctx.beginPath();
      ctx.arc(dotX, dotY, pulse, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34,211,238,0.9)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dotX, dotY, pulse + 6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(34,211,238,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function loop() {
    currentZoom += (targetZoom - currentZoom) * 0.06;
    drawGlobe(currentZoom);
    animFrame = requestAnimationFrame(loop);
  }

  function runStages(idx) {
    if (idx >= STAGES.length) {
      setTimeout(finish, 300);
      return;
    }
    const s = STAGES[idx];
    label.textContent = s.label;
    bar.style.width   = s.progress + '%';
    targetZoom = s.zoom;
    stageIdx = idx;
    setTimeout(() => runStages(idx + 1), s.duration);
  }

  function finish() {
    cancelAnimationFrame(animFrame);
    const intro = document.getElementById('intro');
    intro.classList.add('fade-out');
    intro.addEventListener('transitionend', () => {
      intro.style.display = 'none';
      document.dispatchEvent(new CustomEvent('gis:ready'));
    }, { once: true });
  }

  function init() {
    canvas = document.getElementById('intro-canvas');
    ctx    = canvas.getContext('2d');
    bar    = document.getElementById('intro-bar');
    label  = document.getElementById('intro-label');

    loop();
    setTimeout(() => runStages(0), 200);
  }

  return { init };
})();

// Auto-start on DOM ready
document.addEventListener('DOMContentLoaded', () => GISAnimation.init());
