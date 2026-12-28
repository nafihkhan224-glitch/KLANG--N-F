/* =====================================================================
   KLANG 2.0 – XP & Challenges Hub, Student Profile & Admin Dashboard (N&F)
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Data = function () { return window.PflegeData || {}; };

  var hubTab = 'daily'; // 'daily' | 'weekly' | 'ranks' | 'history' | 'legacy'
  var adminTab = 'articles'; // 'articles' | 'vocab' | 'xp' | 'challenges' | 'system'
  var editingArticleId = null;

  /* ===================================================================
     KLANG XP, RANKS & DAILY/WEEKLY/MONTHLY CHALLENGES
     =================================================================== */
  function renderXpHub(root) {
    var ui = UI(), st = Store().getState(), rank = Store().getRank(), rules = Store().getXpRules();
    var today = Store().todayStr();
    var todayDone = (st.dailyTasksV2 && st.dailyTasksV2[today]) || {};
    var customTasks = st.adminChallenges || [];

    var groups = [
      { key: 'READING', color: 'cyan', icon: 'newspaper', tasks: [
        { id: 'r1', title: 'Zwei KLANG Daily Artikel lesen', xp: rules.articleRead * 2, route: 'daily' },
        { id: 'r2', title: 'Verständnisfragen beantworten', xp: 15, route: 'daily' },
        { id: 'r3', title: '5 neue Wörter aus Artikeln speichern', xp: rules.vocabFive, route: 'notebook' }
      ]},
      { key: 'LISTENING', color: 'violet', icon: 'headphones', tasks: [
        { id: 'l1', title: 'Einen deutschen Artikel komplett anhören', xp: rules.listeningChallenge, route: 'daily' },
        { id: 'l2', title: 'Eine Hörverständnis-Übung lösen', xp: 15, route: 'listening' },
        { id: 'l3', title: 'Ausgewählte Sätze laut nachsprechen', xp: 15, route: 'shadowing' }
      ]},
      { key: 'SPEAKING', color: 'amber', icon: 'mic', tasks: [
        { id: 's1', title: 'Ein Sprechthema 60 Sekunden üben', xp: rules.speakingChallenge, route: 'speaking' },
        { id: 's2', title: 'Kurze deutsche Antwort aufnehmen', xp: 20, route: 'speaking' },
        { id: 's3', title: 'Shadowing-Session abschließen', xp: 20, route: 'shadowing' }
      ]},
      { key: 'WRITING', color: 'emerald', icon: 'pen', tasks: [
        { id: 'w1', title: 'Einen kurzen deutschen Absatz schreiben', xp: rules.writingExercise, route: 'writing' },
        { id: 'w2', title: 'Eine Satzbau- oder Grammatikübung lösen', xp: 15, route: 'grammar' },
        { id: 'w3', title: '3 B2-Ausdrücke im Interview anwenden', xp: 15, route: 'sentences' }
      ]}
    ];

    if (customTasks.length) {
      groups.push({ key: 'CUSTOM (ADMIN)', color: 'rose', icon: 'sparkles', tasks: customTasks.map(function (c, i) { return { id: 'adm-' + i, title: c.title, xp: +c.xp || 20, route: c.route || 'daily' }; }) });
    }

    var allIds = []; groups.forEach(function (g) { g.tasks.forEach(function (t) { allIds.push(t.id); }); });
    var doneCount = allIds.filter(function (id) { return !!todayDone[id]; }).length;
    var allDoneBonusClaimed = !!st.claimedXp['alldaily:' + today];
    var body = '';

    if (hubTab === 'daily') {
      body =
        '<div class="card stack-sm" style="margin-bottom:16px;">' +
          '<div class="row-between"><div><h3>Heutige Aufgaben (' + doneCount + ' / ' + allIds.length + ')</h3><p class="xs muted">Jede Aufgabe vergibt XP einmalig pro Tag (Anti-Farming-Schutz).</p></div><button class="btn sm ' + (allDoneBonusClaimed ? 'btn-emerald' : 'btn-primary') + '" id="xh-bonus" ' + (doneCount < allIds.length || allDoneBonusClaimed ? 'disabled' : '') + '>' + ui.icon('trophy') + (allDoneBonusClaimed ? ' Tagesbonus erhalten' : ' Tagesbonus (+' + rules.allDailyBonus + ' XP)') + '</button></div>' +
          '<div class="progress-track"><div class="progress-fill emerald" style="width:' + Math.round((doneCount / Math.max(1, allIds.length)) * 100) + '%"></div></div>' +
        '</div>' +
        '<div class="grid-2">' +
          groups.map(function (g) {
            return '<div class="card stack-sm">' +
              '<div class="row-between"><span class="badge badge-' + g.color + '">' + ui.icon(g.icon) + ' ' + ui.esc(g.key) + '</span></div>' +
              g.tasks.map(function (t) {
                var ok = !!todayDone[t.id];
                return '<div class="check-row ' + (ok ? 'done' : '') + '" data-xh-t="' + t.id + '" data-xh-xp="' + t.xp + '" data-xh-title="' + ui.esc(t.title) + '">' +
                  '<div class="check-box">' + ui.icon('check') + '</div>' +
                  '<div style="flex:1;"><div class="check-title small" style="font-weight:600;">' + ui.esc(t.title) + '</div><div class="xs muted">+' + t.xp + ' XP</div></div>' +
                  '<a href="#/' + t.route + '" class="btn sm btn-ghost" data-stop="1">' + ui.icon('chevronRight') + '</a>' +
                '</div>';
              }).join('') +
            '</div>';
          }).join('') +
        '</div>';
    } else if (hubTab === 'weekly') {
      var wk = Store().weekKey(), mk = Store().monthKey();
      var weekTasks = [
        { id: 'wk1', title: 'Wochen-Sprint: 10 Artikel oder Lektionen abschließen', desc: 'Kombiniere KLANG Daily, Reading & Pflegewissen.', xp: rules.weeklyChallenge },
        { id: 'wk2', title: 'Wortschatz-Meister: 25 Wörter lernen / wiederholen', desc: 'Nutze Lexikon & SM-2 Vokabelheft.', xp: rules.weeklyChallenge },
        { id: 'wk3', title: 'Interview-Fokus: 3 Mock-Interviews oder Rollenspiele', desc: 'In Speaking Practice abschließen.', xp: rules.weeklyChallenge }
      ];
      var monthTasks = [
        { id: 'mo1', title: 'Monatsziel: 30-Tage-Fahrplan komplett durcharbeiten', desc: 'Konstanz schlägt Perfektion!', xp: rules.monthlyChallenge || 150 },
        { id: 'mo2', title: 'Monatsziel: 100 Wörter im persönlichen Vokabelheft sichern', desc: 'Mit Beispielsätzen & SM-2.', xp: rules.monthlyChallenge || 150 }
      ];
      body =
        '<div class="grid-2">' +
          '<div class="card stack"><h3>Wochen-Challenges (' + wk + ')</h3>' +
            weekTasks.map(function (w) {
              var k = wk + ':' + w.id, ok = !!st.weeklyDoneV2[k];
              return '<div class="check-row ' + (ok ? 'done' : '') + '" data-wk="' + k + '" data-wk-xp="' + w.xp + '" data-wk-t="' + ui.esc(w.title) + '"><div class="check-box">' + ui.icon('check') + '</div><div style="flex:1;"><div class="check-title" style="font-weight:600;font-size:0.9rem;">' + ui.esc(w.title) + '</div><div class="xs muted">' + ui.esc(w.desc) + ' · +' + w.xp + ' XP</div></div></div>';
            }).join('') +
          '</div>' +
          '<div class="card stack"><h3>Monats-Challenges (' + mk + ')</h3>' +
            monthTasks.map(function (m) {
              var k = mk + ':' + m.id, ok = !!st.monthlyDoneV2[k];
              return '<div class="check-row ' + (ok ? 'done' : '') + '" data-mo="' + k + '" data-mo-xp="' + m.xp + '" data-mo-t="' + ui.esc(m.title) + '"><div class="check-box">' + ui.icon('check') + '</div><div style="flex:1;"><div class="check-title" style="font-weight:600;font-size:0.9rem;">' + ui.esc(m.title) + '</div><div class="xs muted">' + ui.esc(m.desc) + ' · +' + m.xp + ' XP</div></div></div>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (hubTab === 'ranks') {
      var tiers = Store().getRankThresholds();
      // Clearly labeled local demo comparison board (NO fake users disguised as real accounts!)
      var board = [
        { name: st.profile.displayName + ' (Du)', xp: st.xp, me: true },
        { name: 'Orientierung · Silber-Ziel', xp: tiers[1] ? tiers[1].minXp : 250 },
        { name: 'Orientierung · Gold-Ziel', xp: tiers[2] ? tiers[2].minXp : 650 },
        { name: 'Orientierung · Platinum-Ziel', xp: tiers[3] ? tiers[3].minXp : 1250 },
        { name: 'Orientierung · Diamond-Ziel', xp: tiers[4] ? tiers[4].minXp : 2100 },
        { name: 'Orientierung · Master-Ziel', xp: tiers[5] ? tiers[5].minXp : 3200 },
        { name: 'Orientierung · Conqueror-Ziel', xp: tiers[6] ? tiers[6].minXp : 4800 }
      ].sort(function (a, b) { return b.xp - a.xp; });

      body =
        '<div class="card stack" style="margin-bottom:16px;">' +
          '<h3>Alle 7 KLANG-Ränge</h3>' +
          '<div class="rank-track">' +
            tiers.map(function (t) {
              var reached = st.xp >= t.minXp;
              var current = rank.id === t.id;
              return '<div class="rank-node ' + (current ? 'current' : (reached ? 'reached' : '')) + '">' +
                '<div class="rank-badge rank-' + ui.esc(t.id) + '" style="margin:0 auto 8px;">' + ui.icon(t.icon) + ' ' + ui.esc(t.name) + '</div>' +
                '<div class="xs mono muted">ab ' + t.minXp + ' XP</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="card stack">' +
          '<div class="row-between"><h3>Rang-Vergleich</h3><span class="badge badge-amber">Lokale Ziel-Übersicht</span></div>' +
          '<p class="xs muted">Aus Ehrlichkeit zeigen wir keine erfundenen Mitspieler. Sobald Konten &amp; Backend verbunden sind, erscheint hier die echte globale Rangliste.</p>' +
          '<div class="stack-sm">' +
            board.map(function (row, idx) {
              var rk = Store().getRank(row.xp);
              return '<div class="lb-row ' + (row.me ? 'me' : '') + '"><div class="lb-pos">#' + (idx + 1) + '</div><div style="flex:1;font-weight:' + (row.me ? '700' : '500') + ';">' + ui.esc(row.name) + '</div><span class="rank-badge rank-' + ui.esc(rk.id) + '" style="padding:3px 9px;font-size:0.72rem;">' + ui.esc(rk.title) + '</span><span class="mono small" style="min-width:74px;text-align:right;font-weight:700;">' + row.xp + ' XP</span></div>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (hubTab === 'history') {
      var hist = st.xpHistory || [];
      body = '<div class="card stack"><h3>Lernhistorie &amp; XP-Protokoll</h3>' +
        (hist.length ? hist.slice(0, 30).map(function (h) {
          return '<div class="card-soft row-between"><div><div style="font-weight:600;font-size:0.88rem;">' + ui.esc(h.reason) + '</div><div class="xs muted">' + ui.esc(h.date + ' · ' + h.category) + '</div></div><span class="badge badge-amber">+' + h.amount + ' XP</span></div>';
        }).join('') : '<div class="empty-hint">Noch keine XP-Einträge. Starte einen Artikel oder eine Übung!</div>') +
      '</div>';
    } else {
      window.PflegeViewsJourney.renderChallenges(root);
      return;
    }

    root.innerHTML =
      '<div class="hero" style="margin-bottom:18px;padding:22px 26px;">' +
        '<div class="hero-content">' +
          '<div class="row" style="gap:10px;margin-bottom:10px;">' + ui.rankBadgeHTML(rank) + '<span class="badge badge-amber">' + ui.icon('flame') + ' ' + st.streak + ' Tage Serie (Bestwert: ' + (st.bestStreak || st.streak) + ')</span></div>' +
          '<h2>' + st.xp + ' XP <span class="gradient-text">· ' + ui.esc(rank.title) + '</span></h2>' +
          '<p style="margin-bottom:10px;">' + (rank.xpToNext > 0 ? ('Noch <strong>' + rank.xpToNext + ' XP</strong> bis <strong>' + ui.esc(rank.nextName) + '</strong> (' + rank.nextXp + ' XP).') : 'Du hast den höchsten Rang Conqueror erreicht!') + '</p>' +
          '<div class="progress-track" style="max-width:520px;height:10px;"><div class="progress-fill" style="width:' + rank.progressPct + '%"></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="row-between" style="margin-bottom:16px;">' +
        '<div class="tabs">' +
          '<button class="tab-btn ' + (hubTab === 'daily' ? 'active' : '') + '" data-xht="daily">Tägliche Aufgaben</button>' +
          '<button class="tab-btn ' + (hubTab === 'weekly' ? 'active' : '') + '" data-xht="weekly">Woche &amp; Monat</button>' +
          '<button class="tab-btn ' + (hubTab === 'ranks' ? 'active' : '') + '" data-xht="ranks">Ränge &amp; Board</button>' +
          '<button class="tab-btn ' + (hubTab === 'history' ? 'active' : '') + '" data-xht="history">Verlauf</button>' +
          '<button class="tab-btn" id="xht-legacy">30-Tage &amp; Tests →</button>' +
        '</div>' +
      '</div>' + body;

    root.querySelectorAll('[data-xht]').forEach(function (b) { b.addEventListener('click', function () { hubTab = b.getAttribute('data-xht'); renderXpHub(root); }); });
    var lg = root.querySelector('#xht-legacy'); if (lg) lg.addEventListener('click', function () { window.location.hash = '#/challenges'; });
    root.querySelectorAll('[data-stop]').forEach(function (a) { a.addEventListener('click', function (e) { e.stopPropagation(); }); });
    root.querySelectorAll('[data-xh-t]').forEach(function (el) {
      el.addEventListener('click', function () {
        var tid = el.getAttribute('data-xh-t'), xp = +el.getAttribute('data-xh-xp'), ttl = el.getAttribute('data-xh-title');
        st.dailyTasksV2[today] = st.dailyTasksV2[today] || {};
        if (!st.dailyTasksV2[today][tid]) {
          st.dailyTasksV2[today][tid] = true;
          Store().claimXp('dailyv2:' + today + ':' + tid, xp, ttl, null, 'daily');
        } else { delete st.dailyTasksV2[today][tid]; Store().save(); }
        renderXpHub(root);
      });
    });
    var bn = root.querySelector('#xh-bonus'); if (bn) bn.addEventListener('click', function () { Store().claimXp('alldaily:' + today, rules.allDailyBonus, 'Alle Tagesaufgaben geschafft!', null, 'bonus'); ui.celebrate(); renderXpHub(root); });
    root.querySelectorAll('[data-wk]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-wk');
        if (!st.weeklyDoneV2[k]) { st.weeklyDoneV2[k] = true; Store().claimXp('wkv2:' + k, +el.getAttribute('data-wk-xp'), el.getAttribute('data-wk-t'), null, 'weekly'); ui.celebrate(); }
        renderXpHub(root);
      });
    });
    root.querySelectorAll('[data-mo]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-mo');
        if (!st.monthlyDoneV2[k]) { st.monthlyDoneV2[k] = true; Store().claimXp('mov2:' + k, +el.getAttribute('data-mo-xp'), el.getAttribute('data-mo-t'), null, 'monthly'); ui.celebrate(); }
        renderXpHub(root);
      });
    });
  }

  /* ===================================================================
     STUDENT PROFILE (#/profile)
     =================================================================== */
  function renderProfile(root) {
    var ui = UI(), st = Store().getState(), pr = st.profile, rank = Store().getRank(), m = Store().getMetrics();
    var initials = (pr.displayName || 'KL').trim().slice(0, 2).toUpperCase();
    var savedArts = Store().getAllArticles(true).filter(function (a) { return Store().isArticleSaved(a.id); });

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Mein Lernprofil</h2><p>Lokales Konto – bereit für zukünftige Server-Synchronisation (siehe docs/BACKEND_ARCHITECTURE.md).</p></div>' +
        '<span class="badge badge-cyan">' + ui.esc(pr.subscriptionTier || 'Free Preview') + '</span>' +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="card stack">' +
          '<div class="row" style="gap:16px;">' +
            '<div class="profile-avatar avatar-' + ui.esc(pr.avatarColor || 'cyan') + '">' + ui.esc(initials) + '</div>' +
            '<div><h3 style="font-size:1.35rem;">' + ui.esc(pr.displayName) + '</h3><div class="row" style="margin-top:5px;">' + ui.rankBadgeHTML(rank) + '<span class="cefr-pill cefr-' + ui.esc(pr.cefrLevel || 'B2') + '">' + ui.esc(pr.cefrLevel || 'B2') + '</span></div></div>' +
          '</div>' +
          '<div class="form-grid">' +
            '<label class="form-field"><span>Anzeigename</span><input class="input" id="pr-name" value="' + ui.esc(pr.displayName) + '" /></label>' +
            '<label class="form-field"><span>Aktuelles CEFR-Niveau</span><select class="select" id="pr-cefr">' + ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (c) { return '<option value="' + c + '"' + (pr.cefrLevel === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
            '<label class="form-field"><span>Tägliches Ziel (Min.)</span><select class="select" id="pr-goalmin">' + [10, 15, 20, 30, 45, 60].map(function (n) { return '<option value="' + n + '"' + (pr.dailyGoalMin === n ? ' selected' : '') + '>' + n + ' Min/Tag</option>'; }).join('') + '</select></label>' +
            '<label class="form-field"><span>Avatar-Farbe</span><select class="select" id="pr-color">' + [['cyan', 'Cyan Blue'], ['violet', 'Violet Pink'], ['emerald', 'Emerald Teal'], ['amber', 'Amber Rose']].map(function (p) { return '<option value="' + p[0] + '"' + (pr.avatarColor === p[0] ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select></label>' +
            '<label class="form-field full"><span>Mein persönliches Lernziel</span><input class="input" id="pr-goal" value="' + ui.esc(pr.goalText || '') + '" /></label>' +
          '</div>' +
          '<button class="btn btn-primary sm" id="pr-save">' + ui.icon('check') + ' Profil speichern</button>' +
        '</div>' +

        '<div class="stack">' +
          '<div class="card grid-2" style="gap:10px;">' +
            '<div class="card-soft"><div class="stat-value">' + st.xp + '</div><div class="xs muted">Gesamt-XP</div></div>' +
            '<div class="card-soft"><div class="stat-value">' + st.streak + 'd</div><div class="xs muted">Streak (Best: ' + (st.bestStreak || st.streak) + 'd)</div></div>' +
            '<div class="card-soft"><div class="stat-value">' + m.articlesRead + '</div><div class="xs muted">Artikel gelesen</div></div>' +
            '<div class="card-soft"><div class="stat-value">' + m.notebookCount + '</div><div class="xs muted">Wörter im Heft</div></div>' +
          '</div>' +
          '<div class="card stack-sm">' +
            '<h3>Gespeicherte Artikel (' + savedArts.length + ')</h3>' +
            (savedArts.length ? savedArts.map(function (a) { return '<button class="search-hit" data-pr-art="' + ui.esc(a.id) + '"><span><strong>' + ui.esc(a.headline) + '</strong><div class="xs muted">' + ui.esc(a.category + ' · ' + a.cefr) + '</div></span><span class="badge">Öffnen</span></button>'; }).join('') : '<div class="xs muted">Noch keine Artikel gespeichert.</div>') +
          '</div>' +
        '</div>' +
      '</div>';

    root.querySelector('#pr-save').addEventListener('click', function () {
      Store().setProfile({
        displayName: root.querySelector('#pr-name').value.trim() || 'KLANG Learner',
        cefrLevel: root.querySelector('#pr-cefr').value,
        dailyGoalMin: +root.querySelector('#pr-goalmin').value,
        avatarColor: root.querySelector('#pr-color').value,
        goalText: root.querySelector('#pr-goal').value.trim()
      });
      ui.toast('Profil gespeichert!', 'ok');
      renderProfile(root);
    });
    root.querySelectorAll('[data-pr-art]').forEach(function (b) { b.addEventListener('click', function () { window.KlangViewsNews.openArticle(b.getAttribute('data-pr-art')); }); });
  }

  /* ===================================================================
     ADMIN DASHBOARD – Nafihkhan & Fidha (#/admin)
     Honest local CMS preview mode; real auth/DB belongs server-side!
     =================================================================== */
  function renderAdmin(root) {
    var ui = UI(), st = Store().getState(), rules = Store().getXpRules(), ranks = Store().getRankThresholds();
    var allArts = Store().getAllArticles(true);
    var allLex = Store().getAllLexikon();
    var body = '';

    if (adminTab === 'articles') {
      var ed = editingArticleId ? allArts.find(function (a) { return a.id === editingArticleId; }) : null;
      body =
        '<div class="card stack" style="margin-bottom:16px;">' +
          '<h3>' + (ed ? 'Artikel bearbeiten' : 'Neuen Artikel veröffentlichen') + '</h3>' +
          '<div class="form-grid">' +
            '<label class="form-field full"><span>Schlagzeile (Deutsch)</span><input class="input" id="ad-hl" value="' + ui.esc(ed ? ed.headline : '') + '" placeholder="z. B. Neues aus dem Klinikalltag…" /></label>' +
            '<label class="form-field"><span>Kategorie</span><select class="select" id="ad-cat">' + window.KlangViewsNews.NEWS_CATS.map(function (c) { return '<option' + (ed && ed.category === c ? ' selected' : '') + '>' + ui.esc(c) + '</option>'; }).join('') + '</select></label>' +
            '<label class="form-field"><span>CEFR-Stufe</span><select class="select" id="ad-cefr">' + ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (c) { return '<option' + (ed && ed.cefr === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
            '<label class="form-field"><span>Quelle (Pflicht für Transparenz)</span><input class="input" id="ad-src" value="' + ui.esc(ed ? ed.sourceName : 'KLANG Redaktion') + '" /></label>' +
            '<label class="form-field"><span>Veröffentlichungsstatus</span><select class="select" id="ad-status"><option value="published"' + (!ed || ed.status === 'published' ? ' selected' : '') + '>Veröffentlicht</option><option value="draft"' + (ed && ed.status === 'draft' ? ' selected' : '') + '>Entwurf</option></select></label>' +
            '<label class="form-field full"><span>Englische Zusammenfassung</span><input class="input" id="ad-sum" value="' + ui.esc(ed ? ed.summaryEn : '') + '" /></label>' +
            '<label class="form-field full"><span>Artikeltext (Absätze durch Leerzeile trennen)</span><textarea class="textarea" id="ad-body">' + ui.esc(ed ? (ed.paragraphs || []).join('\n\n') : '') + '</textarea></label>' +
            '<label class="form-field"><span>Audio-URL (optional MP3/https)</span><input class="input" id="ad-audio" value="' + ui.esc(ed ? (ed.audioUrl || '') : '') + '" placeholder="https://…" /></label>' +
            '<label class="form-field" style="justify-content:center;"><span style="display:flex;align-items:center;gap:8px;"><input type="checkbox" id="ad-prem"' + (ed && ed.isPremium ? ' checked' : '') + ' /> Als Plus/Premium-Inhalt markieren</span></label>' +
          '</div>' +
          '<div class="row">' +
            '<button class="btn btn-primary sm" id="ad-art-save">' + ui.icon('check') + (ed ? ' Änderungen speichern' : ' Artikel speichern') + '</button>' +
            (ed ? '<button class="btn sm" id="ad-art-cancel">Abbrechen</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="card stack-sm"><h3>Artikelbestand (' + allArts.length + ')</h3>' +
          allArts.map(function (a) {
            return '<div class="card-soft row-between"><div><div style="font-weight:600;">' + ui.esc(a.headline) + '</div><div class="xs muted">' + ui.esc(a.cefr + ' · ' + a.category + ' · ' + a.status) + (a.isPremium ? ' · Plus' : '') + '</div></div>' +
              '<div class="row" style="gap:5px;"><button class="btn sm" data-ad-prem="' + a.id + '">' + (a.isPremium ? 'Gratis' : 'Plus') + '</button><button class="btn sm" data-ad-edit="' + a.id + '">Edit</button><button class="btn sm btn-rose" data-ad-del="' + a.id + '">Löschen</button></div></div>';
          }).join('') +
        '</div>';
    } else if (adminTab === 'vocab') {
      body =
        '<div class="card stack" style="margin-bottom:16px;">' +
          '<h3>Neues Wort zum KLANG Lexikon hinzufügen</h3>' +
          '<div class="form-grid">' +
            '<label class="form-field"><span>Grundform (ohne Artikel)</span><input class="input" id="av-word" /></label>' +
            '<label class="form-field"><span>Anzeige (z. B. die Pause)</span><input class="input" id="av-disp" /></label>' +
            '<label class="form-field"><span>Englisch</span><input class="input" id="av-en" /></label>' +
            '<label class="form-field"><span>Wortart</span><select class="select" id="av-pos"><option>Nomen</option><option>Verb</option><option>Adjektiv</option><option>Adverb</option><option>Präposition</option><option>Konjunktion</option><option>Pronomen</option></select></label>' +
            '<label class="form-field"><span>CEFR</span><select class="select" id="av-cefr"><option>A1</option><option>A2</option><option>B1</option><option selected>B2</option><option>C1</option><option>C2</option></select></label>' +
            '<label class="form-field"><span>Plural / Präteritum / Komparativ</span><input class="input" id="av-gram" /></label>' +
            '<label class="form-field full"><span>Einfaches Beispiel</span><input class="input" id="av-ex" /></label>' +
          '</div>' +
          '<button class="btn btn-primary sm" id="av-add">' + ui.icon('plus') + ' Zum Lexikon hinzufügen</button>' +
        '</div>' +
        '<div class="card stack-sm"><h3>Prüfstatus (Top 20)</h3>' +
          allLex.slice(0, 20).map(function (v) {
            return '<div class="card-soft row-between"><span class="small"><strong>' + ui.esc(v.display || v.word) + '</strong> · ' + ui.esc(v.en) + ' <span class="xs muted">(' + ui.esc(v.cefr) + ')</span></span><button class="chip ' + (v.verified ? 'active' : '') + '" data-av-ver="' + v.id + '">' + (v.verified ? 'Geprüft ✓' : 'Ungeprüft') + '</button></div>';
          }).join('') +
        '</div>';
    } else if (adminTab === 'xp') {
      body =
        '<div class="grid-2">' +
          '<div class="card stack"><h3>XP-Regeln (live anpassbar)</h3>' +
            Object.keys(rules).map(function (k) {
              return '<label class="row-between small"><span>' + ui.esc(k) + '</span><input class="input" style="width:110px;" type="number" data-xr="' + k + '" value="' + rules[k] + '" /></label>';
            }).join('') +
            '<button class="btn btn-primary sm" id="ad-xp-save">XP-Regeln speichern</button>' +
          '</div>' +
          '<div class="card stack"><h3>Rang-Schwellenwerte</h3>' +
            ranks.map(function (rk, i) {
              return '<label class="row-between small"><span class="rank-badge rank-' + ui.esc(rk.id) + '" style="padding:3px 10px;font-size:0.74rem;">' + ui.esc(rk.name) + '</span><input class="input" style="width:110px;" type="number" data-rk="' + i + '" value="' + rk.minXp + '" /></label>';
            }).join('') +
            '<button class="btn btn-primary sm" id="ad-rk-save">Ränge speichern</button>' +
          '</div>' +
        '</div>';
    } else if (adminTab === 'challenges') {
      var list = st.adminChallenges || [];
      body =
        '<div class="card stack">' +
          '<h3>Eigene tägliche Challenge erstellen</h3>' +
          '<div class="form-grid">' +
            '<label class="form-field"><span>Titel</span><input class="input" id="ac-title" placeholder="z. B. 5 Medizin-Verben laut sprechen" /></label>' +
            '<label class="form-field"><span>XP</span><input class="input" id="ac-xp" type="number" value="25" /></label>' +
            '<label class="form-field"><span>Zielmodul</span><select class="select" id="ac-route"><option value="daily">KLANG Daily</option><option value="lexikon">Lexikon</option><option value="speaking">Speaking</option><option value="writing">Writing</option><option value="shadowing">Shadowing</option></select></label>' +
          '</div>' +
          '<button class="btn btn-primary sm" id="ac-add">Challenge hinzufügen</button>' +
          '<div class="stack-sm">' +
            (list.length ? list.map(function (c, i) { return '<div class="card-soft row-between"><span>' + ui.esc(c.title) + ' <span class="badge badge-amber">+' + c.xp + ' XP</span></span><button class="btn sm btn-rose" data-ac-del="' + i + '">Entfernen</button></div>'; }).join('') : '<div class="xs muted">Noch keine eigenen Admin-Challenges.</div>') +
          '</div>' +
        '</div>';
    } else {
      var m = Store().getMetrics();
      body =
        '<div class="grid-2">' +
          '<div class="card stack"><h3>Live-News-Endpunkt (CORS-sicher, ohne API-Key!)</h3>' +
            '<p class="xs muted">Verbinde einen eigenen Server/Cloudflare Worker/Supabase Function, der JSON-Artikel zurückgibt (niemals geheime API-Keys hier eintragen!).</p>' +
            '<input class="input" id="sys-ep" value="' + ui.esc(st.adminConfig.newsEndpoint || '') + '" placeholder="https://dein-proxy.example/api/news" />' +
            '<div class="row"><button class="btn btn-primary sm" id="sys-ep-save">URL speichern</button><button class="btn sm" id="sys-ep-test">Verbindung testen</button></div>' +
          '</div>' +
          '<div class="card stack"><h3>Plattform-Statistiken (Lokal)</h3>' +
            '<div class="grid-2" style="gap:8px;">' +
              '<div class="card-soft"><div class="stat-value">' + allArts.length + '</div><div class="xs muted">Artikel gesamt</div></div>' +
              '<div class="card-soft"><div class="stat-value">' + allLex.length + '</div><div class="xs muted">Lexikon-Einträge</div></div>' +
              '<div class="card-soft"><div class="stat-value">' + m.notebookCount + '</div><div class="xs muted">Gespeicherte Wörter</div></div>' +
              '<div class="card-soft"><div class="stat-value">' + st.xp + '</div><div class="xs muted">Lokale XP</div></div>' +
            '</div>' +
            '<button class="btn sm" id="sys-export">' + ui.icon('download') + ' CMS &amp; Fortschritt exportieren (.json)</button>' +
          '</div>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Admin Dashboard · Nafihkhan &amp; Fidha</h2><p>Lokale CMS-Vorschau für Artikel, Vokabeln, Challenges, XP-Regeln, Ränge &amp; News-API-Anbindung.</p></div>' +
        '<span class="badge badge-amber">' + ui.icon('lock') + ' Lokaler Vorschaumodus</span>' +
      '</div>' +
      '<div class="tip-box" style="margin-bottom:16px;"><span><strong>Sicherheitshinweis:</strong> Diese Oberfläche arbeitet aktuell lokal im Browser (GitHub Pages). Für produktive Admin-Rechte ist eine serverseitige Authentifizierung mit Datenbank erforderlich (Blueprint: <code>docs/BACKEND_ARCHITECTURE.md</code>).</span></div>' +
      '<div class="tabs" style="margin-bottom:16px;">' +
        '<button class="tab-btn ' + (adminTab === 'articles' ? 'active' : '') + '" data-adt="articles">Artikel CMS</button>' +
        '<button class="tab-btn ' + (adminTab === 'vocab' ? 'active' : '') + '" data-adt="vocab">Lexikon</button>' +
        '<button class="tab-btn ' + (adminTab === 'xp' ? 'active' : '') + '" data-adt="xp">XP &amp; Ränge</button>' +
        '<button class="tab-btn ' + (adminTab === 'challenges' ? 'active' : '') + '" data-adt="challenges">Challenges</button>' +
        '<button class="tab-btn ' + (adminTab === 'system' ? 'active' : '') + '" data-adt="system">API &amp; Stats</button>' +
      '</div>' + body;

    root.querySelectorAll('[data-adt]').forEach(function (b) { b.addEventListener('click', function () { adminTab = b.getAttribute('data-adt'); editingArticleId = null; renderAdmin(root); }); });

    // Article CMS events
    var svA = root.querySelector('#ad-art-save');
    if (svA) svA.addEventListener('click', function () {
      var hl = root.querySelector('#ad-hl').value.trim();
      var bodyTxt = root.querySelector('#ad-body').value.trim();
      if (!hl || !bodyTxt) { UI().toast('Schlagzeile und Text sind Pflichtfelder.', 'err'); return; }
      var obj = {
        id: editingArticleId || ('adm-' + Date.now()),
        headline: hl, category: root.querySelector('#ad-cat').value, cefr: root.querySelector('#ad-cefr').value,
        sourceType: 'admin', sourceName: root.querySelector('#ad-src').value.trim() || 'KLANG Redaktion',
        sourceUrl: '', publishedAt: Store().todayStr(), editorialLabel: 'Veröffentlicht über Admin CMS',
        summaryEn: root.querySelector('#ad-sum').value.trim() || 'Admin article.',
        paragraphs: bodyTxt.split(/\n\n+/).map(function (p) { return p.trim(); }).filter(Boolean),
        vocab: [], questions: [], listeningQuestions: [],
        readMin: Math.max(2, Math.ceil(bodyTxt.split(/\s+/).length / 130)),
        audioUrl: root.querySelector('#ad-audio').value.trim(),
        isPremium: root.querySelector('#ad-prem').checked,
        status: root.querySelector('#ad-status').value
      };
      var idx = st.adminArticles.findIndex(function (x) { return x.id === obj.id; });
      if (idx !== -1) st.adminArticles[idx] = obj; else st.adminArticles.unshift(obj);
      editingArticleId = null; Store().save(); UI().toast('Artikel gespeichert!', 'ok'); renderAdmin(root);
    });
    var caA = root.querySelector('#ad-art-cancel'); if (caA) caA.addEventListener('click', function () { editingArticleId = null; renderAdmin(root); });
    root.querySelectorAll('[data-ad-edit]').forEach(function (b) { b.addEventListener('click', function () { editingArticleId = b.getAttribute('data-ad-edit'); renderAdmin(root); }); });
    root.querySelectorAll('[data-ad-prem]').forEach(function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-ad-prem'); var a = allArts.find(function (x) { return x.id === id; }); st.adminConfig.premiumOverrides[id] = !(a && a.isPremium); Store().save(); renderAdmin(root); }); });
    root.querySelectorAll('[data-ad-del]').forEach(function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-ad-del'); st.adminArticles = st.adminArticles.filter(function (x) { return x.id !== id; }); if (id.indexOf('news-') === 0) st.deletedArticleIds.push(id); Store().save(); renderAdmin(root); }); });

    // Vocab events
    var avAdd = root.querySelector('#av-add');
    if (avAdd) avAdd.addEventListener('click', function () {
      var w = root.querySelector('#av-word').value.trim(), en = root.querySelector('#av-en').value.trim();
      if (!w || !en) { UI().toast('Wort & Englisch eingeben.', 'err'); return; }
      st.adminLexikon.unshift({
        id: 'lex-adm-' + Date.now(), word: w, display: root.querySelector('#av-disp').value.trim() || w, en: en,
        pos: root.querySelector('#av-pos').value, cefr: root.querySelector('#av-cefr').value,
        plural: root.querySelector('#av-gram').value.trim(), grammarNote: 'Hinzugefügt im Admin CMS',
        exampleSimple: root.querySelector('#av-ex').value.trim(), exampleSimpleEn: '',
        verified: true, cefrNote: 'Admin-Eintrag (N&F)'
      });
      Store().save(); UI().toast('Lexikon-Wort hinzugefügt!', 'ok'); renderAdmin(root);
    });
    root.querySelectorAll('[data-av-ver]').forEach(function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-av-ver'); var cur = allLex.find(function (x) { return x.id === id; }); st.vocabVerifiedOverrides[id] = !(cur && cur.verified); Store().save(); renderAdmin(root); }); });

    // XP & Ranks
    var sxp = root.querySelector('#ad-xp-save'); if (sxp) sxp.addEventListener('click', function () {
      root.querySelectorAll('[data-xr]').forEach(function (inp) { st.adminConfig.xpRules[inp.getAttribute('data-xr')] = Math.max(0, +inp.value || 0); });
      Store().save(); UI().toast('XP-Regeln aktualisiert!', 'ok');
    });
    var srk = root.querySelector('#ad-rk-save'); if (srk) srk.addEventListener('click', function () {
      root.querySelectorAll('[data-rk]').forEach(function (inp) { st.adminConfig.rankThresholds[+inp.getAttribute('data-rk')].minXp = Math.max(0, +inp.value || 0); });
      Store().save(); UI().toast('Rang-Schwellenwerte gespeichert!', 'ok');
    });

    // Challenges
    var acad = root.querySelector('#ac-add'); if (acad) acad.addEventListener('click', function () {
      var ttl = root.querySelector('#ac-title').value.trim(); if (!ttl) return;
      st.adminChallenges.push({ title: ttl, xp: Math.max(5, +root.querySelector('#ac-xp').value || 20), route: root.querySelector('#ac-route').value });
      Store().save(); renderAdmin(root);
    });
    root.querySelectorAll('[data-ac-del]').forEach(function (b) { b.addEventListener('click', function () { st.adminChallenges.splice(+b.getAttribute('data-ac-del'), 1); Store().save(); renderAdmin(root); }); });

    // System
    var ses = root.querySelector('#sys-ep-save'); if (ses) ses.addEventListener('click', function () { st.adminConfig.newsEndpoint = root.querySelector('#sys-ep').value.trim(); Store().save(); UI().toast('Feed-URL gespeichert.', 'ok'); });
    var set = root.querySelector('#sys-ep-test'); if (set) set.addEventListener('click', function () { window.KlangAPI.fetchLiveNews(root.querySelector('#sys-ep').value.trim()).then(function (r) { UI().toast(r.message, r.ok ? 'ok' : ''); }); });
    var ex = root.querySelector('#sys-export'); if (ex) ex.addEventListener('click', function () {
      var blob = new Blob([Store().exportJSON()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'klang-cms-backup-' + Store().todayStr() + '.json'; a.click();
    });
  }

  window.KlangViewsHub = { renderXpHub: renderXpHub, renderProfile: renderProfile, renderAdmin: renderAdmin };
})();
