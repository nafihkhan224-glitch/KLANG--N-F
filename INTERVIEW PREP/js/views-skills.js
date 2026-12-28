/* =====================================================================
   KLANG – Skills Views: Speaking, Listening, Reading, Writing
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Audio = function () { return window.PflegeAudio; };
  var Data = function () { return window.PflegeData || {}; };

  var spState = { tab: 'trainer', pool: 'mixed', curQ: null, showModel: false, timerSec: 60, remaining: 60, timerId: null, recUrl: null, recDur: 0, mock: null, activeRp: null, rpTurn: 0, rpReveal: false };
  var lsState = { cat: 'all', activeId: null, showTranscript: true, showEn: false, activeLine: -1, answers: {} };
  var rdState = { cat: 'all', activeId: null, showGlossary: true, answers: {} };
  var wrState = { activeId: null, showModel: false, showLevel: 'b2', checkResults: null };

  function stopTimer() {
    if (spState.timerId) { clearInterval(spState.timerId); spState.timerId = null; }
  }

  /* ===================================================================
     7. SPEAKING PRACTICE & MOCK INTERVIEWS
     =================================================================== */
  function pickRandomQ() {
    var d = Data();
    var arr = spState.pool === 'employer' ? (d.employerQuestions || [])
      : spState.pool === 'school' ? (d.schoolQuestions || [])
      : (d.employerQuestions || []).concat(d.schoolQuestions || []);
    if (!arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function renderSpeaking(root) {
    var ui = UI(), sk = Data().skills || {}, st = Store().getState();
    if (!spState.curQ) spState.curQ = pickRandomQ();
    var body = '';

    if (spState.tab === 'trainer') {
      var q = spState.curQ;
      var lvl = st.prefs.defaultLevel || 'b2';
      body =
        '<div class="grid-2">' +
          '<div class="card stack">' +
            '<div class="row-between">' +
              '<select class="select" id="sp-pool"><option value="mixed"' + (spState.pool === 'mixed' ? ' selected' : '') + '>Gemischt (Employer + Schule)</option><option value="employer"' + (spState.pool === 'employer' ? ' selected' : '') + '>Nur Employer</option><option value="school"' + (spState.pool === 'school' ? ' selected' : '') + '>Nur Pflegeschule</option></select>' +
              '<button class="btn btn-primary sm" id="sp-new-q">' + ui.icon('shuffle') + ' Neue Frage</button>' +
            '</div>' +
            (q ? (
              '<div class="card-soft stack-sm">' +
                '<div class="row"><span class="badge badge-cyan">' + ui.esc(q.cat) + '</span><span class="badge">' + ui.esc(q.diff) + '</span></div>' +
                '<h3 style="font-size:1.3rem;">' + ui.esc(q.q) + '</h3>' +
                '<p class="small muted">' + ui.esc(q.qEn) + '</p>' +
                '<div class="row" style="margin-top:4px;">' +
                  '<button class="btn sm" id="sp-play-q">' + ui.icon('volume') + ' Frage vorlesen</button>' +
                  '<button class="btn sm" id="sp-toggle-model">' + ui.icon('sparkles') + (spState.showModel ? ' Antwort verbergen' : ' Musterantwort vergleichen') + '</button>' +
                '</div>' +
              '</div>' +
              (spState.showModel ? (
                '<div class="answer-box">' +
                  '<div class="xs muted" style="font-weight:700;margin-bottom:4px;">Musterantwort (' + lvl.replace('b2p', 'B2+').toUpperCase() + ')</div>' +
                  '<div class="answer-de">' + ui.esc(q[lvl] || q.b2) + '</div>' +
                  '<div class="answer-en">' + ui.esc(q[lvl + 'En'] || q.b2En) + '</div>' +
                '</div>'
              ) : '')
            ) : '<div class="empty-hint">Keine Fragen verfügbar.</div>') +
          '</div>' +

          '<div class="card stack">' +
            '<div class="row-between"><h3>Timer & Sprachaufnahme</h3><span class="badge badge-amber">' + (st.speakingSessions || 0) + ' Sessions</span></div>' +
            '<div style="text-align:center;padding:8px 0;">' +
              '<div class="timer-display" id="sp-timer">' + formatSec(spState.remaining) + '</div>' +
              '<div class="row" style="justify-content:center;margin-top:8px;">' +
                [30, 60, 90, 120].map(function (sec) {
                  return '<button class="chip ' + (spState.timerSec === sec ? 'active' : '') + '" data-sp-sec="' + sec + '">' + sec + 's</button>';
                }).join('') +
              '</div>' +
              '<div class="row" style="justify-content:center;margin-top:12px;">' +
                '<button class="btn sm btn-primary" id="sp-timer-start">' + ui.icon(spState.timerId ? 'pause' : 'play') + (spState.timerId ? ' Stopp' : ' Timer starten') + '</button>' +
                '<button class="btn sm" id="sp-timer-reset">Reset</button>' +
                '<button class="btn sm btn-rose" id="sp-rec-btn">' + ui.icon('mic') + (Audio().isRecording() ? ' Aufnahme stoppen' : ' Antwort aufnehmen') + '</button>' +
              '</div>' +
            '</div>' +
            (spState.recUrl ? (
              '<div class="card-soft stack-sm"><div class="xs muted">Deine Aufnahme (' + spState.recDur + 's)</div><audio controls src="' + spState.recUrl + '" style="width:100%;"></audio></div>'
            ) : '<div class="card-soft xs muted">Tipp: Nimm deine Antwort auf und vergleiche Tempo, Klarheit und Struktur mit der Musterantwort. (Mikrofonaufnahme benötigt HTTPS oder localhost.)</div>') +
            '<button class="btn btn-emerald" id="sp-complete-btn">' + ui.icon('check') + ' Sprechrunde abschließen (+15 XP)</button>' +
          '</div>' +
        '</div>';
    } else if (spState.tab === 'mock') {
      if (!spState.mock) {
        var hist = st.mockHistory || [];
        body =
          '<div class="grid-2">' +
            '<div class="card stack">' +
              '<h3>Vollständige Interview-Simulation</h3>' +
              '<p class="small secondary">Übe ein realistisches Vorstellungsgespräch mit mehreren Fragen hintereinander, bewerte deine Antwort selbst (1–5) und erhalte einen kompakten Report.</p>' +
              '<div class="row">' +
                '<button class="btn btn-primary" data-start-mock="employer:5">Arbeitgeber · 5 Fragen</button>' +
                '<button class="btn" data-start-mock="school:5">Pflegeschule · 5 Fragen</button>' +
                '<button class="btn" data-start-mock="mixed:8">Intensiv-Mix · 8 Fragen</button>' +
              '</div>' +
            '</div>' +
            '<div class="card stack">' +
              '<h3>Letzte Simulationen</h3>' +
              (hist.length ? hist.slice(0, 6).map(function (h) {
                return '<div class="card-soft row-between"><div><div style="font-weight:600;font-size:0.9rem;">' + ui.esc(h.mode) + ' (' + h.count + ' Fragen)</div><div class="xs muted">' + ui.esc(h.date) + '</div></div><span class="badge badge-cyan">' + h.avgScore + ' / 5</span></div>';
              }).join('') : '<div class="empty-hint" style="padding:20px;">Noch keine Simulation absolviert.</div>') +
            '</div>' +
          '</div>';
      } else if (spState.mock.done) {
        var mk = spState.mock;
        var sum = mk.scores.reduce(function (a, b) { return a + b; }, 0);
        var avg = (sum / mk.questions.length).toFixed(1);
        body =
          '<div class="card stack" style="text-align:center;max-width:680px;margin:0 auto;">' +
            '<span class="badge badge-emerald" style="margin:0 auto;">Simulation beendet!</span>' +
            '<h3>Dein Ergebnis: ' + ui.esc(mk.label) + '</h3>' +
            '<div class="timer-display">' + avg + ' / 5.0</div>' +
            '<p class="small secondary">' + (avg >= 4 ? 'Stark! Du klingst sicher und gut vorbereitet.' : 'Gute Basis! Wiederhole die Fragen mit niedriger Bewertung im Shadowing Studio.') + '</p>' +
            '<div class="row" style="justify-content:center;"><button class="btn btn-primary" id="mk-reset">Neue Simulation</button><a href="#/shadowing" class="btn">Zum Shadowing Studio</a></div>' +
          '</div>';
      } else {
        var cur = spState.mock.questions[spState.mock.idx];
        body =
          '<div class="card stack" style="max-width:760px;margin:0 auto;">' +
            '<div class="row-between"><span class="badge badge-cyan">' + ui.esc(spState.mock.label) + ' · Frage ' + (spState.mock.idx + 1) + '/' + spState.mock.questions.length + '</span><button class="btn sm btn-ghost" id="mk-cancel">Abbrechen</button></div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + Math.round(((spState.mock.idx) / spState.mock.questions.length) * 100) + '%"></div></div>' +
            '<div class="card-soft stack-sm">' +
              '<span class="badge">' + ui.esc(cur.cat) + '</span>' +
              '<h3 style="font-size:1.35rem;">' + ui.esc(cur.q) + '</h3>' +
              '<p class="small muted">' + ui.esc(cur.qEn) + '</p>' +
              '<div class="row"><button class="btn sm" id="mk-speak">' + ui.icon('volume') + ' Frage hören</button><button class="btn sm" id="mk-reveal">' + (spState.mock.reveal ? 'Musterantwort ausblenden' : 'Musterantwort ansehen') + '</button></div>' +
            '</div>' +
            (spState.mock.reveal ? '<div class="answer-box"><div class="answer-de">' + ui.esc(cur.b2) + '</div><div class="answer-en">' + ui.esc(cur.b2En) + '</div></div>' : '') +
            '<div><div class="xs muted" style="margin-bottom:8px;">Wie sicher hast du geantwortet? (1 = unsicher, 5 = sehr sicher)</div><div class="row">' +
              [1, 2, 3, 4, 5].map(function (n) { return '<button class="btn" data-mk-score="' + n + '">' + n + ' ' + ui.icon('star') + '</button>'; }).join('') +
            '</div></div>' +
          '</div>';
      }
    } else if (spState.tab === 'roleplay') {
      var rps = sk.roleplays || [];
      var active = rps.find(function (r) { return r.id === spState.activeRp; });
      if (active) {
        var turn = active.turns[spState.rpTurn] || active.turns[0];
        body =
          '<div class="card stack">' +
            '<div class="row-between"><button class="btn sm" id="rp-back">← Alle Rollenspiele</button><span class="badge badge-violet">' + ui.esc(active.setting) + ' · Schritt ' + (spState.rpTurn + 1) + '/' + active.turns.length + '</span></div>' +
            '<div><h3>' + ui.esc(active.title) + '</h3><p class="small muted">Ziel: ' + ui.esc(active.goal) + '</p></div>' +
            '<div class="dialogue-line active-line">' +
              '<div class="speaker-avatar">' + ui.esc(turn.role.slice(0, 2).toUpperCase()) + '</div>' +
              '<div style="flex:1;">' +
                '<div class="xs muted" style="font-weight:700;">' + ui.esc(turn.role) + '</div>' +
                '<div style="font-weight:600;margin-top:3px;">' + ui.esc(turn.de) + '</div>' +
                '<div class="xs muted" style="margin-top:3px;">' + ui.esc(turn.en) + '</div>' +
              '</div>' +
              '<button class="icon-btn sm" id="rp-play">' + ui.icon('volume') + '</button>' +
            '</div>' +
            '<div class="tip-box"><span><strong>Sprach-Hinweis:</strong> ' + ui.esc(turn.hint) + '</span></div>' +
            '<div class="row">' +
              '<button class="btn sm" id="rp-reveal">' + (spState.rpReveal ? 'Beispielantwort verbergen' : 'Starke Antwort zeigen') + '</button>' +
              (spState.rpTurn < active.turns.length - 1 ? '<button class="btn btn-primary sm" id="rp-next">Nächster Schritt →</button>' : '<button class="btn btn-emerald sm" id="rp-finish">' + ui.icon('check') + ' Rollenspiel abschließen (+30 XP)</button>') +
            '</div>' +
            (spState.rpReveal ? '<div class="answer-box"><div class="answer-de">' + ui.esc(turn.modelAnswer) + '</div><div class="answer-en">' + ui.esc(turn.modelEn) + '</div><button class="btn sm" style="margin-top:8px;" id="rp-play-model">' + ui.icon('volume') + ' Anhören</button></div>' : '') +
          '</div>';
      } else {
        body =
          '<div class="grid-auto">' +
            rps.map(function (r) {
              var done = !!(st.roleplayDone && st.roleplayDone[r.id]);
              return '<button class="card interactive" data-rp-open="' + r.id + '" style="text-align:left;display:flex;flex-direction:column;gap:8px;">' +
                '<div class="row-between" style="width:100%;"><span class="badge badge-violet">' + ui.esc(r.setting) + '</span>' + (done ? '<span class="badge badge-emerald">Erledigt</span>' : '<span class="badge">' + ui.esc(r.difficulty) + '</span>') + '</div>' +
                '<h3 style="font-size:1.05rem;">' + ui.esc(r.title) + '</h3>' +
                '<p class="small muted">' + ui.esc(r.goal) + '</p>' +
              '</button>';
            }).join('') +
          '</div>';
      }
    } else if (spState.tab === 'daily') {
      body =
        '<div class="grid-2">' +
          (sk.dailySpeaking || []).map(function (ds) {
            return '<div class="card stack-sm">' +
              '<div class="row-between"><span class="badge badge-amber">' + ds.seconds + ' Sek.</span><button class="icon-btn sm" data-ds-play="' + ds.id + '">' + ui.icon('volume') + '</button></div>' +
              '<h3>' + ui.esc(ds.title) + '</h3>' +
              '<div class="small">' + ui.esc(ds.prompt) + '</div>' +
              '<div class="xs muted">' + ui.esc(ds.promptEn) + '</div>' +
              '<div class="vocab-pills">' + (ds.keywords || []).map(function (k) { return '<span class="vocab-pill">' + ui.esc(k) + '</span>'; }).join('') + '</div>' +
              '<div class="card-soft xs secondary">' + ui.esc(ds.sample) + '</div>' +
            '</div>';
          }).join('') +
        '</div>';
    } else {
      body =
        '<div class="grid-2">' +
          (sk.pronunciationDrills || []).map(function (pd) {
            return '<div class="card stack-sm">' +
              '<div class="row-between"><span class="badge badge-cyan">' + ui.esc(pd.focus) + '</span><button class="btn sm" data-pd-play="' + pd.id + '">' + ui.icon('volume') + ' Anhören</button></div>' +
              '<p class="small secondary">' + ui.esc(pd.tip) + '</p>' +
              '<div class="vocab-pills">' + (pd.words || []).map(function (w) { return '<button class="chip" data-pd-word="' + ui.esc(w) + '">' + ui.esc(w) + '</button>'; }).join('') + '</div>' +
              '<div class="answer-box" style="padding:10px 12px;"><div class="small" style="font-weight:600;">' + ui.esc(pd.sentence) + '</div><div class="xs muted">' + ui.esc(pd.en) + '</div></div>' +
            '</div>';
          }).join('') +
        '</div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Speaking & Interview Training</h2><p>Freies Sprechen mit Timer & Aufnahme, echte Mock-Interviews, Rollenspiele, Tagesimpulse und Aussprache-Drills.</p></div>' +
        '<div class="tabs">' +
          '<button class="tab-btn ' + (spState.tab === 'trainer' ? 'active' : '') + '" data-sptab="trainer">Zufallstrainer</button>' +
          '<button class="tab-btn ' + (spState.tab === 'mock' ? 'active' : '') + '" data-sptab="mock">Simulation</button>' +
          '<button class="tab-btn ' + (spState.tab === 'roleplay' ? 'active' : '') + '" data-sptab="roleplay">Rollenspiele</button>' +
          '<button class="tab-btn ' + (spState.tab === 'daily' ? 'active' : '') + '" data-sptab="daily">Tages-Prompts</button>' +
          '<button class="tab-btn ' + (spState.tab === 'pron' ? 'active' : '') + '" data-sptab="pron">Aussprache</button>' +
        '</div>' +
      '</div>' + body;

    root.querySelectorAll('[data-sptab]').forEach(function (b) { b.addEventListener('click', function () { stopTimer(); spState.tab = b.getAttribute('data-sptab'); renderSpeaking(root); }); });

    // Trainer events
    var poolEl = root.querySelector('#sp-pool');
    if (poolEl) poolEl.addEventListener('change', function (e) { spState.pool = e.target.value; spState.curQ = pickRandomQ(); spState.showModel = false; renderSpeaking(root); });
    var nq = root.querySelector('#sp-new-q'); if (nq) nq.addEventListener('click', function () { spState.curQ = pickRandomQ(); spState.showModel = false; renderSpeaking(root); });
    var pq = root.querySelector('#sp-play-q'); if (pq && spState.curQ) pq.addEventListener('click', function () { Audio().speak(spState.curQ.q, { label: 'Frage' }); });
    var tm = root.querySelector('#sp-toggle-model'); if (tm) tm.addEventListener('click', function () { spState.showModel = !spState.showModel; renderSpeaking(root); });
    root.querySelectorAll('[data-sp-sec]').forEach(function (b) { b.addEventListener('click', function () { stopTimer(); spState.timerSec = +b.getAttribute('data-sp-sec'); spState.remaining = spState.timerSec; renderSpeaking(root); }); });
    var ts = root.querySelector('#sp-timer-start'), tr = root.querySelector('#sp-timer-reset');
    if (ts) ts.addEventListener('click', function () {
      if (spState.timerId) { stopTimer(); renderSpeaking(root); return; }
      if (spState.remaining <= 0) spState.remaining = spState.timerSec;
      spState.timerId = setInterval(function () {
        spState.remaining--;
        var el = document.getElementById('sp-timer');
        if (el) el.textContent = formatSec(Math.max(0, spState.remaining));
        if (spState.remaining <= 0) { stopTimer(); ui.toast('Zeit abgelaufen! Gut gesprochen!', 'ok'); renderSpeaking(root); }
      }, 1000);
      renderSpeaking(root);
    });
    if (tr) tr.addEventListener('click', function () { stopTimer(); spState.remaining = spState.timerSec; renderSpeaking(root); });
    var rb = root.querySelector('#sp-rec-btn');
    if (rb) rb.addEventListener('click', function () {
      if (Audio().isRecording()) {
        Audio().stopRecording(false).then(function (res) { if (res) { spState.recUrl = res.url; spState.recDur = res.durationSec; } renderSpeaking(root); });
      } else {
        Audio().startRecording().then(function () { renderSpeaking(root); }).catch(function (err) { ui.toast(err.message || 'Mikrofon nicht verfügbar.', 'err'); });
      }
    });
    var cb = root.querySelector('#sp-complete-btn');
    if (cb) cb.addEventListener('click', function () {
      Store().getState().speakingSessions = (Store().getState().speakingSessions || 0) + 1;
      if (spState.curQ) Store().getState().practiced[spState.curQ.id] = true;
      Store().addXp(15, 'Sprechrunde erledigt!', 'speaking');
      spState.curQ = pickRandomQ(); spState.showModel = false; renderSpeaking(root);
    });

    // Mock events
    root.querySelectorAll('[data-start-mock]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-start-mock').split(':');
        var kind = parts[0], count = +parts[1];
        var d = Data();
        var pool = kind === 'employer' ? (d.employerQuestions || []) : (kind === 'school' ? (d.schoolQuestions || []) : (d.employerQuestions || []).concat(d.schoolQuestions || []));
        var qs = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, count);
        spState.mock = { label: kind === 'employer' ? 'Arbeitgeber-Interview' : (kind === 'school' ? 'Pflegeschule-Interview' : 'Intensiv-Mix'), questions: qs, idx: 0, scores: [], reveal: false, done: false };
        renderSpeaking(root);
      });
    });
    var mkc = root.querySelector('#mk-cancel'); if (mkc) mkc.addEventListener('click', function () { spState.mock = null; renderSpeaking(root); });
    var mkr = root.querySelector('#mk-reset'); if (mkr) mkr.addEventListener('click', function () { spState.mock = null; renderSpeaking(root); });
    var mks = root.querySelector('#mk-speak'); if (mks) mks.addEventListener('click', function () { Audio().speak(spState.mock.questions[spState.mock.idx].q, { label: 'Mock-Frage' }); });
    var mkv = root.querySelector('#mk-reveal'); if (mkv) mkv.addEventListener('click', function () { spState.mock.reveal = !spState.mock.reveal; renderSpeaking(root); });
    root.querySelectorAll('[data-mk-score]').forEach(function (b) {
      b.addEventListener('click', function () {
        spState.mock.scores.push(+b.getAttribute('data-mk-score'));
        if (spState.mock.idx + 1 >= spState.mock.questions.length) {
          spState.mock.done = true;
          var sum = spState.mock.scores.reduce(function (a, c) { return a + c; }, 0);
          var avg = (sum / spState.mock.questions.length).toFixed(1);
          Store().getState().mockHistory.unshift({ date: Store().todayStr(), mode: spState.mock.label, count: spState.mock.questions.length, avgScore: avg });
          Store().addXp(50, 'Mock-Interview abgeschlossen!', 'speaking');
          ui.celebrate();
        } else {
          spState.mock.idx++;
          spState.mock.reveal = false;
        }
        renderSpeaking(root);
      });
    });

    // Roleplay events
    root.querySelectorAll('[data-rp-open]').forEach(function (b) { b.addEventListener('click', function () { spState.activeRp = b.getAttribute('data-rp-open'); spState.rpTurn = 0; spState.rpReveal = false; renderSpeaking(root); }); });
    var rpb = root.querySelector('#rp-back'); if (rpb) rpb.addEventListener('click', function () { spState.activeRp = null; renderSpeaking(root); });
    var rpp = root.querySelector('#rp-play'); if (rpp) rpp.addEventListener('click', function () { var r = (sk.roleplays || []).find(function (x) { return x.id === spState.activeRp; }); if (r) Audio().speak(r.turns[spState.rpTurn].de, { label: r.turns[spState.rpTurn].role }); });
    var rprv = root.querySelector('#rp-reveal'); if (rprv) rprv.addEventListener('click', function () { spState.rpReveal = !spState.rpReveal; renderSpeaking(root); });
    var rppm = root.querySelector('#rp-play-model'); if (rppm) rppm.addEventListener('click', function () { var r = (sk.roleplays || []).find(function (x) { return x.id === spState.activeRp; }); if (r) Audio().speak(r.turns[spState.rpTurn].modelAnswer, { label: 'Beispielantwort' }); });
    var rpn = root.querySelector('#rp-next'); if (rpn) rpn.addEventListener('click', function () { spState.rpTurn++; spState.rpReveal = false; renderSpeaking(root); });
    var rpf = root.querySelector('#rp-finish'); if (rpf) rpf.addEventListener('click', function () { Store().toggleMap('roleplayDone', spState.activeRp, 30, 'Rollenspiel abgeschlossen!', 'speaking'); spState.activeRp = null; ui.celebrate(); renderSpeaking(root); });

    // Daily & Pron events
    root.querySelectorAll('[data-ds-play]').forEach(function (b) { b.addEventListener('click', function () { var ds = (sk.dailySpeaking || []).find(function (x) { return x.id === b.getAttribute('data-ds-play'); }); if (ds) Audio().speak(ds.sample, { label: ds.title }); }); });
    root.querySelectorAll('[data-pd-play]').forEach(function (b) { b.addEventListener('click', function () { var pd = (sk.pronunciationDrills || []).find(function (x) { return x.id === b.getAttribute('data-pd-play'); }); if (pd) Audio().speak(pd.words.join(', ') + '. ' + pd.sentence, { rate: 0.85, label: pd.focus }); }); });
    root.querySelectorAll('[data-pd-word]').forEach(function (b) { b.addEventListener('click', function () { Audio().speak(b.getAttribute('data-pd-word'), { rate: 0.8, label: 'Aussprache' }); }); });
  }

  function formatSec(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  /* ===================================================================
     8. LISTENING PRACTICE (Multi-speaker dialogues)
     =================================================================== */
  function renderListening(root) {
    var ui = UI(), list = (Data().skills && Data().skills.listening) || [], st = Store().getState();
    var cats = ['all'];
    list.forEach(function (x) { if (cats.indexOf(x.cat) === -1) cats.push(x.cat); });
    var active = list.find(function (x) { return x.id === lsState.activeId; });

    if (active) {
      var done = !!st.completedListening[active.id];
      root.innerHTML =
        '<div class="row-between" style="margin-bottom:16px;">' +
          '<button class="btn sm" id="ls-back">← Alle Dialoge</button>' +
          '<div class="row">' +
            '<button class="btn sm btn-primary" id="ls-play-all">' + ui.icon('play') + ' Dialog abspielen</button>' +
            '<button class="btn sm" id="ls-play-slow">0.8x</button>' +
            '<button class="btn sm" id="ls-shadow">' + ui.icon('repeat') + ' Shadowing</button>' +
            '<button class="btn sm ' + (done ? 'btn-emerald' : '') + '" id="ls-done">' + ui.icon('check') + (done ? ' Erledigt' : ' Abschließen (+25 XP)') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="card stack">' +
          '<div><div class="row" style="gap:6px;"><span class="badge badge-violet">' + ui.esc(active.cat) + '</span><span class="badge badge-cyan">' + ui.esc(active.level) + '</span><span class="badge">' + ui.esc(active.durationLabel) + '</span></div><h2 style="margin-top:6px;">' + ui.esc(active.title) + '</h2><p class="small muted">' + ui.esc(active.context) + '</p></div>' +
          '<div class="row">' +
            '<button class="chip ' + (lsState.showTranscript ? 'active' : '') + '" id="ls-toggle-tr">Transkript ' + (lsState.showTranscript ? 'an' : 'aus') + '</button>' +
            '<button class="chip ' + (lsState.showEn ? 'active' : '') + '" id="ls-toggle-en">Englisch ' + (lsState.showEn ? 'an' : 'aus') + '</button>' +
          '</div>' +
          (lsState.showTranscript ? (
            '<div class="stack-sm">' +
              active.lines.map(function (ln, idx) {
                var sp = active.speakers[ln.speakerIdx] || active.speakers[0];
                return '<div class="dialogue-line ' + (idx === lsState.activeLine ? 'active-line' : '') + '" data-ls-line="' + idx + '">' +
                  '<div class="speaker-avatar ' + (ln.speakerIdx === 1 ? 'alt' : (ln.speakerIdx === 2 ? 'alt2' : '')) + '">' + ui.esc(sp.avatar || sp.name.slice(0, 2).toUpperCase()) + '</div>' +
                  '<div style="flex:1;"><div class="xs muted" style="font-weight:700;">' + ui.esc(sp.name) + ' · ' + ui.esc(sp.role) + '</div><div style="margin-top:2px;">' + ui.esc(ln.de) + '</div>' + (lsState.showEn ? '<div class="xs muted" style="margin-top:3px;font-style:italic;">' + ui.esc(ln.en) + '</div>' : '') + '</div>' +
                  '<button class="icon-btn sm" data-ls-play-line="' + idx + '">' + ui.icon('volume') + '</button>' +
                '</div>';
              }).join('') +
            '</div>'
          ) : '<div class="card-soft empty-hint">Transkript ist ausgeblendet – hör zuerst genau zu und beantworte dann die Fragen!</div>') +
          '<div class="vocab-pills">' + (active.vocab || []).map(function (v) { return '<span class="vocab-pill"><strong>' + ui.esc(v.term) + '</strong> · ' + ui.esc(v.en) + '</span>'; }).join('') + '</div>' +
          '<div class="card-soft stack">' +
            '<h3>Hörverstehen (B2-Check)</h3>' +
            (active.questions || []).map(function (q, qi) {
              var picked = lsState.answers[active.id + ':' + qi];
              return '<div class="stack-sm"><div style="font-weight:600;font-size:0.93rem;">' + (qi + 1) + '. ' + ui.esc(q.q) + '</div>' +
                q.options.map(function (opt, oi) {
                  var cls = picked !== undefined ? (oi === q.answer ? 'correct' : (oi === picked ? 'wrong' : '')) : '';
                  return '<button class="quiz-opt ' + cls + '" data-ls-qi="' + qi + '" data-ls-oi="' + oi + '" ' + (picked !== undefined ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + oi) + '</span><span>' + ui.esc(opt) + '</span></button>';
                }).join('') +
                (picked !== undefined ? '<div class="xs secondary">' + ui.esc(q.explain) + '</div>' : '') +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';

      function playDialogue(rateMult) {
        var seq = active.lines.map(function (ln, idx) {
          var sp = active.speakers[ln.speakerIdx] || active.speakers[0];
          return { text: ln.de, pitch: sp.pitch || 1, rate: (sp.rate || 0.94) * (rateMult || 1), voiceOffset: ln.speakerIdx, pauseMs: 420, label: sp.name + ' (' + (idx + 1) + '/' + active.lines.length + ')' };
        });
        Audio().playSequence(seq, {
          onItemStart: function (idx) {
            lsState.activeLine = idx;
            root.querySelectorAll('[data-ls-line]').forEach(function (el) { el.classList.toggle('active-line', +el.getAttribute('data-ls-line') === idx); });
          },
          onComplete: function () { lsState.activeLine = -1; root.querySelectorAll('[data-ls-line]').forEach(function (el) { el.classList.remove('active-line'); }); }
        });
      }
      root.querySelector('#ls-back').addEventListener('click', function () { Audio().stop(); lsState.activeId = null; renderListening(root); });
      root.querySelector('#ls-play-all').addEventListener('click', function () { playDialogue(1); });
      root.querySelector('#ls-play-slow').addEventListener('click', function () { playDialogue(0.8); });
      root.querySelector('#ls-shadow').addEventListener('click', function () { window.PflegeViewsCore.jumpShadowing(active.lines.map(function (l) { return l.de; }).join(' '), active.title); });
      root.querySelector('#ls-done').addEventListener('click', function () { Store().toggleMap('completedListening', active.id, 25, 'Hörtraining abgeschlossen!'); renderListening(root); });
      root.querySelector('#ls-toggle-tr').addEventListener('click', function () { lsState.showTranscript = !lsState.showTranscript; renderListening(root); });
      root.querySelector('#ls-toggle-en').addEventListener('click', function () { lsState.showEn = !lsState.showEn; renderListening(root); });
      root.querySelectorAll('[data-ls-play-line]').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = +b.getAttribute('data-ls-play-line'), ln = active.lines[idx], sp = active.speakers[ln.speakerIdx] || active.speakers[0];
          Audio().speak(ln.de, { pitch: sp.pitch || 1, rate: sp.rate || 0.94, voiceOffset: ln.speakerIdx, label: sp.name });
        });
      });
      root.querySelectorAll('[data-ls-qi]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qi = +b.getAttribute('data-ls-qi'), oi = +b.getAttribute('data-ls-oi');
          lsState.answers[active.id + ':' + qi] = oi;
          if (oi === active.questions[qi].answer) Store().addXp(10, 'Hörfrage richtig!');
          renderListening(root);
        });
      });
      return;
    }

    var filt = lsState.cat === 'all' ? list : list.filter(function (x) { return x.cat === lsState.cat; });
    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Listening Practice</h2><p>Authentische Mehrsprecher-Dialoge aus Bewerbungsgespräch, Krankenhaus, Pflegeheim & Übergabe – mit Transkript, Tempo-Wahl & B2-Verständnisfragen.</p></div>' +
        '<span class="badge badge-emerald">' + Object.keys(st.completedListening).length + ' / ' + list.length + ' erledigt</span>' +
      '</div>' +
      '<div class="chips-scroll" style="margin-bottom:16px;">' +
        cats.map(function (c) { return '<button class="chip ' + (lsState.cat === c ? 'active' : '') + '" data-ls-cat="' + ui.esc(c) + '">' + (c === 'all' ? 'Alle (' + list.length + ')' : ui.esc(c)) + '</button>'; }).join('') +
      '</div>' +
      '<div class="grid-auto">' +
        filt.map(function (it) {
          var done = !!st.completedListening[it.id];
          return '<button class="card interactive" data-ls-open="' + it.id + '" style="text-align:left;display:flex;flex-direction:column;gap:8px;">' +
            '<div class="row-between" style="width:100%;"><span class="badge badge-violet">' + ui.esc(it.cat) + '</span>' + (done ? '<span class="badge badge-emerald">Erledigt</span>' : '<span class="badge">' + ui.esc(it.durationLabel) + '</span>') + '</div>' +
            '<h3 style="font-size:1.05rem;">' + ui.esc(it.title) + '</h3>' +
            '<p class="small muted">' + ui.esc(it.context) + '</p>' +
          '</button>';
        }).join('') +
      '</div>';
    root.querySelectorAll('[data-ls-cat]').forEach(function (b) { b.addEventListener('click', function () { lsState.cat = b.getAttribute('data-ls-cat'); renderListening(root); }); });
    root.querySelectorAll('[data-ls-open]').forEach(function (b) { b.addEventListener('click', function () { lsState.activeId = b.getAttribute('data-ls-open'); renderListening(root); }); });
  }

  /* ===================================================================
     9. READING PRACTICE
     =================================================================== */
  function renderReading(root) {
    var ui = UI(), list = (Data().skills && Data().skills.reading) || [], st = Store().getState();
    var active = list.find(function (x) { return x.id === rdState.activeId; });

    if (active) {
      var done = !!st.completedReading[active.id];
      root.innerHTML =
        '<div class="row-between" style="margin-bottom:16px;">' +
          '<button class="btn sm" id="rd-back">← Alle Texte</button>' +
          '<div class="row">' +
            '<button class="btn sm" id="rd-listen">' + ui.icon('volume') + ' Text vorlesen</button>' +
            '<button class="btn sm ' + (done ? 'btn-emerald' : 'btn-primary') + '" id="rd-done">' + ui.icon('check') + (done ? ' Gelesen' : ' Abschließen (+25 XP)') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="split-reading">' +
          '<article class="card stack">' +
            '<div><div class="row"><span class="badge badge-cyan">' + ui.esc(active.cat) + '</span><span class="badge">' + ui.esc(active.level) + ' · ' + active.readMin + ' Min</span></div><h2 style="margin-top:8px;">' + ui.esc(active.title) + '</h2><div class="xs muted" style="margin-top:4px;">' + ui.esc(active.sourceNote) + '</div></div>' +
            '<div class="reading-paper" id="rd-paper">' + (active.paragraphs || []).map(function (p) { return '<p>' + (window.KlangLexikon ? window.KlangLexikon.tokenizeSentenceHtml(p) : ui.esc(p)) + '</p>'; }).join('') + '</div>' +
            ((active.takeaways && active.takeaways.length) ? '<div class="tip-box"><span><strong>Kernaussagen:</strong> ' + active.takeaways.map(ui.esc).join(' · ') + '</span></div>' : '') +
          '</article>' +
          '<div class="stack">' +
            '<div class="card stack-sm">' +
              '<div class="row-between"><h3>Wortschatz-Hilfe</h3><button class="chip ' + (rdState.showGlossary ? 'active' : '') + '" id="rd-glos-t">' + (rdState.showGlossary ? 'Ausblenden' : 'Zeigen') + '</button></div>' +
              (rdState.showGlossary ? (active.glossary || []).map(function (g) { return '<div class="small"><strong>' + ui.esc(g.term) + '</strong> – <span class="muted">' + ui.esc(g.en) + '</span></div>'; }).join('') : '<div class="xs muted">Zuerst ohne Hilfe lesen – danach vergleichen!</div>') +
            '</div>' +
            '<div class="card stack">' +
              '<h3>Leseverstehen</h3>' +
              (active.questions || []).map(function (q, qi) {
                var picked = rdState.answers[active.id + ':' + qi];
                return '<div class="stack-sm"><div style="font-weight:600;font-size:0.9rem;">' + (qi + 1) + '. ' + ui.esc(q.q) + '</div>' +
                  q.options.map(function (opt, oi) {
                    var cls = picked !== undefined ? (oi === q.answer ? 'correct' : (oi === picked ? 'wrong' : '')) : '';
                    return '<button class="quiz-opt ' + cls + '" data-rd-qi="' + qi + '" data-rd-oi="' + oi + '" ' + (picked !== undefined ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + oi) + '</span><span>' + ui.esc(opt) + '</span></button>';
                  }).join('') +
                  (picked !== undefined ? '<div class="xs secondary">' + ui.esc(q.explain) + '</div>' : '') +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';

      if (window.KlangLexikon) window.KlangLexikon.bindClickableWords(root.querySelector('#rd-paper'));
      root.querySelector('#rd-back').addEventListener('click', function () { Audio().stop(); if (window.KlangLexikon) window.KlangLexikon.closePopup(); rdState.activeId = null; renderReading(root); });
      root.querySelector('#rd-listen').addEventListener('click', function () { Audio().speak(active.paragraphs.join(' '), { label: active.title }); });
      root.querySelector('#rd-done').addEventListener('click', function () { Store().toggleMap('completedReading', active.id, 25, 'Lesetext abgeschlossen!'); renderReading(root); });
      root.querySelector('#rd-glos-t').addEventListener('click', function () { rdState.showGlossary = !rdState.showGlossary; renderReading(root); });
      root.querySelectorAll('[data-rd-qi]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qi = +b.getAttribute('data-rd-qi'), oi = +b.getAttribute('data-rd-oi');
          rdState.answers[active.id + ':' + qi] = oi;
          if (oi === active.questions[qi].answer) Store().addXp(10, 'Lesefrage richtig!');
          renderReading(root);
        });
      });
      return;
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Reading Practice</h2><p>Pflegeartikel, Krankenhaus vs. Pflegeheim, Muster-Ausbildungsvertrag, Stellenanzeige, Pflegeschul-Infos & formelle E-Mails mit B2-Fragen.</p></div>' +
        '<span class="badge badge-emerald">' + Object.keys(st.completedReading).length + ' / ' + list.length + ' gelesen</span>' +
      '</div>' +
      '<div class="grid-auto">' +
        list.map(function (it) {
          var done = !!st.completedReading[it.id];
          return '<button class="card interactive" data-rd-open="' + it.id + '" style="text-align:left;display:flex;flex-direction:column;gap:8px;">' +
            '<div class="row-between" style="width:100%;"><span class="badge badge-cyan">' + ui.esc(it.cat) + '</span>' + (done ? '<span class="badge badge-emerald">Gelesen</span>' : '<span class="badge">' + it.readMin + ' Min</span>') + '</div>' +
            '<h3 style="font-size:1.05rem;">' + ui.esc(it.title) + '</h3>' +
            '<p class="xs muted">' + ui.esc(it.sourceNote) + '</p>' +
          '</button>';
        }).join('') +
      '</div>';
    root.querySelectorAll('[data-rd-open]').forEach(function (b) { b.addEventListener('click', function () { rdState.activeId = b.getAttribute('data-rd-open'); renderReading(root); }); });
  }

  /* ===================================================================
     10. WRITING PRACTICE (Live editor + automated German checks)
     =================================================================== */
  function renderWriting(root) {
    var ui = UI(), list = (Data().skills && Data().skills.writing) || [], st = Store().getState();
    var active = list.find(function (x) { return x.id === wrState.activeId; });

    if (active) {
      var draft = st.writingDrafts[active.id] || '';
      var wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
      var done = !!st.completedWriting[active.id];

      root.innerHTML =
        '<div class="row-between" style="margin-bottom:16px;">' +
          '<button class="btn sm" id="wr-back">← Alle Schreibaufgaben</button>' +
          '<div class="row">' +
            '<span class="badge mono">' + wordCount + ' Wörter</span>' +
            '<button class="btn sm ' + (done ? 'btn-emerald' : 'btn-primary') + '" id="wr-done">' + ui.icon('check') + (done ? ' Abgeschlossen' : ' Fertig (+30 XP)') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2" style="align-items:start;">' +
          '<div class="card stack">' +
            '<div><span class="badge badge-emerald">' + ui.esc(active.cat) + ' · ' + ui.esc(active.level) + '</span><h2 style="margin-top:6px;">' + ui.esc(active.title) + '</h2><p class="small secondary" style="margin-top:4px;">' + ui.esc(active.scenario) + '</p></div>' +
            '<div class="card-soft xs"><strong>Pflichtpunkte:</strong><ul style="margin:6px 0 0;padding-left:18px;">' + active.requiredPoints.map(function (p) { return '<li>' + ui.esc(p) + '</li>'; }).join('') + '</ul></div>' +
            '<div><div class="xs muted" style="font-weight:700;margin-bottom:6px;">Nützliche Redemittel (anklicken zum Einfügen)</div><div class="chips-scroll">' +
              (active.phrases || []).map(function (ph, i) { return '<button class="chip" data-wr-ins="' + i + '" title="' + ui.esc(ph.en) + '">+ ' + ui.esc(ph.de) + '</button>'; }).join('') +
            '</div></div>' +
            '<textarea class="textarea" id="wr-draft" style="min-height:220px;" placeholder="Schreibe deinen Text hier auf Deutsch… (wird automatisch gespeichert)">' + ui.esc(draft) + '</textarea>' +
            '<div class="row">' +
              '<button class="btn btn-primary sm" id="wr-check-btn">' + ui.icon('sparkles') + ' Text automatisch prüfen</button>' +
              '<button class="btn sm" id="wr-model-btn">' + (wrState.showModel ? 'Musterantwort verbergen' : 'Musterantwort vergleichen') + '</button>' +
            '</div>' +
            (wrState.checkResults ? (
              '<div class="card-soft stack-sm">' +
                '<strong class="small">Automatisches Check-Feedback</strong>' +
                wrState.checkResults.map(function (r) {
                  return '<div class="xs" style="color:var(--' + (r.ok ? 'emerald' : 'amber') + ');">' + (r.ok ? '✓ ' : '• ') + '<strong>' + ui.esc(r.label) + '</strong>' + (r.ok ? '' : ' – ' + ui.esc(r.tip)) + '</div>';
                }).join('') +
              '</div>'
            ) : '') +
          '</div>' +
          '<div class="stack">' +
            (wrState.showModel ? (
              '<div class="card stack">' +
                '<div class="row-between"><h3>Musterlösung</h3><div class="tabs"><button class="tab-btn ' + (wrState.showLevel === 'b1' ? 'active' : '') + '" data-wr-lvl="b1">B1</button><button class="tab-btn ' + (wrState.showLevel === 'b2' ? 'active' : '') + '" data-wr-lvl="b2">B2+</button></div></div>' +
                '<div class="answer-box" style="white-space:pre-line;font-size:0.9rem;line-height:1.68;">' + ui.esc(wrState.showLevel === 'b1' ? active.modelB1 : active.modelB2) + '</div>' +
                '<button class="btn sm" id="wr-play-model">' + ui.icon('volume') + ' Musterlösung anhören</button>' +
              '</div>'
            ) : '<div class="card empty-hint">Schreibe zuerst deinen eigenen Entwurf links und klicke danach auf „Musterantwort vergleichen“.</div>') +
            '<div class="card stack-sm">' +
              '<h3>Typische Fehler vermeiden</h3>' +
              (active.mistakes || []).map(function (mk) {
                return '<div class="card-soft small"><div style="text-decoration:line-through;color:var(--rose);">' + ui.esc(mk.wrong) + '</div><div style="color:var(--emerald);font-weight:600;margin-top:2px;">→ ' + ui.esc(mk.right) + '</div><div class="xs muted" style="margin-top:3px;">' + ui.esc(mk.reason) + '</div></div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';

      var ta = root.querySelector('#wr-draft');
      ta.addEventListener('input', function () {
        st.writingDrafts[active.id] = ta.value;
        Store().save();
      });
      root.querySelector('#wr-back').addEventListener('click', function () { wrState.activeId = null; wrState.checkResults = null; wrState.showModel = false; renderWriting(root); });
      root.querySelector('#wr-done').addEventListener('click', function () { Store().toggleMap('completedWriting', active.id, 30, 'Schreibaufgabe abgeschlossen!'); renderWriting(root); });
      root.querySelectorAll('[data-wr-ins]').forEach(function (b) {
        b.addEventListener('click', function () {
          var ph = active.phrases[+b.getAttribute('data-wr-ins')];
          if (!ph) return;
          ta.value = (ta.value ? ta.value + ' ' : '') + ph.de;
          st.writingDrafts[active.id] = ta.value;
          Store().save();
          ta.focus();
        });
      });
      root.querySelector('#wr-check-btn').addEventListener('click', function () {
        var text = ta.value;
        wrState.checkResults = (active.checks || []).map(function (c) {
          var ok = false;
          try { ok = new RegExp(c.pattern, 'i').test(text); } catch (e) { ok = text.toLowerCase().indexOf(c.pattern.toLowerCase()) !== -1; }
          return { label: c.label, ok: ok, tip: c.tip };
        });
        renderWriting(root);
      });
      root.querySelector('#wr-model-btn').addEventListener('click', function () { wrState.showModel = !wrState.showModel; renderWriting(root); });
      root.querySelectorAll('[data-wr-lvl]').forEach(function (b) { b.addEventListener('click', function () { wrState.showLevel = b.getAttribute('data-wr-lvl'); renderWriting(root); }); });
      var pm = root.querySelector('#wr-play-model'); if (pm) pm.addEventListener('click', function () { Audio().speak(wrState.showLevel === 'b1' ? active.modelB1 : active.modelB2, { label: active.title }); });
      return;
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Writing Practice</h2><p>Praxisnahe Schreibübungen für Bewerbung, Motivationsschreiben, Krankmeldung, E-Mails, Pflegeschule & Dokumentation – mit Live-Check und Musterlösungen.</p></div>' +
        '<span class="badge badge-emerald">' + Object.keys(st.completedWriting).length + ' / ' + list.length + ' erledigt</span>' +
      '</div>' +
      '<div class="grid-auto">' +
        list.map(function (it) {
          var done = !!st.completedWriting[it.id];
          var hasDraft = !!(st.writingDrafts[it.id] && st.writingDrafts[it.id].trim());
          return '<button class="card interactive" data-wr-open="' + it.id + '" style="text-align:left;display:flex;flex-direction:column;gap:8px;">' +
            '<div class="row-between" style="width:100%;"><span class="badge badge-emerald">' + ui.esc(it.cat) + '</span>' + (done ? '<span class="badge badge-emerald">Erledigt</span>' : (hasDraft ? '<span class="badge badge-amber">Entwurf</span>' : '<span class="badge">' + ui.esc(it.level) + '</span>')) + '</div>' +
            '<h3 style="font-size:1.05rem;">' + ui.esc(it.title) + '</h3>' +
            '<p class="small muted">' + ui.esc(it.scenario) + '</p>' +
          '</button>';
        }).join('') +
      '</div>';
    root.querySelectorAll('[data-wr-open]').forEach(function (b) { b.addEventListener('click', function () { wrState.activeId = b.getAttribute('data-wr-open'); wrState.checkResults = null; wrState.showModel = false; renderWriting(root); }); });
  }

  window.PflegeViewsSkills = {
    renderSpeaking: renderSpeaking,
    renderListening: renderListening,
    renderReading: renderReading,
    renderWriting: renderWriting,
    stopTimers: stopTimer
  };
})();
