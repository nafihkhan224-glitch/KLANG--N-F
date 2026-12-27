/* =====================================================================
   KLANG – Floating Particles Canvas & Cursor Glow Effect
   ===================================================================== */
(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Ambient cursor-following glow
  var glow = document.getElementById('cursor-glow');
  var tx = -999, ty = -999, cx = -999, cy = -999;
  var glowActive = false;

  if (glow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX;
      ty = e.clientY;
      glowActive = true;
    }, { passive: true });
    window.addEventListener('pointerleave', function () { glowActive = false; }, { passive: true });

    (function animateGlow() {
      if (glowActive) {
        if (cx < -500) { cx = tx; cy = ty; }
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        glow.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      }
      requestAnimationFrame(animateGlow);
    })();
  }

  // Soft floating particle field
  var canvas = document.getElementById('particles-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var COLORS = ['#22d3ee', '#38bdf8', '#818cf8', '#a78bfa', '#34d399'];

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    var count = w < 640 ? 22 : Math.min(48, Math.floor((w * h) / 34000));
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.1 + 0.8,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22 - 0.06,
        color: COLORS[i % COLORS.length],
        alpha: Math.random() * 0.55 + 0.25,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  var running = true;
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden;
    if (running) requestAnimationFrame(tick);
  });

  function tick(t) {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);

    // Subtle connecting lines between close particles
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.y > h + 10) p.y = -10;

      var pulse = 0.72 + Math.sin(t * 0.0014 + p.phase) * 0.28;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha * pulse;
      ctx.fill();

      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j];
        var dx = p.x - q.x;
        var dy = p.y - q.y;
        var dist = dx * dx + dy * dy;
        if (dist < 14000) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = (1 - dist / 14000) * 0.14;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  resize();
  initParticles();
  window.addEventListener('resize', function () { resize(); initParticles(); }, { passive: true });
  requestAnimationFrame(tick);
})();
