/* =====================================================================
   KLANG – Core Views: Dashboard, Employer (200), Pflegeschule (100), Pflegewissen
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Audio = function () { return window.PflegeAudio; };
  var Data = function () { return window.PflegeData || {}; };

  // Persistent filter state across re-renders
  var interviewState = {
    employer: { search: '', catId: 'all', diff: 'all', onlyFav: false, onlyOpen: false, page: 1, openId: null, cardLevel: {} },
    school: { search: '', catId: 'all', diff: 'all', onlyFav: false, onlyOpen: false, page: 1, openId: null, cardLevel: {} }
  };
  var pwState = { activeId: null, quizAnswers: {} };

  function jumpShadowing(text, label) {
    window.PflegeShadowPreset = { text: text, label: label || 'Interview-Antwort' };
    window.location.hash = '#/shadowing';
  }

  /* ===================================================================
     1. KLANG 2.0 DASHBOARD
     =================================================================== */
  function renderDashboard(root) {
    var ui = UI(), st = Store().getState(), m = Store().getMetrics(), rank = Store().getRank();
    var pr = st.profile || { displayName: 'KLANG Learner', avatarColor: 'cyan', cefrLevel: 'B2', dailyGoalMin: 20 };
    var d = Data();
    var empTotal = (d.employerQuestions || []).length;
    var schTotal = (d.schoolQuestions || []).length;
    var vocTotal = (d.vocabulary || []).length;
    var senTotal = (d.sentences || []).length;
    var pwTotal = (d.pflegewissen || []).length;
    var allArts = Store().getAllArticles(false);
    var dayNum = Math.floor(Date.now() / 86400000);
    var recArts = allArts.length >= 2 ? [allArts[dayNum % allArts.length], allArts[(dayNum + 5) % allArts.length]] : allArts.slice(0, 2);

    var todayLog = Store().ensureTodayLog();
    var today = Store().todayStr();
    var v2Done = (st.dailyTasksV2 && st.dailyTasksV2[today]) || {};
    var v2Count = Object.keys(v2Done).length;
    var vocabGoal = st.prefs.dailyVocabGoal || 10;
    var vocabTodayPct = Math.min(100, Math.round(((todayLog.vocab || 0) / vocabGoal) * 100));

    var empPct = empTotal ? Math.round((m.empPracticed / empTotal) * 100) : 0;
    var schPct = schTotal ? Math.round((m.schPracticed / schTotal) * 100) : 0;
    var vocPct = vocTotal ? Math.round((m.vocabMastered / vocTotal) * 100) : 0;
    var senPct = senTotal ? Math.round((m.sentencesLearned / senTotal) * 100) : 0;
    var pwPct = pwTotal ? Math.round((m.pwDone / pwTotal) * 100) : 0;
    var dueWords = Store().getDueNotebookWords();
    var initials = (pr.displayName || 'KL').trim().slice(0, 2).toUpperCase();
    var greeting = new Date().getHours() < 12 ? 'Guten Morgen' : (new Date().getHours() < 18 ? 'Guten Tag' : 'Guten Abend');

    var modules = [
      { route: 'daily', icon: 'newspaper', title: 'KLANG Daily', desc: allArts.length + ' Artikel (A1–C2) · Klickbare Wörter & Audio', badge: m.articlesRead + ' gelesen', color: 'cyan' },
      { route: 'lexikon', icon: 'search', title: 'KLANG Lexikon', desc: Store().getAllLexikon().length + ' Lexikon + ' + vocTotal + ' Pflegewörter · Tippfehler-Suche', badge: 'A1–C2', color: 'violet' },
      { route: 'notebook', icon: 'bookmark', title: 'Vokabelheft (SRS)', desc: 'Persönliche Sammlung · Flashcards & Spaced Repetition', badge: dueWords.length + ' fällig', color: 'emerald' },
      { route: 'xp', icon: 'trophy', title: 'KLANG XP & Challenges', desc: 'Bronze → Conqueror · Täglich, Woche & Monat', badge: rank.title, color: 'amber' },
      { route: 'employer', icon: 'briefcase', title: 'Employer Interview', desc: empTotal + ' Fragen in 15 Kategorien · B1/B2/B2+', badge: m.empPracticed + '/' + empTotal, color: 'cyan' },
      { route: 'school', icon: 'graduation', title: 'Pflegeschule Interview', desc: schTotal + ' Schulfragen · Theorie, Lernen & Praxis', badge: m.schPracticed + '/' + schTotal, color: 'violet' },
      { route: 'pflegewissen', icon: 'heart', title: 'Pflegewissen', desc: pwTotal + ' Kernmodule inkl. Vitalzeichen & Hygiene', badge: m.pwDone + '/' + pwTotal, color: 'rose' },
      { route: 'vocabulary', icon: 'book', title: 'Medical Vocabulary', desc: vocTotal + ' Wörter · Karteikarten & Quiz', badge: m.vocabMastered + '/' + vocTotal, color: 'emerald' },
      { route: 'sentences', icon: 'message', title: 'German Sentences', desc: senTotal + ' Alltag- & Pflegesätze mit Aussprache', badge: m.sentencesLearned + '/' + senTotal, color: 'cyan' },
      { route: 'speaking', icon: 'mic', title: 'Speaking Practice', desc: 'Zufallsfragen, Aufnahme, Timer & Mock-Interview', badge: m.speakingSessions + 'x geübt', color: 'amber' },
      { route: 'listening', icon: 'headphones', title: 'Listening Practice', desc: ((d.skills && d.skills.listening) || []).length + ' Dialoge mit Stimmen & Transkript', badge: m.listeningDone + ' erledigt', color: 'violet' },
      { route: 'reading', icon: 'fileText', title: 'Reading Practice', desc: ((d.skills && d.skills.reading) || []).length + ' Texte mit Wort-Popup & Fragen', badge: m.readingDone + ' erledigt', color: 'cyan' },
      { route: 'writing', icon: 'pen', title: 'Writing Practice', desc: ((d.skills && d.skills.writing) || []).length + ' E-Mail-, Motivations- & Doku-Aufgaben', badge: m.writingDone + ' erledigt', color: 'emerald' },
      { route: 'grammar', icon: 'layers', title: 'Grammar & Verbverbindungen', desc: '10 Grammatik-Themen & 48 Verbverbindungen', badge: m.grammarDone + '/10', color: 'violet' },
      { route: 'shadowing', icon: 'repeat', title: 'Shadowing Studio', desc: 'Chunk-Player, Sprechpausen & Vergleichsaufnahme', badge: m.shadowSessions + ' Sessions', color: 'cyan' },
      { route: 'germany', icon: 'globe', title: 'Germany Preparation', desc: 'Ausbildungsstruktur, Kultur & Checkliste', badge: m.checklistDone + ' abgehakt', color: 'emerald' }
    ];

    root.innerHTML =
      '<section class="hero">' +
        '<div class="hero-content">' +
          '<div class="row" style="gap:8px;margin-bottom:10px;">' +
            '<a href="#/profile" class="hero-eyebrow" style="margin-bottom:0;text-decoration:none;">' + ui.icon('sparkles') + ' ' + greeting + ', ' + ui.esc(pr.displayName) + '!</a>' +
            ui.rankBadgeHTML(rank) +
            '<span class="cefr-pill cefr-' + ui.esc(pr.cefrLevel || 'B2') + '">CEFR ' + ui.esc(pr.cefrLevel || 'B2') + '</span>' +
          '</div>' +
          '<h2>Willkommen bei <span class="gradient-text">KLANG 2.0</span></h2>' +
          '<p class="hero-tagline">Learn Together. Grow Together. Build Your Future.</p>' +
          '<p>Deine Plattform für <strong>KLANG Daily</strong> (interaktive Artikel mit Wort-Popup), <strong>KLANG Lexikon</strong>, Spaced-Repetition-Vokabelheft, <strong>300+ Nursing-Interviewfragen</strong> und echtes XP-Ranking von Bronze bis Conqueror.</p>' +
          '<div class="row">' +
            '<a href="#/daily" class="btn btn-primary">' + ui.icon('newspaper') + ' KLANG Daily lesen</a>' +
            '<a href="#/lexikon" class="btn">' + ui.icon('search') + ' Lexikon öffnen</a>' +
            '<a href="#/employer" class="btn">' + ui.icon('briefcase') + ' Interview (300)</a>' +
          '</div>' +
          '<div class="hero-byline">Created with care by <strong>Nafihkhan &amp; Fidha</strong> · <a href="#/about" style="color:var(--cyan);text-decoration:none;font-weight:600;">About Us →</a></div>' +
        '</div>' +
        '<div class="hero-visual">' +
          ui.mascotHTML('Learn Together. Grow Together!') +
        '</div>' +
      '</section>' +

      '<!-- Student XP & Quick Stats -->' +
      '<section class="card" style="margin-bottom:18px;padding:18px 20px;">' +
        '<div class="row-between" style="gap:16px;">' +
          '<div class="row" style="gap:14px;">' +
            '<a href="#/profile" class="profile-avatar avatar-' + ui.esc(pr.avatarColor || 'cyan') + '" style="width:52px;height:52px;border-radius:16px;font-size:1.25rem;text-decoration:none;">' + ui.esc(initials) + '</a>' +
            '<div>' +
              '<div class="row" style="gap:8px;"><strong style="font-size:1.05rem;">' + ui.esc(pr.displayName) + '</strong><span class="badge badge-cyan">' + ui.esc(pr.subscriptionTier || 'Free Preview') + '</span></div>' +
              '<div class="xs muted" style="margin-top:2px;">Rang: <strong>' + ui.esc(rank.title) + '</strong> · ' + (rank.xpToNext > 0 ? ('Noch ' + rank.xpToNext + ' XP bis ' + ui.esc(rank.nextName)) : 'Maximalrang erreicht!') + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="flex:1;min-width:200px;max-width:400px;">' +
            '<div class="row-between xs mono" style="margin-bottom:5px;"><span>' + st.xp + ' XP</span><span>' + rank.progressPct + '% → ' + ui.esc(rank.nextName) + '</span></div>' +
            '<div class="progress-track" style="height:10px;"><div class="progress-fill" style="width:' + rank.progressPct + '%"></div></div>' +
          '</div>' +
          '<a href="#/xp" class="btn sm btn-primary">' + ui.icon('trophy') + ' XP &amp; Ränge</a>' +
        '</div>' +
      '</section>' +

      '<section class="grid-4" style="margin-bottom:18px;">' +
        '<div class="card stat-card"><div class="stat-icon amber">' + ui.icon('flame') + '</div><div><div class="stat-value">' + st.streak + ' ' + (st.streak === 1 ? 'Tag' : 'Tage') + '</div><div class="stat-label">Lernserie (Best: ' + (st.bestStreak || st.streak) + ')</div></div></div>' +
        '<div class="card stat-card"><div class="stat-icon">' + ui.icon('newspaper') + '</div><div><div class="stat-value">' + m.articlesRead + ' / ' + allArts.length + '</div><div class="stat-label">Artikel abgeschlossen</div></div></div>' +
        '<div class="card stat-card"><div class="stat-icon emerald">' + ui.icon('bookmark') + '</div><div><div class="stat-value">' + m.notebookCount + '</div><div class="stat-label">Gespeicherte Vokabeln (' + dueWords.length + ' fällig)</div></div></div>' +
        '<div class="card stat-card"><div class="stat-icon violet">' + ui.icon('check') + '</div><div><div class="stat-value">' + v2Count + ' / 12</div><div class="stat-label">Tägliche Aufgaben heute</div></div></div>' +
      '</section>' +

      '<section class="grid-2" style="margin-bottom:20px;">' +
        '<div class="card stack">' +
          '<div class="row-between"><div><h3>2 Lese-Empfehlungen heute</h3><p class="xs muted">KLANG Daily · Klicke jedes Wort im Artikel für sofortige Hilfe</p></div><a href="#/daily" class="btn sm">Alle Artikel</a></div>' +
          '<div class="stack-sm">' +
            recArts.map(function (a) {
              return '<button class="card-soft interactive" data-dash-art="' + ui.esc(a.id) + '" style="text-align:left;width:100%;border:1px solid var(--glass-border);cursor:pointer;">' +
                '<div class="row-between" style="margin-bottom:4px;"><span class="cefr-pill cefr-' + ui.esc(a.cefr) + '">' + ui.esc(a.cefr) + '</span><span class="xs muted">' + ui.esc(a.category) + ' · ' + (a.readMin || 3) + ' Min</span></div>' +
                '<div style="font-weight:700;font-size:0.96rem;color:var(--text-primary);">' + ui.esc(a.headline) + '</div>' +
                '<div class="xs muted" style="margin-top:3px;">' + ui.esc(a.summaryEn) + '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="card stack">' +
          '<div class="row-between"><div><h3>Statistiken &amp; Tagesziele</h3><p class="xs muted">Heute: +' + (todayLog.xp || 0) + ' XP · Ziel: ' + (pr.dailyGoalMin || 20) + ' Min/Tag</p></div><a href="#/xp" class="btn sm">Challenges</a></div>' +
          '<div class="grid-2" style="gap:10px;">' +
            '<div class="card-soft row" style="gap:10px;flex-wrap:nowrap;">' + ui.progressRing(empPct, 'var(--cyan)', 'Employer') + '<div><div style="font-weight:700;font-size:0.86rem;">Arbeitgeber</div><div class="xs muted">' + m.empPracticed + '/' + empTotal + '</div></div></div>' +
            '<div class="card-soft row" style="gap:10px;flex-wrap:nowrap;">' + ui.progressRing(schPct, 'var(--violet)', 'Pflegeschule') + '<div><div style="font-weight:700;font-size:0.86rem;">Pflegeschule</div><div class="xs muted">' + m.schPracticed + '/' + schTotal + '</div></div></div>' +
            '<div class="card-soft row" style="gap:10px;flex-wrap:nowrap;">' + ui.progressRing(vocPct, 'var(--emerald)', 'Vokabeln') + '<div><div style="font-weight:700;font-size:0.86rem;">Pflege-Vok.</div><div class="xs muted">' + m.vocabMastered + '/' + vocTotal + '</div></div></div>' +
            '<div class="card-soft row" style="gap:10px;flex-wrap:nowrap;">' + ui.progressRing(senPct, 'var(--amber)', 'Sätze') + '<div><div style="font-weight:700;font-size:0.86rem;">Sätze</div><div class="xs muted">' + m.sentencesLearned + '/' + senTotal + '</div></div></div>' +
          '</div>' +
          '<div>' +
            '<div class="row-between xs muted" style="margin-bottom:4px;"><span>Heutiges Vokabelziel</span><span>' + (todayLog.vocab || 0) + ' / ' + vocabGoal + ' Wörter</span></div>' +
            '<div class="progress-track"><div class="progress-fill emerald" style="width:' + vocabTodayPct + '%"></div></div>' +
            '<div class="row-between xs muted" style="margin:9px 0 4px;"><span>Pflegewissen</span><span>' + m.pwDone + ' / ' + pwTotal + ' Themen</span></div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pwPct + '%"></div></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section>' +
        '<div class="section-header"><div><h2>Alle Lernmodule</h2><p>KLANG 2.0 vereint News-Reader, Smart-Lexikon, SRS-Vokabelheft, Gaming-XP und alle Pflege- &amp; Interview-Module.</p></div><button class="btn sm" id="btn-dash-random-q">' + ui.icon('shuffle') + ' Zufallsfrage</button></div>' +
        '<div class="grid-auto">' +
          modules.map(function (mod) {
            return '<a href="#/' + mod.route + '" class="card interactive" style="text-decoration:none;display:flex;flex-direction:column;gap:10px;">' +
              '<div class="row-between">' +
                '<div class="stat-icon ' + (mod.color === 'cyan' ? '' : mod.color) + '" style="width:40px;height:40px;border-radius:12px;">' + ui.icon(mod.icon) + '</div>' +
                '<span class="badge badge-' + mod.color + '">' + ui.esc(mod.badge) + '</span>' +
              '</div>' +
              '<div><h3 style="font-size:1.03rem;">' + ui.esc(mod.title) + '</h3><p class="small muted" style="margin-top:3px;">' + ui.esc(mod.desc) + '</p></div>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="creator-banner glass">' +
        '<div class="row" style="gap:14px;">' +
          '<div class="creator-monograms" aria-hidden="true">' +
            '<span class="monogram-avatar">N</span>' +
            '<span class="monogram-avatar fidha">F</span>' +
          '</div>' +
          '<div>' +
            '<div class="xs" style="font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--cyan);">KLANG · Created by Nafihkhan &amp; Fidha</div>' +
            '<div style="font-family:var(--font-display);font-size:1.04rem;font-weight:600;margin-top:2px;">Learn Together. Grow Together. Build Your Future.</div>' +
            '<div class="xs muted" style="margin-top:2px;">Mit Sorgfalt entwickelt für internationale Deutschlernende und angehende Pflegefachkräfte.</div>' +
          '</div>' +
        '</div>' +
        '<div class="row"><a href="#/about" class="btn sm">' + ui.icon('heart') + ' About Us →</a><a href="#/admin" class="btn sm btn-ghost">' + ui.icon('lock') + ' Admin</a></div>' +
      '</section>';

    ui.bindMascot(root);
    root.querySelectorAll('[data-dash-art]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.KlangViewsNews) window.KlangViewsNews.openArticle(btn.getAttribute('data-dash-art'));
      });
    });
    var rndBtn = root.querySelector('#btn-dash-random-q');
    if (rndBtn) {
      rndBtn.addEventListener('click', function () {
        var all = (d.employerQuestions || []).concat(d.schoolQuestions || []);
        if (!all.length) return;
        var q = all[Math.floor(Math.random() * all.length)];
        ui.openModal('Zufällige Interviewfrage',
          '<div class="stack">' +
            '<div class="row"><span class="badge badge-cyan">' + ui.esc(q.cat) + '</span><span class="badge">' + ui.esc(q.diff) + '</span></div>' +
            '<h3 style="font-size:1.2rem;">' + ui.esc(q.q) + '</h3>' +
            '<p class="small muted">' + ui.esc(q.qEn) + '</p>' +
            '<div class="row">' +
              '<button class="btn btn-primary sm" id="rnd-play-q">' + ui.icon('volume') + ' Frage vorlesen</button>' +
              '<button class="btn sm" id="rnd-show-ans">' + ui.icon('sparkles') + ' B2-Musterantwort zeigen</button>' +
            '</div>' +
            '<div id="rnd-ans-box" class="answer-box hidden"><div class="answer-de">' + ui.esc(q.b2) + '</div><div class="answer-en">' + ui.esc(q.b2En) + '</div></div>' +
          '</div>'
        );
        var p = document.getElementById('rnd-play-q');
        var s = document.getElementById('rnd-show-ans');
        if (p) p.addEventListener('click', function () { Audio().speak(q.q, { label: 'Interviewfrage' }); });
        if (s) s.addEventListener('click', function () { document.getElementById('rnd-ans-box').classList.remove('hidden'); });
      });
    }
  }

  /* ===================================================================
     2 & 3. EMPLOYER & PFLEGESCHULE INTERVIEW VIEWS
     =================================================================== */
  function renderInterviewBank(root, mode) {
    var ui = UI(), d = Data(), st = Store().getState();
    var isEmployer = mode === 'employer';
    var items = isEmployer ? (d.employerQuestions || []) : (d.schoolQuestions || []);
    var fs = interviewState[mode];
    var defaultLevel = st.prefs.defaultLevel || 'b2';
    var showTrans = st.prefs.showTranslations !== false;

    // Collect categories with counts
    var catMap = {};
    var catOrder = [];
    items.forEach(function (it) {
      if (!catMap[it.catId]) {
        catMap[it.catId] = { id: it.catId, name: it.cat, count: 0 };
        catOrder.push(catMap[it.catId]);
      }
      catMap[it.catId].count++;
    });

    // Apply filters
    var query = fs.search.trim().toLowerCase();
    var filtered = items.filter(function (it) {
      if (fs.catId !== 'all' && it.catId !== fs.catId) return false;
      if (fs.diff !== 'all' && it.diff !== fs.diff) return false;
      if (fs.onlyFav && !Store().isBookmarked(it.id)) return false;
      if (fs.onlyOpen && st.practiced[it.id]) return false;
      if (query) {
        var hay = (it.q + ' ' + it.qEn + ' ' + it.cat + ' ' + it.b1 + ' ' + it.b2 + ' ' + it.b2p + ' ' + (it.vocab || []).map(function (v) { return v.term + ' ' + v.en; }).join(' ')).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    var practicedCount = items.filter(function (it) { return !!st.practiced[it.id]; }).length;
    var perPage = 16;
    var totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (fs.page > totalPages) fs.page = totalPages;
    var start = (fs.page - 1) * perPage;
    var slice = filtered.slice(start, start + perPage);

    root.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<h2>' + (isEmployer ? 'Arbeitgeber-Vorstellungsgespräch' : 'Pflegeschule-Vorstellungsgespräch') + '</h2>' +
          '<p>' + items.length + ' praxisnahe Fragen mit <strong>3 authentisch verschiedenen Antworten</strong> (B1 / B2 / B2+), Alternativen, Wortschatz, Übersetzung, Audio & Shadowing.</p>' +
        '</div>' +
        '<div class="row">' +
          '<span class="badge badge-emerald">' + practicedCount + ' / ' + items.length + ' geübt</span>' +
          '<button class="btn btn-primary sm" id="iv-random-btn">' + ui.icon('shuffle') + ' Zufallsfrage</button>' +
        '</div>' +
      '</div>' +

      '<div class="card filter-bar">' +
        '<div class="filter-top">' +
          '<input class="input input-search" id="iv-search" type="search" value="' + ui.esc(fs.search) + '" placeholder="Frage, Thema, Vokabel oder Englisch suchen…" />' +
          '<select class="select" id="iv-diff" aria-label="Schwierigkeit">' +
            '<option value="all"' + (fs.diff === 'all' ? ' selected' : '') + '>Alle Stufen</option>' +
            '<option value="Standard"' + (fs.diff === 'Standard' ? ' selected' : '') + '>Standard</option>' +
            '<option value="Anspruchsvoll"' + (fs.diff === 'Anspruchsvoll' ? ' selected' : '') + '>Anspruchsvoll</option>' +
            '<option value="Reflexion"' + (fs.diff === 'Reflexion' ? ' selected' : '') + '>Reflexion</option>' +
          '</select>' +
          '<button class="chip ' + (fs.onlyFav ? 'active' : '') + '" id="iv-fav-toggle">' + ui.icon('bookmark') + ' Nur Favoriten</button>' +
          '<button class="chip ' + (fs.onlyOpen ? 'active' : '') + '" id="iv-open-toggle">' + ui.icon('clock') + ' Nur offen</button>' +
        '</div>' +
        '<div class="chips-scroll">' +
          '<button class="chip ' + (fs.catId === 'all' ? 'active' : '') + '" data-cat="all">Alle <span class="chip-count">' + items.length + '</span></button>' +
          catOrder.map(function (c) {
            return '<button class="chip ' + (fs.catId === c.id ? 'active' : '') + '" data-cat="' + ui.esc(c.id) + '">' + ui.esc(c.name) + ' <span class="chip-count">' + c.count + '</span></button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="row-between small muted" style="margin-bottom:10px;padding:0 4px;">' +
        '<span>' + filtered.length + ' Treffer' + (totalPages > 1 ? ' · Seite ' + fs.page + ' von ' + totalPages : '') + '</span>' +
        '<span>Standard-Niveau: <strong>' + defaultLevel.replace('b2p', 'B2+').toUpperCase() + '</strong> (oben wechselbar)</span>' +
      '</div>' +

      '<div class="stack" id="iv-list">' +
        (slice.length ? slice.map(function (it) {
          var isOpen = fs.openId === it.id;
          var isFav = Store().isBookmarked(it.id);
          var isDone = !!st.practiced[it.id];
          var lvl = fs.cardLevel[it.id] || defaultLevel;
          var ansText = it[lvl] || it.b2;
          var ansEn = it[lvl + 'En'] || it.b2En;
          var diffColor = it.diff === 'Reflexion' ? 'violet' : (it.diff === 'Anspruchsvoll' ? 'amber' : 'cyan');
          return '<article class="card q-card ' + (isDone ? 'practiced' : '') + '" data-q-card="' + ui.esc(it.id) + '">' +
            '<div class="q-head" data-toggle-q="' + ui.esc(it.id) + '">' +
              '<div style="flex:1;min-width:0;">' +
                '<div class="q-meta">' +
                  '<span class="q-num">' + ui.esc(it.id.toUpperCase()) + '</span>' +
                  '<span class="badge">' + ui.esc(it.cat) + '</span>' +
                  '<span class="badge badge-' + diffColor + '">' + ui.esc(it.diff) + '</span>' +
                  (isDone ? '<span class="badge badge-emerald">' + ui.icon('check') + ' Geübt</span>' : '') +
                '</div>' +
                '<div class="q-title">' + ui.esc(it.q) + '</div>' +
                (showTrans ? '<div class="q-en">' + ui.esc(it.qEn) + '</div>' : '') +
              '</div>' +
              '<div class="q-actions">' +
                '<button class="icon-btn sm" type="button" data-speak-q="' + ui.esc(it.id) + '" title="Frage vorlesen">' + ui.icon('volume') + '</button>' +
                '<button class="icon-btn sm" type="button" data-fav-q="' + ui.esc(it.id) + '" title="Merken" style="' + (isFav ? 'color:var(--amber);border-color:rgba(251,191,36,0.45);' : '') + '">' + ui.icon(isFav ? 'bookmarkFill' : 'bookmark') + '</button>' +
                '<button class="icon-btn sm" type="button" data-done-q="' + ui.esc(it.id) + '" title="Als geübt markieren" style="' + (isDone ? 'color:var(--emerald);border-color:rgba(52,211,153,0.45);' : '') + '">' + ui.icon('check') + '</button>' +
                '<button class="icon-btn sm" type="button" aria-label="Antworten anzeigen">' + ui.icon('chevronDown') + '</button>' +
              '</div>' +
            '</div>' +
            (isOpen ? (
              '<div class="q-body">' +
                '<div class="row-between">' +
                  '<div class="tabs" role="tablist">' +
                    '<button class="tab-btn ' + (lvl === 'b1' ? 'active' : '') + '" data-lvl="b1" data-qid="' + ui.esc(it.id) + '">B1 · Einfach</button>' +
                    '<button class="tab-btn ' + (lvl === 'b2' ? 'active' : '') + '" data-lvl="b2" data-qid="' + ui.esc(it.id) + '">B2 · Natürlich</button>' +
                    '<button class="tab-btn ' + (lvl === 'b2p' ? 'active' : '') + '" data-lvl="b2p" data-qid="' + ui.esc(it.id) + '">B2+ · Professionell</button>' +
                  '</div>' +
                  '<div class="row">' +
                    '<button class="btn sm btn-primary" data-play-ans="' + ui.esc(it.id) + '">' + ui.icon('play') + ' Anhören</button>' +
                    '<button class="btn sm" data-play-slow="' + ui.esc(it.id) + '">0.75x</button>' +
                    '<button class="btn sm" data-shadow-ans="' + ui.esc(it.id) + '">' + ui.icon('repeat') + ' Shadowing</button>' +
                  '</div>' +
                '</div>' +

                '<div class="answer-box">' +
                  '<div class="answer-de">' + ui.esc(ansText) + '</div>' +
                  (showTrans ? '<div class="answer-en">' + ui.esc(ansEn) + '</div>' : '') +
                '</div>' +

                (it.tip ? '<div class="tip-box"><span><strong>Coaching-Tipp:</strong> ' + ui.esc(it.tip) + '</span></div>' : '') +

                '<div>' +
                  '<div class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:7px;">Alternative Antwortvarianten</div>' +
                  '<div class="stack-sm">' +
                    (it.alt || []).map(function (a, i) {
                      return '<div class="alt-item"><span>' + ui.esc(a) + '</span><button class="icon-btn sm" type="button" data-play-alt="' + ui.esc(it.id) + ':' + i + '" title="Anhören">' + ui.icon('volume') + '</button></div>';
                    }).join('') +
                  '</div>' +
                '</div>' +

                '<div>' +
                  '<div class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:7px;">Wichtige Vokabeln & Ausdrücke</div>' +
                  '<div class="vocab-pills">' +
                    (it.vocab || []).map(function (v) {
                      return '<span class="vocab-pill"><strong>' + ui.esc(v.term) + '</strong> · ' + ui.esc(v.en) + '</span>';
                    }).join('') +
                  '</div>' +
                '</div>' +

                '<div>' +
                  '<label class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:0.06em;display:block;margin-bottom:6px;" for="note-' + ui.esc(it.id) + '">Deine eigene Antwort / Notiz (wird automatisch gespeichert)</label>' +
                  '<textarea class="textarea" style="min-height:78px;" id="note-' + ui.esc(it.id) + '" data-note-id="' + ui.esc(it.id) + '" placeholder="Schreibe hier deine persönliche Version für das Gespräch…">' + ui.esc(st.notes[it.id] || '') + '</textarea>' +
                '</div>' +
              '</div>'
            ) : '') +
          '</article>';
        }).join('') : '<div class="card empty-hint">Keine Fragen passen zu diesem Filter. Versuche einen anderen Suchbegriff.</div>') +
      '</div>' +

      (totalPages > 1 ? (
        '<div class="pagination">' +
          '<button class="btn sm" id="iv-prev" ' + (fs.page <= 1 ? 'disabled' : '') + '>← Zurück</button>' +
          '<span class="small muted mono">Seite ' + fs.page + ' / ' + totalPages + '</span>' +
          '<button class="btn sm" id="iv-next" ' + (fs.page >= totalPages ? 'disabled' : '') + '>Weiter →</button>' +
        '</div>'
      ) : '');

    // Events
    var searchEl = root.querySelector('#iv-search');
    if (searchEl) {
      var timer;
      searchEl.addEventListener('input', function (e) {
        clearTimeout(timer);
        timer = setTimeout(function () { fs.search = e.target.value; fs.page = 1; renderInterviewBank(root, mode); }, 180);
      });
    }
    var diffEl = root.querySelector('#iv-diff');
    if (diffEl) diffEl.addEventListener('change', function (e) { fs.diff = e.target.value; fs.page = 1; renderInterviewBank(root, mode); });

    root.querySelector('#iv-fav-toggle').addEventListener('click', function () { fs.onlyFav = !fs.onlyFav; fs.page = 1; renderInterviewBank(root, mode); });
    root.querySelector('#iv-open-toggle').addEventListener('click', function () { fs.onlyOpen = !fs.onlyOpen; fs.page = 1; renderInterviewBank(root, mode); });
    root.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () { fs.catId = btn.getAttribute('data-cat'); fs.page = 1; renderInterviewBank(root, mode); });
    });

    var prevBtn = root.querySelector('#iv-prev'), nextBtn = root.querySelector('#iv-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { fs.page--; renderInterviewBank(root, mode); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    if (nextBtn) nextBtn.addEventListener('click', function () { fs.page++; renderInterviewBank(root, mode); window.scrollTo({ top: 0, behavior: 'smooth' }); });

    root.querySelector('#iv-random-btn').addEventListener('click', function () {
      var pool = filtered.length ? filtered : items;
      if (!pool.length) return;
      var pick = pool[Math.floor(Math.random() * pool.length)];
      fs.catId = 'all'; fs.diff = 'all'; fs.search = ''; fs.onlyFav = false; fs.onlyOpen = false;
      var idx = items.indexOf(pick);
      fs.page = Math.floor(idx / perPage) + 1;
      fs.openId = pick.id;
      renderInterviewBank(root, mode);
    });

    // Item lookup helper
    function findQ(id) { return items.find(function (x) { return x.id === id; }); }

    root.querySelectorAll('[data-toggle-q]').forEach(function (head) {
      head.addEventListener('click', function (e) {
        if (e.target.closest('button[data-speak-q],button[data-fav-q],button[data-done-q]')) return;
        var id = head.getAttribute('data-toggle-q');
        fs.openId = (fs.openId === id) ? null : id;
        renderInterviewBank(root, mode);
      });
    });
    root.querySelectorAll('[data-speak-q]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var q = findQ(btn.getAttribute('data-speak-q'));
        if (q) Audio().speak(q.q, { label: 'Frage ' + q.id.toUpperCase() });
      });
    });
    root.querySelectorAll('[data-fav-q]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var q = findQ(btn.getAttribute('data-fav-q'));
        if (q) { Store().toggleBookmark(q.id, q.id.toUpperCase()); renderInterviewBank(root, mode); }
      });
    });
    root.querySelectorAll('[data-done-q]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-done-q');
        Store().toggleMap('practiced', id, 10, 'Interviewfrage geübt', 'speaking');
        renderInterviewBank(root, mode);
      });
    });
    root.querySelectorAll('[data-lvl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        fs.cardLevel[btn.getAttribute('data-qid')] = btn.getAttribute('data-lvl');
        renderInterviewBank(root, mode);
      });
    });
    root.querySelectorAll('[data-play-ans]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = findQ(btn.getAttribute('data-play-ans'));
        if (!q) return;
        var lvl = fs.cardLevel[q.id] || defaultLevel;
        Audio().speak(q[lvl] || q.b2, { label: q.id.toUpperCase() + ' · ' + lvl.toUpperCase() });
      });
    });
    root.querySelectorAll('[data-play-slow]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = findQ(btn.getAttribute('data-play-slow'));
        if (!q) return;
        var lvl = fs.cardLevel[q.id] || defaultLevel;
        Audio().speak(q[lvl] || q.b2, { rate: 0.75, label: 'Langsam (0.75x)' });
      });
    });
    root.querySelectorAll('[data-shadow-ans]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = findQ(btn.getAttribute('data-shadow-ans'));
        if (!q) return;
        var lvl = fs.cardLevel[q.id] || defaultLevel;
        jumpShadowing(q[lvl] || q.b2, q.id.toUpperCase() + ' · ' + q.cat);
      });
    });
    root.querySelectorAll('[data-play-alt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-play-alt').split(':');
        var q = findQ(parts[0]);
        if (q && q.alt && q.alt[+parts[1]]) Audio().speak(q.alt[+parts[1]], { label: 'Alternative' });
      });
    });
    root.querySelectorAll('[data-note-id]').forEach(function (ta) {
      var nt;
      ta.addEventListener('input', function () {
        clearTimeout(nt);
        nt = setTimeout(function () { Store().setNote(ta.getAttribute('data-note-id'), ta.value); }, 350);
      });
    });
  }

  /* ===================================================================
     4. PFLEGEWISSEN (15 topics + quizzes)
     =================================================================== */
  function renderPflegewissen(root) {
    var ui = UI(), list = Data().pflegewissen || [], st = Store().getState();
    if (!list.length) { root.innerHTML = '<div class="card empty-hint">Pflegewissen wird geladen…</div>'; return; }
    var active = list.find(function (p) { return p.id === pwState.activeId; });

    if (active) {
      var isDone = !!st.completedPw[active.id];
      root.innerHTML =
        '<div class="row-between" style="margin-bottom:16px;">' +
          '<button class="btn sm" id="pw-back">← Alle ' + list.length + ' Themen</button>' +
          '<div class="row">' +
            '<button class="btn sm" id="pw-listen">' + ui.icon('volume') + ' Zusammenfassung hören</button>' +
            '<button class="btn sm ' + (isDone ? 'btn-emerald' : 'btn-primary') + '" id="pw-complete">' + ui.icon('check') + (isDone ? ' Abgeschlossen' : ' Als gelesen markieren (+25 XP)') + '</button>' +
          '</div>' +
        '</div>' +
        '<article class="card stack">' +
          '<div class="row">' +
            '<div class="stat-icon" style="width:46px;height:46px;">' + ui.icon(active.icon || 'heart') + '</div>' +
            '<div>' +
              '<div class="row" style="gap:6px;margin-bottom:4px;"><span class="badge badge-cyan">' + ui.esc(active.level) + '</span><span class="badge">' + active.readMin + ' Min Lesezeit</span></div>' +
              '<h2 style="font-size:1.55rem;">' + ui.esc(active.title) + '</h2>' +
              '<p class="small muted">' + ui.esc(active.subtitle) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="answer-box">' +
            '<div class="answer-de">' + ui.esc(active.summaryDe) + '</div>' +
            '<div class="answer-en">' + ui.esc(active.summaryEn) + '</div>' +
          '</div>' +
          ((active.keyStats && active.keyStats.length) ? (
            '<div class="grid-4" style="gap:10px;">' +
              active.keyStats.map(function (ks) {
                return '<div class="card-soft" style="text-align:center;"><div style="font-family:var(--font-mono);font-size:1.05rem;font-weight:700;color:var(--cyan);">' + ui.esc(ks.value) + '</div><div class="xs muted" style="margin-top:2px;">' + ui.esc(ks.label) + '</div></div>';
              }).join('') +
            '</div>'
          ) : '') +
          (active.sections || []).map(function (sec) {
            return '<div class="card-soft stack-sm">' +
              '<h3 style="font-size:1.06rem;">' + ui.esc(sec.heading) + '</h3>' +
              '<ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;color:var(--text-secondary);font-size:0.92rem;">' +
                sec.points.map(function (pt) { return '<li>' + ui.esc(pt) + '</li>'; }).join('') +
              '</ul>' +
              (sec.callout ? '<div class="tip-box" style="margin-top:6px;"><span><strong>Praxis-Hinweis:</strong> ' + ui.esc(sec.callout) + '</span></div>' : '') +
            '</div>';
          }).join('') +
          '<div>' +
            '<h3 style="font-size:1.06rem;margin-bottom:10px;">Wichtige Sätze für den Pflegealltag</h3>' +
            '<div class="stack-sm">' +
              (active.phrases || []).map(function (ph, i) {
                return '<div class="alt-item"><div><div style="font-weight:600;color:var(--text-primary);">' + ui.esc(ph.de) + '</div><div class="xs muted">' + ui.esc(ph.en) + '</div></div><button class="icon-btn sm" data-pw-ph="' + i + '">' + ui.icon('volume') + '</button></div>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="card-soft stack">' +
            '<h3 style="font-size:1.06rem;">Schnellcheck (Quiz)</h3>' +
            (active.quiz || []).map(function (qz, qi) {
              var picked = pwState.quizAnswers[active.id + ':' + qi];
              return '<div class="stack-sm">' +
                '<div style="font-weight:600;font-size:0.94rem;">' + (qi + 1) + '. ' + ui.esc(qz.q) + '</div>' +
                qz.options.map(function (opt, oi) {
                  var cls = '';
                  if (picked !== undefined) {
                    if (oi === qz.answer) cls = 'correct';
                    else if (oi === picked) cls = 'wrong';
                  }
                  return '<button class="quiz-opt ' + cls + '" data-pw-qi="' + qi + '" data-pw-oi="' + oi + '" ' + (picked !== undefined ? 'disabled' : '') + '>' +
                    '<span class="quiz-key">' + String.fromCharCode(65 + oi) + '</span><span>' + ui.esc(opt) + '</span></button>';
                }).join('') +
                (picked !== undefined ? '<div class="xs secondary" style="padding:4px 8px;">' + (picked === qz.answer ? 'Richtig! ' : 'Nicht ganz: ') + ui.esc(qz.explain) + '</div>' : '') +
              '</div>';
            }).join('') +
          '</div>' +
        '</article>';

      root.querySelector('#pw-back').addEventListener('click', function () { pwState.activeId = null; renderPflegewissen(root); });
      root.querySelector('#pw-listen').addEventListener('click', function () { Audio().speak(active.title + '. ' + active.summaryDe, { label: active.title }); });
      root.querySelector('#pw-complete').addEventListener('click', function () { Store().toggleMap('completedPw', active.id, 25, 'Pflegewissen gelernt!'); renderPflegewissen(root); });
      root.querySelectorAll('[data-pw-ph]').forEach(function (b) {
        b.addEventListener('click', function () {
          var ph = active.phrases[+b.getAttribute('data-pw-ph')];
          if (ph) Audio().speak(ph.de, { label: 'Pflegesatz' });
        });
      });
      root.querySelectorAll('[data-pw-qi]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qi = +b.getAttribute('data-pw-qi'), oi = +b.getAttribute('data-pw-oi');
          pwState.quizAnswers[active.id + ':' + qi] = oi;
          if (oi === active.quiz[qi].answer) Store().addXp(10, 'Richtige Quiz-Antwort!');
          renderPflegewissen(root);
        });
      });
      return;
    }

    var doneCount = list.filter(function (p) { return !!st.completedPw[p.id]; }).length;
    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Pflegewissen – Grundlagen vor dem Start</h2><p>Die 15 wichtigsten Pflegethemen verständlich auf B1–B2 erklärt – inkl. Vitalzeichen, Hygiene, Patientensicherheit, Demenz & Erste Hilfe.</p></div>' +
        '<span class="badge badge-emerald">' + doneCount + ' / ' + list.length + ' abgeschlossen</span>' +
      '</div>' +
      '<div class="grid-auto">' +
        list.map(function (pw, idx) {
          var done = !!st.completedPw[pw.id];
          return '<button class="card interactive" data-open-pw="' + ui.esc(pw.id) + '" style="text-align:left;display:flex;flex-direction:column;gap:10px;">' +
            '<div class="row-between" style="width:100%;">' +
              '<div class="stat-icon ' + (done ? 'emerald' : (idx % 3 === 1 ? 'violet' : (idx % 3 === 2 ? 'rose' : ''))) + '" style="width:42px;height:42px;border-radius:12px;">' + ui.icon(pw.icon || 'heart') + '</div>' +
              (done ? '<span class="badge badge-emerald">' + ui.icon('check') + ' Gelesen</span>' : '<span class="badge">' + pw.readMin + ' Min</span>') +
            '</div>' +
            '<div><div class="xs mono muted">' + ui.esc(pw.id.toUpperCase()) + ' · ' + ui.esc(pw.level) + '</div><h3 style="font-size:1.06rem;margin-top:2px;">' + ui.esc(pw.title) + '</h3><p class="small muted" style="margin-top:4px;">' + ui.esc(pw.subtitle) + '</p></div>' +
          '</button>';
        }).join('') +
      '</div>';

    root.querySelectorAll('[data-open-pw]').forEach(function (card) {
      card.addEventListener('click', function () {
        pwState.activeId = card.getAttribute('data-open-pw');
        renderPflegewissen(root);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  window.PflegeViewsCore = {
    renderDashboard: renderDashboard,
    renderEmployer: function (root) { renderInterviewBank(root, 'employer'); },
    renderSchool: function (root) { renderInterviewBank(root, 'school'); },
    renderPflegewissen: renderPflegewissen,
    openInterviewItem: function (mode, id) {
      var list = mode === 'employer' ? (Data().employerQuestions || []) : (Data().schoolQuestions || []);
      var idx = list.findIndex(function (x) { return x.id === id; });
      if (idx !== -1) {
        interviewState[mode].catId = 'all';
        interviewState[mode].diff = 'all';
        interviewState[mode].search = '';
        interviewState[mode].onlyFav = false;
        interviewState[mode].onlyOpen = false;
        interviewState[mode].page = Math.floor(idx / 16) + 1;
        interviewState[mode].openId = id;
      }
      window.location.hash = '#/' + mode;
    },
    openPwItem: function (id) {
      pwState.activeId = id;
      window.location.hash = '#/pflegewissen';
    },
    jumpShadowing: jumpShadowing
  };
})();
