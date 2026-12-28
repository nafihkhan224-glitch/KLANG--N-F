/* =====================================================================
   KLANG – Shared UI Helpers, SVG Icons, Mascot, Toast & Modals
   ===================================================================== */
(function () {
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
    heart: '<path d="M12 20.5s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9c0 5.5-7.5 10.2-7.5 10.2Z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.6V17c0 .6-.5 1-1 1.3C7.9 18.8 7 20 7 22"/><path d="M14 14.6V17c0 .6.5 1 1 1.3 1.1.5 2 1.7 2 3.7"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
    bookmarkFill: '<path fill="currentColor" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
    sliders: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="8" cy="18" r="2" fill="currentColor"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    square: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    sparkles: '<path d="m12 3-1.9 5.8L4.3 10.7l5.8 1.9L12 18.4l1.9-5.8 5.8-1.9-5.8-1.9Z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.3-2.3.8-3.3.3 1.4 1.3 2.8 2.7 2.8Z"/>',
    shuffle: '<path d="m16 3 5 5-5 5"/><path d="M4 20 21 3"/><path d="m21 16 0 5-5 0"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    starFill: '<polygon fill="currentColor" points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'
  };

  function icon(name, cls) {
    var inner = ICONS[name] || ICONS.sparkles;
    return '<svg class="' + (cls || '') + '" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(msg, type) {
    var wrap = document.getElementById('toast-container');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    var ic = type === 'xp' ? 'sparkles' : (type === 'ok' ? 'check' : (type === 'err' ? 'info' : 'info'));
    el.innerHTML = '<span style="color:var(--' + (type === 'xp' ? 'amber' : (type === 'ok' ? 'emerald' : (type === 'err' ? 'rose' : 'cyan'))) + ');display:grid;place-items:center;width:18px;height:18px;">' + icon(ic) + '</span><span>' + esc(msg) + '</span>';
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(function () { el.remove(); }, 260);
    }, 3200);
  }

  function celebrate() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#22d3ee', '#3b82f6', '#8b5cf6', '#34d399', '#fbbf24', '#f472b6'];
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight * 0.28;
    for (var i = 0; i < 20; i++) {
      var dot = document.createElement('div');
      dot.className = 'sparkle-burst';
      var angle = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.3;
      var dist = 70 + Math.random() * 140;
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(0) + 'px');
      dot.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(0) + 'px');
      document.body.appendChild(dot);
      setTimeout((function (d) { return function () { d.remove(); }; })(dot), 900);
    }
  }

  function progressRing(pct, colorHex, label) {
    var r = 27;
    var c = 2 * Math.PI * r;
    var offset = c - (Math.max(0, Math.min(100, pct)) / 100) * c;
    return '<div class="ring-wrap" aria-label="' + esc(label || (pct + '%')) + '">' +
      '<svg viewBox="0 0 64 64">' +
      '<circle class="ring-bg" cx="32" cy="32" r="' + r + '"></circle>' +
      '<circle class="ring-fg" cx="32" cy="32" r="' + r + '" stroke="' + (colorHex || 'var(--cyan)') + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle>' +
      '</svg>' +
      '<div class="ring-text">' + Math.round(pct) + '%</div></div>';
  }

  function mascotHTML(message) {
    return '<div class="mascot-wrap" data-mascot="true" title="Klick mich!">' +
      '<svg class="mascot-svg" viewBox="0 0 120 120" fill="none" aria-label="Pflegi Maskottchen">' +
      '<defs>' +
      '<linearGradient id="pfBody" x1="20" y1="15" x2="100" y2="105">' +
      '<stop offset="0%" stop-color="#22d3ee"/><stop offset="55%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#8b5cf6"/>' +
      '</linearGradient>' +
      '<linearGradient id="pfCap" x1="35" y1="10" x2="85" y2="35">' +
      '<stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e0f2fe"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<circle cx="60" cy="64" r="46" fill="url(#pfBody)" opacity="0.22"/>' +
      '<rect x="26" y="34" width="68" height="60" rx="28" fill="url(#pfBody)"/>' +
      '<rect x="33" y="42" width="54" height="44" rx="22" fill="#081229" fill-opacity="0.88"/>' +
      '<circle cx="48" cy="61" r="6" fill="#22d3ee"/>' +
      '<circle cx="72" cy="61" r="6" fill="#22d3ee"/>' +
      '<circle cx="50" cy="59" r="2.2" fill="#fff"/>' +
      '<circle cx="74" cy="59" r="2.2" fill="#fff"/>' +
      '<ellipse cx="40" cy="70" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.65"/>' +
      '<ellipse cx="80" cy="70" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.65"/>' +
      '<path d="M51 73q9 7 18 0" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M40 34L44 18h32l4 16Z" fill="url(#pfCap)" stroke="#bae6fd" stroke-width="1.5"/>' +
      '<path d="M57 22h6v4h4v5h-4v4h-6v-4h-4v-5h4Z" fill="#0284c7"/>' +
      '<circle cx="98" cy="36" r="5" fill="#fbbf24"/>' +
      '<path d="M22 48l3-7 3 7 7 3-7 3-3 7-3-7-7-3Z" fill="#a78bfa" opacity="0.9"/>' +
      '</svg>' +
      '<span class="mascot-bubble">' + esc(message || 'Los geht’s! Du schaffst das!') + '</span>' +
      '</div>';
  }

  function openModal(title, bodyHtml) {
    var bd = document.getElementById('app-modal');
    var t = document.getElementById('app-modal-title');
    var b = document.getElementById('app-modal-body');
    if (!bd || !t || !b) return;
    t.textContent = title;
    b.innerHTML = bodyHtml;
    bd.classList.remove('hidden');
  }

  function closeModal() {
    var bd = document.getElementById('app-modal');
    if (bd) bd.classList.add('hidden');
  }

  function articleSpan(text) {
    var m = String(text || '').match(/^(der|die|das)\s+(.*)$/i);
    if (!m) return esc(text);
    var art = m[1].toLowerCase();
    return '<span class="article-' + art + '">' + esc(m[1]) + '</span> ' + esc(m[2]);
  }

  function hydrateDataIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      el.innerHTML = icon(el.getAttribute('data-icon'));
    });
  }

  function bindMascot(root) {
    var quotes = [
      'Jeder Tag bringt dich näher nach Deutschland!',
      'Sprich die Antworten laut mit – Audio hilft!',
      'Kurze, klare Sätze klingen oft am besten.',
      'Du hast schon B2 – jetzt kommt Sicherheit!',
      'Schichtdienst? Zeig deine Motivation & Flexibilität!',
      'Fehler sind beim Üben völlig normal. Weiter!'
    ];
    (root || document).querySelectorAll('[data-mascot]').forEach(function (el) {
      el.addEventListener('click', function () {
        el.classList.remove('wave');
        void el.offsetWidth;
        el.classList.add('wave');
        var bubble = el.querySelector('.mascot-bubble');
        if (bubble) bubble.textContent = quotes[Math.floor(Math.random() * quotes.length)];
        celebrate();
      });
    });
  }

  function rankBadgeHTML(rank) {
    if (!rank) return '';
    return '<span class="rank-badge rank-' + esc(rank.id || 'bronze') + '">' + icon(rank.icon || 'shield') + ' ' + esc(rank.title || 'Bronze') + '</span>';
  }

  function showRankUp(prevRank, newRank) {
    celebrate();
    var old = document.querySelector('.rankup-overlay');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.className = 'rankup-overlay';
    ov.innerHTML =
      '<div class="rankup-card">' +
        '<div class="xs mono" style="color:var(--cyan);letter-spacing:0.14em;text-transform:uppercase;font-weight:700;">Rank Up!</div>' +
        '<div style="margin:14px 0 8px;">' + rankBadgeHTML(newRank) + '</div>' +
        '<h2>' + esc(newRank.title) + ' erreicht!</h2>' +
        '<p>Du bist von <strong>' + esc(prevRank.title) + '</strong> auf <strong>' + esc(newRank.title) + '</strong> aufgestiegen. Weiter so!</p>' +
        '<button class="btn btn-primary lg" id="ru-ok">Weiter lernen</button>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector('#ru-ok').addEventListener('click', function () { ov.remove(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
  }

  window.PflegeUI = {
    icon: icon,
    esc: esc,
    toast: toast,
    celebrate: celebrate,
    progressRing: progressRing,
    mascotHTML: mascotHTML,
    rankBadgeHTML: rankBadgeHTML,
    showRankUp: showRankUp,
    openModal: openModal,
    closeModal: closeModal,
    articleSpan: articleSpan,
    hydrateDataIcons: hydrateDataIcons,
    bindMascot: bindMascot
  };
})();
