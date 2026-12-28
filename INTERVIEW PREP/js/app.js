/* =====================================================================
   KLANG – SPA Router, Navigation, Global Search & Settings
   ===================================================================== */
(function () {
  var NAV_GROUPS = [
    {
      label: 'Übersicht',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'home', kicker: 'KLANG 2.0 Lernzentrum' }
      ]
    },
    {
      label: 'KLANG 2.0 Core',
      items: [
        { id: 'daily', label: 'KLANG Daily', icon: 'newspaper', kicker: 'Deutsche Artikel & News', countFn: function () { return store().getAllArticles(false).length; } },
        { id: 'lexikon', label: 'KLANG Lexikon', icon: 'search', kicker: 'Smartes Wörterbuch', countFn: function () { return window.KlangLexikon ? window.KlangLexikon.buildUnifiedIndex().length : 0; } },
        { id: 'notebook', label: 'Vokabelheft (SRS)', icon: 'bookmark', kicker: 'Spaced Repetition', countFn: function () { return store().getState().notebook.length; } },
        { id: 'xp', label: 'KLANG XP & Challenges', icon: 'trophy', kicker: 'Ränge & Missionen' }
      ]
    },
    {
      label: 'Pflege & Interview',
      items: [
        { id: 'employer', label: 'Employer Interview', icon: 'briefcase', kicker: 'Arbeitgeber-Gespräch', countFn: function (d) { return (d.employerQuestions || []).length; } },
        { id: 'school', label: 'Pflegeschule Interview', icon: 'graduation', kicker: 'Schul-Aufnahmegespräch', countFn: function (d) { return (d.schoolQuestions || []).length; } },
        { id: 'pflegewissen', label: 'Pflegewissen', icon: 'heart', kicker: 'Fachliche Grundlagen', countFn: function (d) { return (d.pflegewissen || []).length; } },
        { id: 'vocabulary', label: 'Medical Vocabulary', icon: 'book', kicker: 'Fachwortschatz', countFn: function (d) { return (d.vocabulary || []).length; } },
        { id: 'sentences', label: 'German Sentences', icon: 'message', kicker: 'Sätze im Kontext', countFn: function (d) { return (d.sentences || []).length; } }
      ]
    },
    {
      label: 'Training & Praxis',
      items: [
        { id: 'speaking', label: 'Speaking Practice', icon: 'mic', kicker: 'Sprechen & Simulation' },
        { id: 'listening', label: 'Listening Practice', icon: 'headphones', kicker: 'Hörverstehen' },
        { id: 'reading', label: 'Reading Practice', icon: 'fileText', kicker: 'Leseverstehen' },
        { id: 'writing', label: 'Writing Practice', icon: 'pen', kicker: 'Schreibwerkstatt' },
        { id: 'grammar', label: 'Grammar & Verbverbindungen', icon: 'layers', kicker: 'Grammatik im Interview' },
        { id: 'shadowing', label: 'Shadowing Studio', icon: 'repeat', kicker: 'Aussprache & Fluss' },
        { id: 'challenges', label: '30-Tage-Plan & Tests', icon: 'star', kicker: 'Prüfungstraining' },
        { id: 'germany', label: 'Germany Preparation', icon: 'globe', kicker: 'Ausbildung & Alltag' }
      ]
    },
    {
      label: 'Account & Studio',
      items: [
        { id: 'profile', label: 'Mein Profil', icon: 'user', kicker: 'Konto & Ziele' },
        { id: 'admin', label: 'Admin (N&F)', icon: 'lock', kicker: 'CMS Vorschau' },
        { id: 'about', label: 'About Us · KLANG', icon: 'heart', kicker: 'Nafihkhan & Fidha' }
      ]
    }
  ];

  var FLAT_ROUTES = {};
  NAV_GROUPS.forEach(function (g) { g.items.forEach(function (it) { FLAT_ROUTES[it.id] = it; }); });

  var currentRoute = 'dashboard';
  var searchScope = 'all';

  function ui() { return window.PflegeUI; }
  function store() { return window.PflegeStore; }
  function audio() { return window.PflegeAudio; }
  function data() { return window.PflegeData || {}; }

  function renderSidebar() {
    var nav = document.getElementById('sidebar-nav');
    if (!nav) return;
    var d = data();
    nav.innerHTML = NAV_GROUPS.map(function (g) {
      return '<div class="nav-section-label">' + ui().esc(g.label) + '</div>' +
        g.items.map(function (it) {
          var badge = it.countFn ? '<span class="nav-badge">' + it.countFn(d) + '</span>' : '';
          return '<a href="#/' + it.id + '" class="nav-item ' + (currentRoute === it.id ? 'active' : '') + '" data-route="' + it.id + '">' +
            '<span class="nav-icon">' + ui().icon(it.icon) + '</span>' +
            '<span class="nav-label">' + ui().esc(it.label) + '</span>' +
            badge +
          '</a>';
        }).join('');
    }).join('');
  }

  function updateChrome() {
    var st = store().getState(), rank = store().getRank();
    var rEl = document.getElementById('sidebar-rank');
    var sEl = document.getElementById('sidebar-streak');
    var xbEl = document.getElementById('sidebar-xp-bar');
    var xtEl = document.getElementById('sidebar-xp-text');
    var lvEl = document.getElementById('sidebar-level-text');
    var bmEl = document.getElementById('sidebar-bookmark-count');
    var glEl = document.getElementById('topbar-level-label');
    var themeBtn = document.getElementById('btn-theme-toggle');

    if (rEl) rEl.textContent = rank.title;
    if (sEl) sEl.textContent = st.streak + ' ' + (st.streak === 1 ? 'Tag' : 'Tage');
    if (xbEl) xbEl.style.width = rank.progressPct + '%';
    if (xtEl) xtEl.textContent = st.xp + ' XP';
    if (lvEl) lvEl.textContent = 'Level ' + rank.level;
    if (bmEl) bmEl.textContent = st.bookmarks.length;
    if (glEl) glEl.textContent = (st.prefs.defaultLevel || 'b2').replace('b2p', 'B2+').toUpperCase();
    document.documentElement.setAttribute('data-theme', st.prefs.theme || 'dark');
    if (themeBtn) themeBtn.innerHTML = ui().icon(st.prefs.theme === 'light' ? 'moon' : 'sun');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', st.prefs.theme === 'light' ? '#eef4ff' : '#060b1a');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'false');
  }

  function renderRoute() {
    var hash = window.location.hash.replace(/^#\/?/, '').split('?')[0] || 'dashboard';
    if (!FLAT_ROUTES[hash]) hash = 'dashboard';
    currentRoute = hash;
    if (window.PflegeViewsSkills && window.PflegeViewsSkills.stopTimers) window.PflegeViewsSkills.stopTimers();
    if (window.KlangLexikon && window.KlangLexikon.closePopup) window.KlangLexikon.closePopup();

    var info = FLAT_ROUTES[hash];
    document.getElementById('topbar-title').textContent = info.label;
    document.getElementById('topbar-kicker').textContent = info.kicker;

    renderSidebar();
    updateChrome();
    closeMobileSidebar();
    document.querySelectorAll('#mobile-bottom-nav [data-mbn]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-mbn') === hash);
    });

    var root = document.getElementById('view-root');
    root.style.animation = 'none';
    void root.offsetWidth;
    root.style.animation = '';

    var vc = window.PflegeViewsCore, vl = window.PflegeViewsLang, vs = window.PflegeViewsSkills, vj = window.PflegeViewsJourney;
    var vn = window.KlangViewsNews, vx = window.KlangViewsLexikon, vh = window.KlangViewsHub;
    switch (hash) {
      case 'dashboard': vc.renderDashboard(root); break;
      case 'daily': vn.renderDaily(root); break;
      case 'lexikon': vx.renderLexikon(root); break;
      case 'notebook': vx.renderNotebook(root); break;
      case 'xp': vh.renderXpHub(root); break;
      case 'profile': vh.renderProfile(root); break;
      case 'admin': vh.renderAdmin(root); break;
      case 'employer': vc.renderEmployer(root); break;
      case 'school': vc.renderSchool(root); break;
      case 'pflegewissen': vc.renderPflegewissen(root); break;
      case 'vocabulary': vl.renderVocabulary(root); break;
      case 'sentences': vl.renderSentences(root); break;
      case 'speaking': vs.renderSpeaking(root); break;
      case 'listening': vs.renderListening(root); break;
      case 'reading': vs.renderReading(root); break;
      case 'writing': vs.renderWriting(root); break;
      case 'grammar': vl.renderGrammar(root); break;
      case 'shadowing': vl.renderShadowing(root); break;
      case 'challenges': vj.renderChallenges(root); break;
      case 'germany': vj.renderGermany(root); break;
      case 'about': vj.renderAbout(root); break;
      default: vc.renderDashboard(root);
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  /* ===================================================================
     Global Search Overlay (Ctrl+K)
     =================================================================== */
  function openSearch() {
    document.getElementById('search-modal').classList.remove('hidden');
    var inp = document.getElementById('global-search-input');
    renderSearchChips();
    setTimeout(function () { inp.focus(); inp.select(); }, 30);
    runSearch(inp.value);
  }
  function closeSearch() {
    document.getElementById('search-modal').classList.add('hidden');
  }
  function renderSearchChips() {
    var scopes = [
      ['all', 'Alle'], ['daily', 'Daily News'], ['lexikon', 'Lexikon'], ['employer', 'Employer'], ['school', 'Pflegeschule'],
      ['vocab', 'Pflege-Vok.'], ['sentences', 'Sätze'], ['pw', 'Pflegewissen'], ['grammar', 'Grammatik']
    ];
    var wrap = document.getElementById('search-filter-chips');
    wrap.innerHTML = scopes.map(function (sc) {
      return '<button class="chip ' + (searchScope === sc[0] ? 'active' : '') + '" data-sc="' + sc[0] + '">' + sc[1] + '</button>';
    }).join('');
    wrap.querySelectorAll('[data-sc]').forEach(function (b) {
      b.addEventListener('click', function () {
        searchScope = b.getAttribute('data-sc');
        renderSearchChips();
        runSearch(document.getElementById('global-search-input').value);
      });
    });
  }
  function runSearch(raw) {
    var q = (raw || '').trim().toLowerCase();
    var res = document.getElementById('global-search-results');
    if (q.length < 2) {
      res.innerHTML = '<div class="empty-hint">Mindestens 2 Zeichen eingeben (z. B. <em>Nachtdienst</em>, <em>Blutdruck</em>, <em>Konjunktiv</em>, <em>Demenz</em>, <em>night shift</em>).</div>';
      return;
    }
    var d = data(), hits = [];
    if (searchScope === 'all' || searchScope === 'daily') {
      store().getAllArticles(false).forEach(function (x) {
        if ((x.headline + ' ' + x.summaryEn + ' ' + x.category).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Daily', color: 'cyan', title: x.headline, sub: x.cefr + ' · ' + x.category, action: function () { window.KlangViewsNews.openArticle(x.id); } });
      });
    }
    if (searchScope === 'all' || searchScope === 'lexikon') {
      (window.KlangLexikon ? window.KlangLexikon.searchLexikon(q).results.slice(0, 8) : []).forEach(function (x) {
        hits.push({ kind: 'Lexikon', color: 'violet', title: (x.display || x.word) + ' (' + x.en + ')', sub: x.cefr + ' · ' + x.pos, action: function () { window.location.hash = '#/lexikon'; } });
      });
    }
    if (searchScope === 'all' || searchScope === 'employer') {
      (d.employerQuestions || []).forEach(function (x) {
        if ((x.q + ' ' + x.qEn + ' ' + x.cat + ' ' + x.b2).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Employer', color: 'cyan', title: x.q, sub: x.cat + ' · ' + x.qEn, action: function () { window.PflegeViewsCore.openInterviewItem('employer', x.id); } });
      });
    }
    if (searchScope === 'all' || searchScope === 'school') {
      (d.schoolQuestions || []).forEach(function (x) {
        if ((x.q + ' ' + x.qEn + ' ' + x.cat + ' ' + x.b2).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Pflegeschule', color: 'violet', title: x.q, sub: x.cat + ' · ' + x.qEn, action: function () { window.PflegeViewsCore.openInterviewItem('school', x.id); } });
      });
    }
    if (searchScope === 'all' || searchScope === 'vocab') {
      (d.vocabulary || []).forEach(function (x) {
        if ((x.de + ' ' + x.en + ' ' + x.example).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Vokabel', color: 'emerald', title: x.de + ' (' + x.en + ')', sub: x.cat + ' · ' + x.example, action: function () { window.location.hash = '#/vocabulary'; } });
      });
    }
    if (searchScope === 'all' || searchScope === 'sentences') {
      (d.sentences || []).forEach(function (x) {
        if ((x.de + ' ' + x.en + ' ' + (x.highlight || '')).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Satz', color: 'amber', title: x.de, sub: x.en, action: function () { window.location.hash = '#/sentences'; } });
      });
    }
    if (searchScope === 'all' || searchScope === 'pw') {
      (d.pflegewissen || []).forEach(function (x) {
        if ((x.title + ' ' + x.subtitle + ' ' + x.summaryDe).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Pflegewissen', color: 'rose', title: x.title, sub: x.subtitle, action: function () { window.PflegeViewsCore.openPwItem(x.id); } });
      });
    }
    if (searchScope === 'all' || searchScope === 'grammar') {
      ((d.grammar && d.grammar.topics) || []).forEach(function (x) {
        if ((x.title + ' ' + x.summary).toLowerCase().indexOf(q) !== -1) hits.push({ kind: 'Grammatik', color: 'violet', title: x.title, sub: x.badge, action: function () { window.location.hash = '#/grammar'; } });
      });
    }
    if (!hits.length) {
      res.innerHTML = '<div class="empty-hint">Keine Treffer für „' + ui().esc(raw) + '“.</div>';
      return;
    }
    hits = hits.slice(0, 30);
    res.innerHTML = hits.map(function (h, i) {
      return '<button class="search-hit" data-hit="' + i + '"><div style="min-width:0;flex:1;"><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + ui().esc(h.title) + '</div><div class="xs muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + ui().esc(h.sub) + '</div></div><span class="badge badge-' + h.color + '">' + ui().esc(h.kind) + '</span></button>';
    }).join('');
    res.querySelectorAll('[data-hit]').forEach(function (b) {
      b.addEventListener('click', function () {
        closeSearch();
        hits[+b.getAttribute('data-hit')].action();
      });
    });
  }

  /* ===================================================================
     Bookmarks Modal & Settings Modal
     =================================================================== */
  function openBookmarksModal() {
    var ids = store().getState().bookmarks || [];
    var d = data();
    if (!ids.length) {
      ui().openModal('Gespeicherte Favoriten', '<div class="empty-hint">Du hast noch keine Lesezeichen gesetzt. Klicke bei Fragen, Vokabeln oder Sätzen auf das Lesezeichen-/Stern-Symbol.</div>');
      return;
    }
    var items = [];
    ids.forEach(function (id) {
      var found;
      if (id.indexOf('emp-') === 0) {
        found = (d.employerQuestions || []).find(function (x) { return x.id === id; });
        if (found) items.push({ id: id, kind: 'Employer', title: found.q, sub: found.cat, go: function () { window.PflegeViewsCore.openInterviewItem('employer', id); } });
      } else if (id.indexOf('sch-') === 0) {
        found = (d.schoolQuestions || []).find(function (x) { return x.id === id; });
        if (found) items.push({ id: id, kind: 'Pflegeschule', title: found.q, sub: found.cat, go: function () { window.PflegeViewsCore.openInterviewItem('school', id); } });
      } else if (id.indexOf('v-') === 0) {
        found = (d.vocabulary || []).find(function (x) { return x.id === id; });
        if (found) items.push({ id: id, kind: 'Vokabel', title: found.de, sub: found.en, go: function () { window.location.hash = '#/vocabulary'; } });
      } else if (id.indexOf('s-') === 0) {
        found = (d.sentences || []).find(function (x) { return x.id === id; });
        if (found) items.push({ id: id, kind: 'Satz', title: found.de, sub: found.en, go: function () { window.location.hash = '#/sentences'; } });
      }
    });
    ui().openModal('Gespeicherte Favoriten (' + items.length + ')',
      '<div class="stack-sm">' +
        items.map(function (it, i) {
          return '<div class="search-hit" style="cursor:pointer;" data-bm-go="' + i + '"><div style="min-width:0;flex:1;"><div style="font-weight:600;">' + ui().esc(it.title) + '</div><div class="xs muted">' + ui().esc(it.kind + ' · ' + it.sub) + '</div></div><button class="icon-btn sm" data-bm-del="' + it.id + '" title="Entfernen">' + ui().icon('x') + '</button></div>';
        }).join('') +
      '</div>'
    );
    document.querySelectorAll('[data-bm-go]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('[data-bm-del]')) return;
        ui().closeModal();
        items[+el.getAttribute('data-bm-go')].go();
      });
    });
    document.querySelectorAll('[data-bm-del]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        store().toggleBookmark(b.getAttribute('data-bm-del'));
        openBookmarksModal();
      });
    });
  }

  function openSettingsModal() {
    var st = store().getState(), prefs = st.prefs;
    var voices = audio().getGermanVoices();
    ui().openModal('Einstellungen & Datensicherung',
      '<div class="stack">' +
        '<div class="row-between"><div><div style="font-weight:600;">Erscheinungsbild</div><div class="xs muted">Dunkles Navy-Glass oder helles Frost-Design</div></div><button class="btn sm" id="set-theme">' + (prefs.theme === 'light' ? 'Zu Dunkel wechseln' : 'Zu Hell wechseln') + '</button></div>' +
        '<div class="row-between"><div><div style="font-weight:600;">Standard-Antwortniveau</div><div class="xs muted">Wird bei Interviewfragen vorausgewählt</div></div>' +
          '<select class="select" id="set-lvl"><option value="b1"' + (prefs.defaultLevel === 'b1' ? ' selected' : '') + '>B1 (Einfach)</option><option value="b2"' + (prefs.defaultLevel === 'b2' ? ' selected' : '') + '>B2 (Natürlich)</option><option value="b2p"' + (prefs.defaultLevel === 'b2p' ? ' selected' : '') + '>B2+ (Professionell)</option></select>' +
        '</div>' +
        '<div class="row-between"><div><div style="font-weight:600;">Englische Übersetzungen anzeigen</div><div class="xs muted">Ausblenden für intensives Deutsch-Training</div></div><button class="chip ' + (prefs.showTranslations ? 'active' : '') + '" id="set-trans">' + (prefs.showTranslations ? 'An' : 'Aus') + '</button></div>' +
        (voices.length ? (
          '<label class="stack-sm"><span style="font-weight:600;font-size:0.9rem;">Deutsche Audio-Stimme</span><select class="select" id="set-voice"><option value="">Automatisch</option>' +
            voices.map(function (v) { return '<option value="' + ui().esc(v.voiceURI) + '"' + (prefs.voiceURI === v.voiceURI ? ' selected' : '') + '>' + ui().esc(v.name + ' (' + v.lang + ')') + '</option>'; }).join('') +
          '</select></label>'
        ) : '') +
        '<hr style="border:none;border-top:1px solid var(--divider);" />' +
        '<div class="stack-sm"><div style="font-weight:600;">Fortschritt sichern / übertragen</div>' +
          '<div class="row">' +
            '<button class="btn sm" id="set-export">' + ui().icon('download') + ' Backup exportieren (.json)</button>' +
            '<label class="btn sm" style="cursor:pointer;">' + ui().icon('upload') + ' Backup importieren<input type="file" id="set-import" accept=".json" style="display:none;" /></label>' +
            '<button class="btn sm btn-rose" id="set-reset">Alles zurücksetzen</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    document.getElementById('set-theme').addEventListener('click', function () { store().setPref('theme', prefs.theme === 'light' ? 'dark' : 'light'); updateChrome(); openSettingsModal(); });
    document.getElementById('set-lvl').addEventListener('change', function (e) { store().setPref('defaultLevel', e.target.value); updateChrome(); renderRoute(); });
    document.getElementById('set-trans').addEventListener('click', function () { store().setPref('showTranslations', !prefs.showTranslations); openSettingsModal(); renderRoute(); });
    var sv = document.getElementById('set-voice'); if (sv) sv.addEventListener('change', function (e) { store().setPref('voiceURI', e.target.value); });
    document.getElementById('set-export').addEventListener('click', function () {
      var blob = new Blob([store().exportJSON()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'klang-backup-' + store().todayStr() + '.json';
      a.click();
      ui().toast('Backup heruntergeladen!', 'ok');
    });
    document.getElementById('set-import').addEventListener('change', function (e) {
      var file = e.target.files[0]; if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try { store().importJSON(reader.result); ui().toast('Backup erfolgreich geladen!', 'ok'); ui().closeModal(); updateChrome(); renderRoute(); }
        catch (err) { ui().toast('Ungültige Backup-Datei.', 'err'); }
      };
      reader.readAsText(file);
    });
    document.getElementById('set-reset').addEventListener('click', function () {
      if (window.confirm('Möchtest du wirklich deinen gesamten Lernfortschritt, XP und Notizen löschen?')) {
        store().resetAll();
        ui().closeModal();
        updateChrome();
        renderRoute();
        ui().toast('Fortschritt zurückgesetzt.', '');
      }
    });
  }

  /* ===================================================================
     Initialize App
     =================================================================== */
  function init() {
    ui().hydrateDataIcons(document);
    document.getElementById('mobile-menu-btn').innerHTML = ui().icon('menu');
    document.getElementById('sidebar-close-btn').innerHTML = ui().icon('x');
    document.getElementById('search-close-btn').innerHTML = ui().icon('x');
    document.getElementById('app-modal-close').innerHTML = ui().icon('x');
    document.getElementById('fa-pause-btn').innerHTML = ui().icon('pause');
    document.getElementById('fa-stop-btn').innerHTML = ui().icon('square');

    // Mobile drawer
    document.getElementById('mobile-menu-btn').addEventListener('click', function () {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebar-backdrop').classList.add('open');
      this.setAttribute('aria-expanded', 'true');
    });
    document.getElementById('sidebar-close-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);
    var mbnMenu = document.getElementById('mbn-menu-btn');
    if (mbnMenu) mbnMenu.addEventListener('click', function () {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebar-backdrop').classList.add('open');
      document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'true');
    });

    // Topbar controls
    document.getElementById('btn-theme-toggle').addEventListener('click', function () {
      var cur = store().getState().prefs.theme || 'dark';
      store().setPref('theme', cur === 'light' ? 'dark' : 'light');
      updateChrome();
    });
    document.getElementById('btn-global-level').addEventListener('click', function () {
      var order = ['b1', 'b2', 'b2p'];
      var cur = store().getState().prefs.defaultLevel || 'b2';
      var next = order[(order.indexOf(cur) + 1) % order.length];
      store().setPref('defaultLevel', next);
      updateChrome();
      ui().toast('Standard-Niveau: ' + next.replace('b2p', 'B2+').toUpperCase(), '');
      if (currentRoute === 'employer' || currentRoute === 'school' || currentRoute === 'speaking') renderRoute();
    });
    document.getElementById('btn-global-search').addEventListener('click', openSearch);
    document.getElementById('search-close-btn').addEventListener('click', closeSearch);
    document.getElementById('search-modal').addEventListener('click', function (e) { if (e.target.id === 'search-modal') closeSearch(); });
    document.getElementById('global-search-input').addEventListener('input', function (e) { runSearch(e.target.value); });

    document.getElementById('btn-bookmarks-drawer').addEventListener('click', openBookmarksModal);
    document.getElementById('btn-settings-modal').addEventListener('click', openSettingsModal);
    document.getElementById('app-modal-close').addEventListener('click', ui().closeModal);
    document.getElementById('app-modal').addEventListener('click', function (e) { if (e.target.id === 'app-modal') ui().closeModal(); });

    // Audio controls
    document.getElementById('btn-audio-stop-top').addEventListener('click', function () { audio().stop(); });
    document.getElementById('fa-stop-btn').addEventListener('click', function () { audio().stop(); });
    document.getElementById('fa-pause-btn').addEventListener('click', function () { audio().togglePause(); });
    document.getElementById('fa-rate-btn').addEventListener('click', function () { audio().cycleRate(); });
    audio().onStateChange(function (st) {
      var pb = document.getElementById('fa-pause-btn');
      if (pb) pb.innerHTML = ui().icon(st.isPaused ? 'play' : 'pause');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        if (window.KlangLexikon && window.KlangLexikon.closePopup) window.KlangLexikon.closePopup();
        closeSearch();
        ui().closeModal();
        closeMobileSidebar();
      }
    });

    store().subscribe(updateChrome);
    window.addEventListener('hashchange', renderRoute);
    renderRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
