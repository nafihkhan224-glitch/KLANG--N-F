/* =====================================================================
   KLANG – Journey Views: Daily Challenges, Germany Preparation & About Us
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Data = function () { return window.PflegeData || {}; };

  var chState = { tab: 'daily', activeTestId: null, testIdx: 0, testScore: 0, testPicked: null };
  var geState = { scope: 'all' };

  /* ===================================================================
     13. DAILY CHALLENGES & GAMIFICATION
     =================================================================== */
  function renderChallenges(root) {
    var ui = UI(), j = Data().journey || {}, st = Store().getState(), m = Store().getMetrics(), rank = Store().getRank();
    var body = '';

    if (chState.tab === 'daily') {
      var templates = j.dailyTemplates || [];
      var todayLog = Store().ensureTodayLog();
      var todayIdx = Math.floor(Date.now() / 86400000) % Math.max(1, templates.length);
      var todayPack = templates[todayIdx];
      body =
        '<div class="grid-2">' +
          '<div class="card stack">' +
            '<div class="row-between"><div><span class="badge badge-amber">Heute aktiv · 15 Min</span><h3 style="margin-top:6px;">' + (todayPack ? ui.esc(todayPack.theme) : 'Tagesmission') + '</h3></div>' + ui.progressRing(rank.progressPct, 'var(--amber)', 'Level Fortschritt') + '</div>' +
            '<div class="stack-sm">' +
              (todayPack ? todayPack.tasks.map(function (t) {
                var key = Store().todayStr() + ':' + todayPack.id + ':' + t.id;
                var done = (todayLog.tasks || []).indexOf(key) !== -1;
                return '<div class="check-row ' + (done ? 'done' : '') + '" data-ch-task="' + ui.esc(key) + '" data-ch-xp="' + t.xp + '">' +
                  '<div class="check-box">' + ui.icon('check') + '</div>' +
                  '<div style="flex:1;"><div class="row-between"><span class="check-title" style="font-weight:600;">' + ui.esc(t.title) + '</span><span class="badge badge-amber">+' + t.xp + ' XP</span></div><div class="xs muted">' + t.min + ' Min · ' + ui.esc(t.desc) + '</div></div>' +
                  '<a href="#/' + t.route + '" class="btn sm btn-ghost" data-stop="1">' + ui.icon('chevronRight') + '</a>' +
                '</div>';
              }).join('') : '') +
            '</div>' +
            '<div class="card-soft row-between">' +
              '<span class="small">Tägliches Vokabelziel</span>' +
              '<div class="row">' +
                [5, 10, 15, 20].map(function (n) {
                  return '<button class="chip ' + ((st.prefs.dailyVocabGoal || 10) === n ? 'active' : '') + '" data-vgoal="' + n + '">' + n + '/Tag</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card stack">' +
            '<h3>7-Tage-Sprechchallenge</h3>' +
            '<div class="stack-sm">' +
              (j.sevenDaySpeaking || []).map(function (sd) {
                var done = !!st.sevenDayDone[sd.id];
                return '<div class="check-row ' + (done ? 'done' : '') + '" data-7d="' + sd.id + '" data-7d-xp="' + sd.xp + '">' +
                  '<div class="check-box">' + ui.icon('check') + '</div>' +
                  '<div style="flex:1;"><div class="row-between"><span class="check-title" style="font-weight:600;">Tag ' + sd.day + ': ' + ui.esc(sd.title) + '</span><span class="badge badge-cyan">' + sd.targetSec + 's · +' + sd.xp + ' XP</span></div><div class="xs muted">' + ui.esc(sd.task) + '</div></div>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (chState.tab === '30days') {
      var plan = j.thirtyDayPlan || [];
      var done30 = plan.filter(function (d) { return !!st.thirtyDayDone[d.id]; }).length;
      body =
        '<div class="card stack">' +
          '<div class="row-between"><div><h3>30-Tage-Interview-Fahrplan</h3><p class="small muted">Schritt für Schritt von den Grundlagen bis zur sicheren Generalprobe.</p></div><span class="badge badge-emerald">' + done30 + ' / ' + plan.length + ' Tage</span></div>' +
          '<div class="progress-track"><div class="progress-fill emerald" style="width:' + Math.round((done30 / Math.max(1, plan.length)) * 100) + '%"></div></div>' +
          '<div class="day-grid">' +
            plan.map(function (d) {
              var done = !!st.thirtyDayDone[d.id];
              return '<div class="day-tile ' + (done ? 'done' : '') + '" data-30d="' + d.id + '">' +
                '<div class="row-between"><span class="mono xs" style="font-weight:700;color:var(--cyan);">Tag ' + d.day + ' · W' + d.week + '</span>' + (done ? '<span style="color:var(--emerald);">' + ui.icon('check') + '</span>' : '<span class="xs muted">' + d.min + 'm</span>') + '</div>' +
                '<div style="font-weight:700;font-size:0.88rem;">' + ui.esc(d.title) + '</div>' +
                '<div class="xs muted" style="flex:1;">' + ui.esc(d.focus) + '</div>' +
                '<a href="#/' + d.route + '" class="xs" style="color:var(--cyan);font-weight:600;text-decoration:none;" data-stop="1">Modul öffnen →</a>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (chState.tab === 'tests') {
      var tests = j.weeklyTests || [];
      var active = tests.find(function (t) { return t.id === chState.activeTestId; });
      if (active) {
        var cur = active.questions[chState.testIdx];
        if (!cur) {
          var prev = st.weeklyScores[active.id];
          if (!prev || chState.testScore > prev.score) {
            st.weeklyScores[active.id] = { score: chState.testScore, total: active.questions.length, date: Store().todayStr() };
          }
          Store().addXp(40, 'Wochentest abgeschlossen!');
          body = '<div class="card stack" style="text-align:center;max-width:600px;margin:0 auto;">' +
            '<h3>' + ui.esc(active.title) + ' – Ergebnis</h3>' +
            '<div class="timer-display">' + chState.testScore + ' / ' + active.questions.length + '</div>' +
            '<button class="btn btn-primary" id="wt-back">Zurück zu allen Tests</button>' +
          '</div>';
        } else {
          body = '<div class="card stack" style="max-width:700px;margin:0 auto;">' +
            '<div class="row-between"><span class="badge badge-violet">' + ui.esc(active.title) + ' · Frage ' + (chState.testIdx + 1) + '/' + active.questions.length + '</span><button class="btn sm btn-ghost" id="wt-back">Abbrechen</button></div>' +
            '<h3 style="font-size:1.15rem;">' + ui.esc(cur.q) + '</h3>' +
            '<div class="stack-sm">' +
              cur.options.map(function (opt, oi) {
                var cls = chState.testPicked !== null ? (oi === cur.answer ? 'correct' : (oi === chState.testPicked ? 'wrong' : '')) : '';
                return '<button class="quiz-opt ' + cls + '" data-wt-oi="' + oi + '" ' + (chState.testPicked !== null ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + oi) + '</span><span>' + ui.esc(opt) + '</span></button>';
              }).join('') +
            '</div>' +
            (chState.testPicked !== null ? '<div class="row-between"><span class="xs secondary">' + ui.esc(cur.explain) + '</span><button class="btn btn-primary sm" id="wt-next">Weiter →</button></div>' : '') +
          '</div>';
        }
      } else {
        body = '<div class="grid-2">' +
          tests.map(function (t) {
            var sc = st.weeklyScores[t.id];
            return '<div class="card stack-sm">' +
              '<div class="row-between"><span class="badge badge-violet">Woche ' + t.week + '</span>' + (sc ? '<span class="badge badge-emerald">Bestwert: ' + sc.score + '/' + sc.total + '</span>' : '<span class="badge">' + t.questions.length + ' Fragen</span>') + '</div>' +
              '<h3>' + ui.esc(t.title) + '</h3>' +
              '<p class="small muted">' + ui.esc(t.desc) + '</p>' +
              '<button class="btn btn-primary sm" data-wt-start="' + t.id + '">' + (sc ? 'Nochmal testen' : 'Test starten') + '</button>' +
            '</div>';
          }).join('') +
        '</div>';
      }
    } else {
      var achs = j.achievements || [];
      var unlockedCount = achs.filter(function (a) { return !!st.unlockedBadges[a.id]; }).length;
      body =
        '<div class="card stack-sm" style="margin-bottom:16px;">' +
          '<div class="row-between"><h3>Deine Erfolge</h3><span class="badge badge-amber">' + unlockedCount + ' / ' + achs.length + ' freigeschaltet</span></div>' +
          '<div class="grid-auto" style="margin-top:8px;">' +
            achs.map(function (a) {
              var unlocked = !!st.unlockedBadges[a.id];
              var val = m[a.metric] || 0;
              var pct = Math.min(100, Math.round((val / a.target) * 100));
              return '<div class="card-soft stack-sm" style="' + (unlocked ? 'border-color:rgba(251,191,36,0.48);background:rgba(251,191,36,0.08);' : 'opacity:0.82;') + '">' +
                '<div class="row-between"><div class="stat-icon ' + (unlocked ? 'amber' : '') + '" style="width:38px;height:38px;border-radius:11px;">' + ui.icon(a.icon) + '</div>' + (unlocked ? '<span class="badge badge-amber">Freigeschaltet!</span>' : '<span class="xs mono muted">' + Math.min(val, a.target) + '/' + a.target + '</span>') + '</div>' +
                '<div style="font-weight:700;">' + ui.esc(a.title) + '</div>' +
                '<div class="xs muted">' + ui.esc(a.desc) + '</div>' +
                '<div class="progress-track"><div class="progress-fill amber" style="width:' + pct + '%"></div></div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Daily Challenges & Gamification</h2><p>Level ' + rank.level + ' (' + ui.esc(rank.title) + ') · ' + st.xp + ' XP · ' + st.streak + ' Tage Serie.</p></div>' +
        '<div class="tabs">' +
          '<button class="tab-btn ' + (chState.tab === 'daily' ? 'active' : '') + '" data-chtab="daily">Heute & 7-Tage</button>' +
          '<button class="tab-btn ' + (chState.tab === '30days' ? 'active' : '') + '" data-chtab="30days">30-Tage-Plan</button>' +
          '<button class="tab-btn ' + (chState.tab === 'tests' ? 'active' : '') + '" data-chtab="tests">Wochentests</button>' +
          '<button class="tab-btn ' + (chState.tab === 'badges' ? 'active' : '') + '" data-chtab="badges">Erfolge</button>' +
        '</div>' +
      '</div>' + body;

    root.querySelectorAll('[data-chtab]').forEach(function (b) { b.addEventListener('click', function () { chState.tab = b.getAttribute('data-chtab'); chState.activeTestId = null; renderChallenges(root); }); });
    root.querySelectorAll('[data-stop]').forEach(function (a) { a.addEventListener('click', function (e) { e.stopPropagation(); }); });
    root.querySelectorAll('[data-ch-task]').forEach(function (el) {
      el.addEventListener('click', function () {
        var key = el.getAttribute('data-ch-task'), xp = +el.getAttribute('data-ch-xp');
        var log = Store().ensureTodayLog();
        if (log.tasks.indexOf(key) === -1) { log.tasks.push(key); Store().addXp(xp, 'Tagesaufgabe erledigt!'); ui.celebrate(); }
        else { log.tasks = log.tasks.filter(function (x) { return x !== key; }); Store().save(); }
        renderChallenges(root);
      });
    });
    root.querySelectorAll('[data-vgoal]').forEach(function (b) { b.addEventListener('click', function () { Store().setPref('dailyVocabGoal', +b.getAttribute('data-vgoal')); renderChallenges(root); }); });
    root.querySelectorAll('[data-7d]').forEach(function (el) { el.addEventListener('click', function () { Store().toggleMap('sevenDayDone', el.getAttribute('data-7d'), +el.getAttribute('data-7d-xp'), 'Sprechchallenge-Tag geschafft!', 'speaking'); renderChallenges(root); }); });
    root.querySelectorAll('[data-30d]').forEach(function (el) { el.addEventListener('click', function () { Store().toggleMap('thirtyDayDone', el.getAttribute('data-30d'), 20, '30-Tage-Meilenstein!'); renderChallenges(root); }); });
    root.querySelectorAll('[data-wt-start]').forEach(function (b) { b.addEventListener('click', function () { chState.activeTestId = b.getAttribute('data-wt-start'); chState.testIdx = 0; chState.testScore = 0; chState.testPicked = null; renderChallenges(root); }); });
    var wb = root.querySelector('#wt-back'); if (wb) wb.addEventListener('click', function () { chState.activeTestId = null; renderChallenges(root); });
    root.querySelectorAll('[data-wt-oi]').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = (j.weeklyTests || []).find(function (x) { return x.id === chState.activeTestId; });
        var oi = +b.getAttribute('data-wt-oi');
        chState.testPicked = oi;
        if (oi === t.questions[chState.testIdx].answer) chState.testScore++;
        renderChallenges(root);
      });
    });
    var wn = root.querySelector('#wt-next'); if (wn) wn.addEventListener('click', function () { chState.testIdx++; chState.testPicked = null; renderChallenges(root); });
  }

  /* ===================================================================
     14. GERMANY & AUSBILDUNG PREPARATION
     =================================================================== */
  function renderGermany(root) {
    var ui = UI(), j = Data().journey || {}, st = Store().getState();
    var sections = j.germanySections || [];
    var checklist = j.prepChecklist || [];
    var filtered = geState.scope === 'all' ? sections : sections.filter(function (s) { return s.scope.toLowerCase().indexOf(geState.scope) !== -1; });
    var chkDone = checklist.filter(function (c) { return !!st.checklistDone[c.id]; }).length;

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Germany & Ausbildung Preparation</h2><p>Alles über die 3-jährige generalistische Pflegeausbildung, Arbeitskultur, Rechte, Alltag & Checkliste – transparent getrennt nach allgemeinen Regeln und lokalen Vorgaben.</p></div>' +
        '<span class="badge badge-emerald">' + chkDone + ' / ' + checklist.length + ' Checkliste abgehakt</span>' +
      '</div>' +

      '<div class="tip-box" style="margin-bottom:16px;"><span><strong>Transparenz-Hinweis:</strong> Jede Karte zeigt deutlich, ob eine Information <span class="badge badge-emerald">Allgemein (bundesweit)</span> gilt oder <span class="badge badge-amber">Bundeslandabhängig</span> / <span class="badge badge-violet">Arbeitgeberabhängig</span> / <span class="badge badge-cyan">Orientierung</span> ist. Bitte prüfe verbindliche Details (Visum, Anerkennung, Vergütung, Verträge) immer bei der zuständigen Behörde, Pflegeschule oder deinem Arbeitgeber.</span></div>' +

      '<div class="card" style="margin-bottom:18px;">' +
        '<h3 style="margin-bottom:12px;">3-Jahres-Überblick: Generalistische Pflegeausbildung (bundesweit geregelt)</h3>' +
        '<div class="grid-3">' +
          '<div class="card-soft timeline-item"><div class="timeline-dot">J1</div><div><div style="font-weight:700;">1. Ausbildungsjahr</div><div class="xs muted" style="margin-top:3px;">Orientierungseinsatz beim Träger, erste Pflichteinsätze, Grundlagen der Pflege & Hygiene, Probezeit.</div></div></div>' +
          '<div class="card-soft timeline-item"><div class="timeline-dot">J2</div><div><div style="font-weight:700;">2. Ausbildungsjahr</div><div class="xs muted" style="margin-top:3px;">Pflichteinsätze (Akut, Langzeit, Ambulant, Pädiatrie) + <strong>Zwischenprüfung</strong> zur Lernstandsermittlung.</div></div></div>' +
          '<div class="card-soft timeline-item"><div class="timeline-dot">J3</div><div><div style="font-weight:700;">3. Ausbildungsjahr</div><div class="xs muted" style="margin-top:3px;">Psychiatrie & Vertiefungseinsatz, Vorbereitung + schriftliche, praktische & mündliche Abschlussprüfung.</div></div></div>' +
        '</div>' +
      '</div>' +

      '<div class="chips-scroll" style="margin-bottom:14px;">' +
        [['all', 'Alle Bereiche (' + sections.length + ')'], ['allgemein', 'Allgemein'], ['bundesland', 'Bundeslandabhängig'], ['arbeitgeber', 'Arbeitgeberabhängig'], ['schul', 'Schulabhängig']].map(function (pair) {
          return '<button class="chip ' + (geState.scope === pair[0] ? 'active' : '') + '" data-ge-scope="' + pair[0] + '">' + pair[1] + '</button>';
        }).join('') +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:22px;">' +
        filtered.map(function (sec) {
          return '<article class="card stack-sm">' +
            '<div class="row-between"><h3 style="font-size:1.1rem;">' + ui.esc(sec.title) + '</h3><span class="badge badge-' + (sec.scopeColor || 'cyan') + '">' + ui.esc(sec.scope) + '</span></div>' +
            '<p class="small secondary">' + ui.esc(sec.summary) + '</p>' +
            '<div class="stack-sm" style="margin-top:4px;">' +
              (sec.points || []).map(function (pt) {
                return '<div class="card-soft small" style="padding:10px 12px;"><strong>' + ui.esc(pt.heading) + ':</strong> <span class="secondary">' + ui.esc(pt.text) + '</span></div>';
              }).join('') +
            '</div>' +
            (sec.note ? '<div class="xs muted" style="margin-top:4px;">ℹ ' + ui.esc(sec.note) + '</div>' : '') +
          '</article>';
        }).join('') +
      '</div>' +

      '<section class="card stack">' +
        '<div class="row-between"><div><h3>Dokumente- & Vorbereitungs-Checkliste</h3><p class="small muted">Dein Fortschritt wird automatisch im Browser gespeichert.</p></div><span class="badge badge-emerald">' + chkDone + ' / ' + checklist.length + '</span></div>' +
        '<div class="progress-track"><div class="progress-fill emerald" style="width:' + Math.round((chkDone / Math.max(1, checklist.length)) * 100) + '%"></div></div>' +
        '<div class="grid-2">' +
          checklist.map(function (c) {
            var done = !!st.checklistDone[c.id];
            return '<div class="check-row ' + (done ? 'done' : '') + '" data-chk="' + c.id + '">' +
              '<div class="check-box">' + ui.icon('check') + '</div>' +
              '<div style="flex:1;"><div class="row-between"><span class="check-title" style="font-weight:600;font-size:0.88rem;">' + ui.esc(c.title) + '</span><span class="badge">' + ui.esc(c.scope) + '</span></div><div class="xs muted" style="margin-top:2px;">' + ui.esc(c.group) + ' · ' + ui.esc(c.detail) + '</div></div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>';

    root.querySelectorAll('[data-ge-scope]').forEach(function (b) { b.addEventListener('click', function () { geState.scope = b.getAttribute('data-ge-scope'); renderGermany(root); }); });
    root.querySelectorAll('[data-chk]').forEach(function (el) { el.addEventListener('click', function () { Store().toggleMap('checklistDone', el.getAttribute('data-chk'), 10, 'Checklistenpunkt erledigt!'); renderGermany(root); }); });
  }

  /* ===================================================================
     15. ABOUT US – KLANG & CREATORS (Nafihkhan & Fidha)
     =================================================================== */
  function renderAbout(root) {
    var ui = UI(), d = Data();
    var totalQ = (d.employerQuestions || []).length + (d.schoolQuestions || []).length;
    var totalVoc = (d.vocabulary || []).length;
    var totalSen = (d.sentences || []).length;

    root.innerHTML =
      '<section class="hero">' +
        '<div class="hero-content">' +
          '<span class="hero-eyebrow">' + ui.icon('heart') + ' About KLANG · Created by Nafihkhan &amp; Fidha</span>' +
          '<h2>Die Geschichte hinter <span class="gradient-text">KLANG</span></h2>' +
          '<p class="hero-tagline">Learn Together. Grow Together. Build Your Future in Germany.</p>' +
          '<p>Das deutsche Wort <strong>„Klang“</strong> steht für Stimme, Resonanz und Verständigung. Genau darum geht es bei <strong>KLANG – German Nursing Ausbildung Academy</strong>: internationalen Lernenden dabei zu helfen, im Vorstellungsgespräch, in der Pflegeschule und im späteren Klinik- oder Pflegealltag ruhig, natürlich und selbstbewusst Deutsch zu sprechen.</p>' +
          '<div class="row">' +
            '<a href="#/dashboard" class="btn btn-primary">' + ui.icon('home') + ' Zum Dashboard</a>' +
            '<a href="#/employer" class="btn">' + ui.icon('briefcase') + ' Interviewfragen üben</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-visual">' +
          '<div class="creator-monograms" style="transform:scale(1.15);">' +
            '<span class="monogram-avatar lg">N</span>' +
            '<span class="monogram-avatar fidha lg" style="margin-left:-16px;">F</span>' +
          '</div>' +
          '<div class="sig-wrap" style="margin-top:10px;">' +
            '<span class="sig-text">Nafihkhan &amp; Fidha</span>' +
            '<svg class="sig-flourish" viewBox="0 0 210 16" fill="none" preserveAspectRatio="none"><path d="M4 11 C 46 2, 118 14, 206 6" stroke="url(#sigGrad)" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="grid-2" style="margin-bottom:18px;">' +
        '<article class="card creator-card stack">' +
          '<div class="row" style="gap:14px;">' +
            '<span class="monogram-avatar lg">N</span>' +
            '<div>' +
              '<span class="badge badge-cyan">Creator &amp; Developer</span>' +
              '<h3 style="font-size:1.38rem;margin-top:6px;">Nafihkhan</h3>' +
            '</div>' +
          '</div>' +
          '<p class="secondary small" style="line-height:1.7;">Mitgründer und Entwickler von <strong>KLANG – German Nursing Ausbildung Academy</strong>. Mit Leidenschaft für klares Lernen, moderne Lernwerkzeuge und praxisnahe Vorbereitung gestaltet Nafihkhan eine Plattform, die komplexe Interviewfragen, Fachsprache und tägliches Training verständlich und motivierend strukturiert.</p>' +
        '</article>' +

        '<article class="card creator-card fidha-card stack">' +
          '<div class="row" style="gap:14px;">' +
            '<span class="monogram-avatar fidha lg">F</span>' +
            '<div>' +
              '<span class="badge badge-violet">Creator &amp; Developer</span>' +
              '<h3 style="font-size:1.38rem;margin-top:6px;">Fidha</h3>' +
            '</div>' +
          '</div>' +
          '<p class="secondary small" style="line-height:1.7;">Mitgründerin und Entwicklerin von <strong>KLANG – German Nursing Ausbildung Academy</strong>. Mit einem Auge für Benutzerfreundlichkeit, Empathie und nachhaltiges Lernen sorgt Fidha dafür, dass sich KLANG warm, übersichtlich und ermutigend anfühlt – damit Lernende Schritt für Schritt Sicherheit für ihre Zukunft in Deutschland gewinnen.</p>' +
        '</article>' +
      '</section>' +

      '<section class="card stack" style="margin-bottom:18px;">' +
        '<div><h3>Wofür KLANG steht</h3><p class="small muted">Unsere Leitprinzipien für eine starke, menschliche Vorbereitung</p></div>' +
        '<div class="grid-4">' +
          '<div class="card-soft stack-sm"><div class="stat-icon" style="width:38px;height:38px;border-radius:11px;">' + ui.icon('heart') + '</div><strong>Gemeinsam wachsen</strong><p class="xs muted">Lernen soll Mut machen – Schritt für Schritt, ohne Angst vor Fehlern.</p></div>' +
          '<div class="card-soft stack-sm"><div class="stat-icon violet" style="width:38px;height:38px;border-radius:11px;">' + ui.icon('message') + '</div><strong>Echtes Deutsch</strong><p class="xs muted">Gesprochene B1–B2+ Sätze statt steifer Lehrbuch-Formulierungen.</p></div>' +
          '<div class="card-soft stack-sm"><div class="stat-icon emerald" style="width:38px;height:38px;border-radius:11px;">' + ui.icon('repeat') + '</div><strong>Stimme &amp; Sicherheit</strong><p class="xs muted">Audio, Shadowing, Aufnahme und Simulation für sichere Antworten.</p></div>' +
          '<div class="card-soft stack-sm"><div class="stat-icon amber" style="width:38px;height:38px;border-radius:11px;">' + ui.icon('globe') + '</div><strong>Klar &amp; ehrlich</strong><p class="xs muted">Transparente Hinweise zu bundesweiten vs. lokalen Vorgaben.</p></div>' +
        '</div>' +
      '</section>' +

      '<section class="card" style="text-align:center;padding:28px;">' +
        '<div class="grid-3" style="margin-bottom:20px;">' +
          '<div class="card-soft"><div class="stat-value gradient-text">' + totalQ + '+</div><div class="xs muted" style="margin-top:3px;">Interviewfragen (B1 / B2 / B2+)</div></div>' +
          '<div class="card-soft"><div class="stat-value gradient-text">' + totalVoc + '+</div><div class="xs muted" style="margin-top:3px;">Medizinische &amp; Pflege-Vokabeln</div></div>' +
          '<div class="card-soft"><div class="stat-value gradient-text">' + totalSen + '+</div><div class="xs muted" style="margin-top:3px;">Alltags- &amp; Pflegesätze</div></div>' +
        '</div>' +
        '<p class="secondary" style="font-weight:600;margin-bottom:6px;">„Learn Together. Grow Together. Build Your Future in Germany.“</p>' +
        '<p class="small muted">Created with care by <strong>Nafihkhan &amp; Fidha</strong> <span class="heart-beat" aria-hidden="true">❤️</span></p>' +
      '</section>';
  }

  window.PflegeViewsJourney = {
    renderChallenges: renderChallenges,
    renderGermany: renderGermany,
    renderAbout: renderAbout
  };
})();
