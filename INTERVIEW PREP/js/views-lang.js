/* =====================================================================
   KLANG – Language Views: Vocabulary, Sentences, Grammar, Shadowing Studio
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Audio = function () { return window.PflegeAudio; };
  var Data = function () { return window.PflegeData || {}; };

  var vocabState = { catId: 'all', article: 'all', search: '', mode: 'grid', page: 1, fcIdx: 0, fcFlipped: false, fcOrder: [], quiz: null };
  var sentState = { catId: 'all', tag: 'all', level: 'all', search: '', onlyFav: false, page: 1 };
  var gramState = { tab: 'topics', activeTopic: 'gr-01', vvKind: 'all', vvSearch: '', answers: {} };
  var shadowState = {
    sourceType: 'custom',
    text: 'Ich möchte die Ausbildung zur Pflegefachfrau machen, weil ich gern mit Menschen arbeite und mich fachlich weiterentwickeln möchte. Besonders wichtig sind mir Geduld, Teamarbeit und ein respektvoller Umgang mit den Patienten.',
    label: 'Beispiel: Motivation',
    rate: 0.9,
    gapSec: 2.5,
    repeats: 1,
    activeChunk: -1,
    phase: 'idle', // 'idle' | 'listen' | 'repeat'
    recUrl: null,
    recDur: 0
  };

  /* ===================================================================
     5. MEDICAL & NURSING VOCABULARY
     =================================================================== */
  function renderVocabulary(root) {
    var ui = UI(), all = Data().vocabulary || [], st = Store().getState();
    var cats = [], seen = {};
    all.forEach(function (v) {
      if (!seen[v.catId]) { seen[v.catId] = { id: v.catId, name: v.cat, count: 0 }; cats.push(seen[v.catId]); }
      seen[v.catId].count++;
    });

    var q = vocabState.search.trim().toLowerCase();
    var filtered = all.filter(function (v) {
      if (vocabState.catId !== 'all' && v.catId !== vocabState.catId) return false;
      if (vocabState.article !== 'all' && (v.article || 'none') !== vocabState.article) return false;
      if (q) {
        var hay = (v.de + ' ' + v.plural + ' ' + v.en + ' ' + v.example + ' ' + (v.verbs || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var masteredCount = all.filter(function (v) { return !!st.masteredVocab[v.id]; }).length;
    var perPage = 24;
    var totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (vocabState.page > totalPages) vocabState.page = totalPages;
    var slice = filtered.slice((vocabState.page - 1) * perPage, vocabState.page * perPage);

    var bodyHtml = '';
    if (vocabState.mode === 'flash') {
      if (!filtered.length) {
        bodyHtml = '<div class="card empty-hint">Keine Vokabeln für diesen Filter.</div>';
      } else {
        var idx = vocabState.fcIdx % filtered.length;
        if (idx < 0) idx = 0;
        var card = filtered[idx];
        var done = !!st.masteredVocab[card.id];
        bodyHtml =
          '<div class="stack" style="align-items:center;">' +
            '<div class="small muted mono">Karte ' + (idx + 1) + ' von ' + filtered.length + ' · Tippen zum Umdrehen</div>' +
            '<div class="flashcard-stage" style="width:100%;">' +
              '<div class="flashcard ' + (vocabState.fcFlipped ? 'flipped' : '') + '" id="fc-card">' +
                '<div class="fc-face">' +
                  '<span class="badge">' + ui.esc(card.cat) + '</span>' +
                  '<div class="fc-word">' + ui.articleSpan(card.de) + '</div>' +
                  '<div class="small muted">Plural: ' + ui.esc(card.plural || '—') + '</div>' +
                  '<div class="xs muted" style="margin-top:16px;">Zum Aufdecken klicken</div>' +
                '</div>' +
                '<div class="fc-face fc-back">' +
                  '<span class="badge badge-emerald">' + ui.esc(card.en) + '</span>' +
                  '<div class="fc-word" style="font-size:1.35rem;">' + ui.esc(card.example) + '</div>' +
                  '<div class="small secondary">' + ui.esc(card.exampleEn) + '</div>' +
                  '<div class="vocab-pills" style="justify-content:center;margin-top:12px;">' +
                    (card.verbs || []).map(function (vb) { return '<span class="vocab-pill">' + ui.esc(vb) + '</span>'; }).join('') +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="row">' +
              '<button class="btn sm" id="fc-prev">← Zurück</button>' +
              '<button class="btn sm" id="fc-speak">' + ui.icon('volume') + ' Anhören</button>' +
              '<button class="btn sm ' + (done ? 'btn-emerald' : 'btn-primary') + '" id="fc-master">' + ui.icon('check') + (done ? ' Gemeistert' : ' Ich kann das! (+5 XP)') + '</button>' +
              '<button class="btn sm" id="fc-next">Weiter →</button>' +
            '</div>' +
          '</div>';
      }
    } else if (vocabState.mode === 'quiz') {
      if (!vocabState.quiz || !vocabState.quiz.questions.length) {
        buildVocabQuiz(filtered.length >= 4 ? filtered : all);
      }
      var qz = vocabState.quiz;
      var cur = qz.questions[qz.idx];
      if (!cur) {
        bodyHtml =
          '<div class="card" style="text-align:center;padding:34px;">' +
            '<h3>Quiz beendet!</h3>' +
            '<div class="timer-display" style="margin:12px 0;">' + qz.score + ' / ' + qz.questions.length + '</div>' +
            '<button class="btn btn-primary" id="vq-restart">Neues Quiz starten</button>' +
          '</div>';
      } else {
        bodyHtml =
          '<div class="card stack" style="max-width:680px;margin:0 auto;">' +
            '<div class="row-between"><span class="badge badge-cyan">Frage ' + (qz.idx + 1) + ' / ' + qz.questions.length + '</span><span class="badge badge-emerald">Punkte: ' + qz.score + '</span></div>' +
            '<div style="text-align:center;padding:12px 0;"><div class="xs muted">Was bedeutet:</div><div style="font-family:var(--font-display);font-size:1.7rem;font-weight:700;margin:6px 0;">' + ui.articleSpan(cur.item.de) + '</div><button class="btn sm" id="vq-speak">' + ui.icon('volume') + ' Anhören</button></div>' +
            '<div class="stack-sm">' +
              cur.options.map(function (opt, i) {
                var cls = '';
                if (qz.picked !== null) {
                  if (i === cur.answer) cls = 'correct';
                  else if (i === qz.picked) cls = 'wrong';
                }
                return '<button class="quiz-opt ' + cls + '" data-vq-opt="' + i + '" ' + (qz.picked !== null ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + i) + '</span><span>' + ui.esc(opt) + '</span></button>';
              }).join('') +
            '</div>' +
            (qz.picked !== null ? '<div class="row-between"><span class="xs secondary">Beispiel: ' + ui.esc(cur.item.example) + '</span><button class="btn btn-primary sm" id="vq-next">Nächste Frage →</button></div>' : '') +
          '</div>';
      }
    } else if (vocabState.mode === 'table') {
      bodyHtml =
        '<div class="card" style="padding:0;overflow:hidden;"><div class="table-wrap" style="border:none;"><table class="data-table">' +
          '<thead><tr><th>Wort (mit Artikel)</th><th>Plural</th><th>Englisch</th><th>Beispiel & Wendungen</th><th></th></tr></thead><tbody>' +
          slice.map(function (v) {
            var done = !!st.masteredVocab[v.id];
            return '<tr>' +
              '<td style="font-weight:600;white-space:nowrap;">' + ui.articleSpan(v.de) + '<div class="xs muted">' + ui.esc(v.cat) + '</div></td>' +
              '<td class="small muted">' + ui.esc(v.plural) + '</td>' +
              '<td>' + ui.esc(v.en) + '</td>' +
              '<td class="small">' + ui.esc(v.example) + '<div class="xs muted" style="margin-top:3px;">' + (v.verbs || []).map(ui.esc).join(' · ') + '</div></td>' +
              '<td style="white-space:nowrap;"><button class="icon-btn sm" data-v-speak="' + v.id + '">' + ui.icon('volume') + '</button> <button class="icon-btn sm" data-v-done="' + v.id + '" style="' + (done ? 'color:var(--emerald);' : '') + '">' + ui.icon('check') + '</button></td>' +
            '</tr>';
          }).join('') +
        '</tbody></table></div></div>';
    } else {
      bodyHtml =
        '<div class="grid-auto">' +
          (slice.length ? slice.map(function (v) {
            var done = !!st.masteredVocab[v.id];
            var fav = Store().isBookmarked(v.id);
            return '<article class="card stack-sm" style="' + (done ? 'border-color:rgba(52,211,153,0.4);' : '') + '">' +
              '<div class="row-between">' +
                '<span class="badge">' + ui.esc(v.cat) + '</span>' +
                '<div class="row" style="gap:4px;">' +
                  '<button class="icon-btn sm" data-v-speak="' + v.id + '" title="Anhören">' + ui.icon('volume') + '</button>' +
                  '<button class="icon-btn sm" data-v-fav="' + v.id + '" style="' + (fav ? 'color:var(--amber);' : '') + '">' + ui.icon(fav ? 'bookmarkFill' : 'bookmark') + '</button>' +
                  '<button class="icon-btn sm" data-v-done="' + v.id + '" style="' + (done ? 'color:var(--emerald);' : '') + '">' + ui.icon('check') + '</button>' +
                '</div>' +
              '</div>' +
              '<div><div style="font-family:var(--font-display);font-size:1.18rem;font-weight:700;">' + ui.articleSpan(v.de) + '</div><div class="xs muted">Plural: ' + ui.esc(v.plural) + ' · <strong style="color:var(--text-secondary);">' + ui.esc(v.en) + '</strong></div></div>' +
              '<div class="card-soft small" style="padding:9px 11px;">' + ui.esc(v.example) + '<div class="xs muted" style="margin-top:2px;">' + ui.esc(v.exampleEn) + '</div></div>' +
              '<div class="vocab-pills">' + (v.verbs || []).map(function (vb) { return '<span class="vocab-pill">' + ui.esc(vb) + '</span>'; }).join('') + '</div>' +
            '</article>';
          }).join('') : '<div class="card empty-hint">Keine Treffer.</div>') +
        '</div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Medical & Nursing Vocabulary</h2><p>' + all.length + ' Fachbegriffe in 11 Kategorien mit Artikel (<span class="article-der">der</span> / <span class="article-die">die</span> / <span class="article-das">das</span>), Plural, Beispielsatz & Verbverbindungen.</p></div>' +
        '<div class="row">' +
          '<span class="badge badge-emerald">' + masteredCount + ' / ' + all.length + ' gemeistert</span>' +
          '<div class="tabs">' +
            '<button class="tab-btn ' + (vocabState.mode === 'grid' ? 'active' : '') + '" data-vmode="grid">Karten</button>' +
            '<button class="tab-btn ' + (vocabState.mode === 'table' ? 'active' : '') + '" data-vmode="table">Tabelle</button>' +
            '<button class="tab-btn ' + (vocabState.mode === 'flash' ? 'active' : '') + '" data-vmode="flash">Flashcards</button>' +
            '<button class="tab-btn ' + (vocabState.mode === 'quiz' ? 'active' : '') + '" data-vmode="quiz">Quiz</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card filter-bar">' +
        '<div class="filter-top">' +
          '<input class="input input-search" id="voc-search" type="search" value="' + ui.esc(vocabState.search) + '" placeholder="Deutsch, Englisch, Verb oder Beispiel suchen…" />' +
          '<select class="select" id="voc-article" aria-label="Artikel filter">' +
            '<option value="all"' + (vocabState.article === 'all' ? ' selected' : '') + '>Alle Artikel</option>' +
            '<option value="der"' + (vocabState.article === 'der' ? ' selected' : '') + '>der (maskulin)</option>' +
            '<option value="die"' + (vocabState.article === 'die' ? ' selected' : '') + '>die (feminin/Pl.)</option>' +
            '<option value="das"' + (vocabState.article === 'das' ? ' selected' : '') + '>das (neutral)</option>' +
          '</select>' +
        '</div>' +
        '<div class="chips-scroll">' +
          '<button class="chip ' + (vocabState.catId === 'all' ? 'active' : '') + '" data-vcat="all">Alle <span class="chip-count">' + all.length + '</span></button>' +
          cats.map(function (c) {
            return '<button class="chip ' + (vocabState.catId === c.id ? 'active' : '') + '" data-vcat="' + ui.esc(c.id) + '">' + ui.esc(c.name) + ' <span class="chip-count">' + c.count + '</span></button>';
          }).join('') +
        '</div>' +
      '</div>' +

      bodyHtml +

      ((vocabState.mode === 'grid' || vocabState.mode === 'table') && totalPages > 1 ? (
        '<div class="pagination">' +
          '<button class="btn sm" id="voc-prev" ' + (vocabState.page <= 1 ? 'disabled' : '') + '>← Zurück</button>' +
          '<span class="small muted mono">Seite ' + vocabState.page + ' / ' + totalPages + ' (' + filtered.length + ' Wörter)</span>' +
          '<button class="btn sm" id="voc-next" ' + (vocabState.page >= totalPages ? 'disabled' : '') + '>Weiter →</button>' +
        '</div>'
      ) : '');

    function findV(id) { return all.find(function (x) { return x.id === id; }); }
    var sEl = root.querySelector('#voc-search');
    if (sEl) { var t; sEl.addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(function () { vocabState.search = e.target.value; vocabState.page = 1; vocabState.fcIdx = 0; renderVocabulary(root); }, 180); }); }
    root.querySelector('#voc-article').addEventListener('change', function (e) { vocabState.article = e.target.value; vocabState.page = 1; vocabState.fcIdx = 0; renderVocabulary(root); });
    root.querySelectorAll('[data-vcat]').forEach(function (b) { b.addEventListener('click', function () { vocabState.catId = b.getAttribute('data-vcat'); vocabState.page = 1; vocabState.fcIdx = 0; vocabState.quiz = null; renderVocabulary(root); }); });
    root.querySelectorAll('[data-vmode]').forEach(function (b) { b.addEventListener('click', function () { vocabState.mode = b.getAttribute('data-vmode'); vocabState.fcFlipped = false; if (vocabState.mode === 'quiz') vocabState.quiz = null; renderVocabulary(root); }); });

    var pv = root.querySelector('#voc-prev'), nx = root.querySelector('#voc-next');
    if (pv) pv.addEventListener('click', function () { vocabState.page--; renderVocabulary(root); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    if (nx) nx.addEventListener('click', function () { vocabState.page++; renderVocabulary(root); window.scrollTo({ top: 0, behavior: 'smooth' }); });

    root.querySelectorAll('[data-v-speak]').forEach(function (b) { b.addEventListener('click', function () { var v = findV(b.getAttribute('data-v-speak')); if (v) Audio().speak(v.de + '. ' + v.example, { label: v.de }); }); });
    root.querySelectorAll('[data-v-fav]').forEach(function (b) { b.addEventListener('click', function () { var v = findV(b.getAttribute('data-v-fav')); if (v) { Store().toggleBookmark(v.id, v.de); renderVocabulary(root); } }); });
    root.querySelectorAll('[data-v-done]').forEach(function (b) { b.addEventListener('click', function () { Store().toggleMap('masteredVocab', b.getAttribute('data-v-done'), 5, 'Vokabel gemeistert', 'vocab'); renderVocabulary(root); }); });

    // Flashcard events
    var fc = root.querySelector('#fc-card');
    if (fc) fc.addEventListener('click', function () { vocabState.fcFlipped = !vocabState.fcFlipped; fc.classList.toggle('flipped'); });
    var fcp = root.querySelector('#fc-prev'), fcn = root.querySelector('#fc-next'), fcs = root.querySelector('#fc-speak'), fcm = root.querySelector('#fc-master');
    if (fcp) fcp.addEventListener('click', function () { vocabState.fcIdx = (vocabState.fcIdx - 1 + filtered.length) % filtered.length; vocabState.fcFlipped = false; renderVocabulary(root); });
    if (fcn) fcn.addEventListener('click', function () { vocabState.fcIdx = (vocabState.fcIdx + 1) % filtered.length; vocabState.fcFlipped = false; renderVocabulary(root); });
    if (fcs) fcs.addEventListener('click', function () { var c = filtered[vocabState.fcIdx % filtered.length]; if (c) Audio().speak(c.de + '. ' + c.example, { label: c.de }); });
    if (fcm) fcm.addEventListener('click', function () { var c = filtered[vocabState.fcIdx % filtered.length]; if (c) { Store().toggleMap('masteredVocab', c.id, 5, 'Vokabel gemeistert', 'vocab'); renderVocabulary(root); } });

    // Quiz events
    var vqs = root.querySelector('#vq-speak'), vqn = root.querySelector('#vq-next'), vqr = root.querySelector('#vq-restart');
    if (vqs) vqs.addEventListener('click', function () { Audio().speak(vocabState.quiz.questions[vocabState.quiz.idx].item.de, { label: 'Vokabel' }); });
    if (vqn) vqn.addEventListener('click', function () { vocabState.quiz.idx++; vocabState.quiz.picked = null; renderVocabulary(root); });
    if (vqr) vqr.addEventListener('click', function () { vocabState.quiz = null; renderVocabulary(root); });
    root.querySelectorAll('[data-vq-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-vq-opt'), qObj = vocabState.quiz;
        qObj.picked = i;
        if (i === qObj.questions[qObj.idx].answer) {
          qObj.score++;
          Store().addXp(5, 'Richtige Vokabel!', 'vocab');
        }
        renderVocabulary(root);
      });
    });
  }

  function buildVocabQuiz(pool) {
    var shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
    var count = Math.min(8, shuffled.length);
    var qs = [];
    for (var i = 0; i < count; i++) {
      var item = shuffled[i];
      var distractors = pool.filter(function (x) { return x.id !== item.id && x.en !== item.en; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      var opts = [item.en].concat(distractors.map(function (d) { return d.en; })).sort(function () { return Math.random() - 0.5; });
      qs.push({ item: item, options: opts, answer: opts.indexOf(item.en) });
    }
    vocabState.quiz = { questions: qs, idx: 0, score: 0, picked: null };
  }

  /* ===================================================================
     6. GERMAN SENTENCE LEARNING SYSTEM
     =================================================================== */
  function renderSentences(root) {
    var ui = UI(), all = Data().sentences || [], st = Store().getState();
    var cats = [], seen = {}, allTags = {}, tags = [];
    all.forEach(function (s) {
      if (!seen[s.catId]) { seen[s.catId] = { id: s.catId, name: s.cat, count: 0 }; cats.push(seen[s.catId]); }
      seen[s.catId].count++;
      (s.tags || []).forEach(function (tg) { if (!allTags[tg]) { allTags[tg] = true; tags.push(tg); } });
    });

    var q = sentState.search.trim().toLowerCase();
    var filtered = all.filter(function (s) {
      if (sentState.catId !== 'all' && s.catId !== sentState.catId) return false;
      if (sentState.tag !== 'all' && (s.tags || []).indexOf(sentState.tag) === -1) return false;
      if (sentState.level !== 'all' && s.level !== sentState.level) return false;
      if (sentState.onlyFav && !Store().isBookmarked(s.id)) return false;
      if (q) {
        var hay = (s.de + ' ' + s.en + ' ' + s.alt + ' ' + s.context + ' ' + (s.highlight || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var learnedCount = all.filter(function (s) { return !!st.learnedSentences[s.id]; }).length;
    var perPage = 18;
    var totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (sentState.page > totalPages) sentState.page = totalPages;
    var slice = filtered.slice((sentState.page - 1) * perPage, sentState.page * perPage);

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>German Sentence Learning System</h2><p>' + all.length + ' natürliche Alltags-, Interview- und Pflegesätze mit Aussprachehilfe, Kontext, Alternative, Verbverbindungen & Audio.</p></div>' +
        '<span class="badge badge-emerald">' + learnedCount + ' / ' + all.length + ' gelernt</span>' +
      '</div>' +

      '<div class="card filter-bar">' +
        '<div class="filter-top">' +
          '<input class="input input-search" id="sen-search" type="search" value="' + ui.esc(sentState.search) + '" placeholder="Satz, Englisch, Verbverbindung oder Kontext suchen…" />' +
          '<select class="select" id="sen-tag" aria-label="Grammatik-Tag">' +
            '<option value="all"' + (sentState.tag === 'all' ? ' selected' : '') + '>Alle Muster</option>' +
            tags.map(function (t) { return '<option value="' + ui.esc(t) + '"' + (sentState.tag === t ? ' selected' : '') + '>' + ui.esc(t) + '</option>'; }).join('') +
          '</select>' +
          '<select class="select" id="sen-lvl" aria-label="Niveau">' +
            '<option value="all"' + (sentState.level === 'all' ? ' selected' : '') + '>B1–B2+</option>' +
            '<option value="B1"' + (sentState.level === 'B1' ? ' selected' : '') + '>B1</option>' +
            '<option value="B2"' + (sentState.level === 'B2' ? ' selected' : '') + '>B2</option>' +
            '<option value="B2+"' + (sentState.level === 'B2+' ? ' selected' : '') + '>B2+</option>' +
          '</select>' +
          '<button class="chip ' + (sentState.onlyFav ? 'active' : '') + '" id="sen-fav">' + ui.icon('star') + ' Favoriten</button>' +
        '</div>' +
        '<div class="chips-scroll">' +
          '<button class="chip ' + (sentState.catId === 'all' ? 'active' : '') + '" data-scat="all">Alle <span class="chip-count">' + all.length + '</span></button>' +
          cats.map(function (c) { return '<button class="chip ' + (sentState.catId === c.id ? 'active' : '') + '" data-scat="' + ui.esc(c.id) + '">' + ui.esc(c.name) + ' <span class="chip-count">' + c.count + '</span></button>'; }).join('') +
        '</div>' +
      '</div>' +

      '<div class="grid-2">' +
        (slice.length ? slice.map(function (s) {
          var fav = Store().isBookmarked(s.id);
          var done = !!st.learnedSentences[s.id];
          return '<article class="card stack-sm" style="' + (done ? 'border-color:rgba(52,211,153,0.4);' : '') + '">' +
            '<div class="row-between">' +
              '<div class="row" style="gap:5px;">' +
                '<span class="badge badge-cyan">' + ui.esc(s.level) + '</span>' +
                '<span class="badge">' + ui.esc(s.cat) + '</span>' +
              '</div>' +
              '<div class="row" style="gap:4px;">' +
                '<button class="icon-btn sm" data-s-play="' + s.id + '" title="Anhören">' + ui.icon('volume') + '</button>' +
                '<button class="icon-btn sm" data-s-shad="' + s.id + '" title="Im Shadowing Studio üben">' + ui.icon('repeat') + '</button>' +
                '<button class="icon-btn sm" data-s-fav="' + s.id + '" style="' + (fav ? 'color:var(--amber);' : '') + '">' + ui.icon(fav ? 'starFill' : 'star') + '</button>' +
                '<button class="icon-btn sm" data-s-done="' + s.id + '" style="' + (done ? 'color:var(--emerald);' : '') + '">' + ui.icon('check') + '</button>' +
              '</div>' +
            '</div>' +
            '<div style="font-family:var(--font-display);font-size:1.12rem;font-weight:600;line-height:1.4;">' + ui.esc(s.de) + '</div>' +
            '<div class="small secondary">' + ui.esc(s.en) + '</div>' +
            '<div class="xs mono muted">Aussprache: ' + ui.esc(s.pron) + '</div>' +
            '<div class="card-soft xs" style="padding:9px 11px;">' +
              '<div><strong>Kontext:</strong> ' + ui.esc(s.context) + '</div>' +
              '<div style="margin-top:3px;"><strong>Alternative:</strong> ' + ui.esc(s.alt) + '</div>' +
            '</div>' +
            '<div class="row" style="gap:5px;">' +
              (s.highlight ? '<span class="badge badge-violet">' + ui.esc(s.highlight) + '</span>' : '') +
              (s.tags || []).map(function (tg) { return '<span class="badge">' + ui.esc(tg) + '</span>'; }).join('') +
            '</div>' +
          '</article>';
        }).join('') : '<div class="card empty-hint" style="grid-column:1/-1;">Keine Sätze gefunden.</div>') +
      '</div>' +

      (totalPages > 1 ? (
        '<div class="pagination">' +
          '<button class="btn sm" id="sen-prev" ' + (sentState.page <= 1 ? 'disabled' : '') + '>← Zurück</button>' +
          '<span class="small muted mono">Seite ' + sentState.page + ' / ' + totalPages + ' (' + filtered.length + ' Sätze)</span>' +
          '<button class="btn sm" id="sen-next" ' + (sentState.page >= totalPages ? 'disabled' : '') + '>Weiter →</button>' +
        '</div>'
      ) : '');

    function findS(id) { return all.find(function (x) { return x.id === id; }); }
    var sEl = root.querySelector('#sen-search');
    if (sEl) { var t; sEl.addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(function () { sentState.search = e.target.value; sentState.page = 1; renderSentences(root); }, 180); }); }
    root.querySelector('#sen-tag').addEventListener('change', function (e) { sentState.tag = e.target.value; sentState.page = 1; renderSentences(root); });
    root.querySelector('#sen-lvl').addEventListener('change', function (e) { sentState.level = e.target.value; sentState.page = 1; renderSentences(root); });
    root.querySelector('#sen-fav').addEventListener('click', function () { sentState.onlyFav = !sentState.onlyFav; sentState.page = 1; renderSentences(root); });
    root.querySelectorAll('[data-scat]').forEach(function (b) { b.addEventListener('click', function () { sentState.catId = b.getAttribute('data-scat'); sentState.page = 1; renderSentences(root); }); });
    var pv = root.querySelector('#sen-prev'), nx = root.querySelector('#sen-next');
    if (pv) pv.addEventListener('click', function () { sentState.page--; renderSentences(root); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    if (nx) nx.addEventListener('click', function () { sentState.page++; renderSentences(root); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    root.querySelectorAll('[data-s-play]').forEach(function (b) { b.addEventListener('click', function () { var s = findS(b.getAttribute('data-s-play')); if (s) Audio().speak(s.de, { label: s.cat }); }); });
    root.querySelectorAll('[data-s-shad]').forEach(function (b) { b.addEventListener('click', function () { var s = findS(b.getAttribute('data-s-shad')); if (s) window.PflegeViewsCore.jumpShadowing(s.de, s.cat); }); });
    root.querySelectorAll('[data-s-fav]').forEach(function (b) { b.addEventListener('click', function () { var s = findS(b.getAttribute('data-s-fav')); if (s) { Store().toggleBookmark(s.id, 'Satz'); renderSentences(root); } }); });
    root.querySelectorAll('[data-s-done]').forEach(function (b) { b.addEventListener('click', function () { Store().toggleMap('learnedSentences', b.getAttribute('data-s-done'), 5, 'Satz gelernt', 'sentences'); renderSentences(root); }); });
  }

  /* ===================================================================
     11. GRAMMAR & VERBVERBINDUNGEN
     =================================================================== */
  function renderGrammar(root) {
    var ui = UI(), g = Data().grammar || { topics: [], verbverbindungen: [] }, st = Store().getState();
    var topics = g.topics || [], vvs = g.verbverbindungen || [];
    var active = topics.find(function (t) { return t.id === gramState.activeTopic; }) || topics[0];

    var contentHtml = '';
    if (gramState.tab === 'verbs') {
      var q = gramState.vvSearch.trim().toLowerCase();
      var filt = vvs.filter(function (v) {
        if (gramState.vvKind !== 'all' && v.kind !== gramState.vvKind) return false;
        if (q && (v.expression + ' ' + v.en + ' ' + v.example + ' ' + v.prepOrCase).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      contentHtml =
        '<div class="card filter-bar">' +
          '<div class="filter-top">' +
            '<input class="input input-search" id="vv-search" type="search" value="' + ui.esc(gramState.vvSearch) + '" placeholder="Verbverbindung, Präposition oder Beispiel suchen…" />' +
            '<div class="chips-scroll">' +
              ['all', 'Verbverbindung', 'Trennbares Verb', 'Reflexives Verb', 'Präposition'].map(function (k) {
                return '<button class="chip ' + (gramState.vvKind === k ? 'active' : '') + '" data-vv-kind="' + k + '">' + (k === 'all' ? 'Alle (' + vvs.length + ')' : k) + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card" style="padding:0;overflow:hidden;"><div class="table-wrap" style="border:none;"><table class="data-table">' +
          '<thead><tr><th>Ausdruck</th><th>Typ</th><th>Kasus / Präp.</th><th>Englisch</th><th>Pflege- / Interviewbeispiel</th><th></th></tr></thead><tbody>' +
          filt.map(function (v) {
            var color = v.kind === 'Verbverbindung' ? 'violet' : (v.kind === 'Trennbares Verb' ? 'cyan' : (v.kind === 'Reflexives Verb' ? 'amber' : 'emerald'));
            return '<tr>' +
              '<td style="font-weight:700;">' + ui.esc(v.expression) + '</td>' +
              '<td><span class="badge badge-' + color + '">' + ui.esc(v.kind) + '</span></td>' +
              '<td class="mono xs">' + ui.esc(v.prepOrCase) + '</td>' +
              '<td>' + ui.esc(v.en) + '</td>' +
              '<td class="small">' + ui.esc(v.example) + '<div class="xs muted">' + ui.esc(v.exampleEn) + '</div></td>' +
              '<td><button class="icon-btn sm" data-vv-play="' + v.id + '">' + ui.icon('volume') + '</button></td>' +
            '</tr>';
          }).join('') +
        '</tbody></table></div></div>';
    } else if (active) {
      var done = !!st.completedGrammar[active.id];
      contentHtml =
        '<div class="split-sidebar">' +
          '<div class="card stack-sm" style="padding:12px;">' +
            topics.map(function (t) {
              var td = !!st.completedGrammar[t.id];
              return '<button class="nav-item ' + (t.id === active.id ? 'active' : '') + '" data-gr-topic="' + t.id + '" style="width:100%;text-align:left;">' +
                '<span class="nav-label">' + ui.esc(t.title) + '</span>' +
                (td ? '<span style="color:var(--emerald);display:grid;place-items:center;">' + ui.icon('check') + '</span>' : '<span class="nav-badge">' + ui.esc(t.id.replace('gr-', '')) + '</span>') +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="card stack">' +
            '<div class="row-between">' +
              '<div><span class="badge badge-violet">' + ui.esc(active.badge) + ' · ' + ui.esc(active.level) + '</span><h3 style="font-size:1.4rem;margin-top:6px;">' + ui.esc(active.title) + '</h3></div>' +
              '<button class="btn sm ' + (done ? 'btn-emerald' : 'btn-primary') + '" id="gr-done">' + ui.icon('check') + (done ? ' Abgeschlossen' : ' Verstanden (+25 XP)') + '</button>' +
            '</div>' +
            '<p class="secondary">' + ui.esc(active.summary) + '</p>' +
            '<div class="stack-sm">' +
              (active.ruleBox || []).map(function (r) {
                return '<div class="card-soft"><div class="row-between"><strong class="gradient-text">' + ui.esc(r.pattern) + '</strong><span class="xs muted">' + ui.esc(r.explanation) + '</span></div><div class="small" style="margin-top:5px;">„' + ui.esc(r.example) + '“</div></div>';
              }).join('') +
            '</div>' +
            '<div>' +
              '<h4 style="margin-bottom:8px;">Interview-Beispiele (anklicken zum Hören)</h4>' +
              '<div class="stack-sm">' +
                (active.interviewExamples || []).map(function (ex, i) {
                  return '<div class="alt-item"><div><div style="font-weight:600;color:var(--text-primary);">' + ui.esc(ex.de) + '</div><div class="xs muted">' + ui.esc(ex.en) + ' · <em>' + ui.esc(ex.note) + '</em></div></div><button class="icon-btn sm" data-gr-ex="' + i + '">' + ui.icon('volume') + '</button></div>';
                }).join('') +
              '</div>' +
            '</div>' +
            (active.commonMistake ? (
              '<div class="card-soft" style="border-color:rgba(251,113,133,0.35);background:rgba(251,113,133,0.06);">' +
                '<div class="xs" style="font-weight:700;color:var(--rose);margin-bottom:4px;">Typischer Fehler vs. richtig</div>' +
                '<div class="small"><span style="text-decoration:line-through;color:var(--rose);">' + ui.esc(active.commonMistake.wrong) + '</span> → <strong style="color:var(--emerald);">' + ui.esc(active.commonMistake.right) + '</strong></div>' +
                '<div class="xs muted" style="margin-top:4px;">' + ui.esc(active.commonMistake.why) + '</div>' +
              '</div>'
            ) : '') +
            '<div class="card-soft stack">' +
              '<h4>Interaktive Übungen</h4>' +
              (active.exercises || []).map(function (ex, ei) {
                var key = active.id + ':' + ei;
                var val = gramState.answers[key];
                if (ex.type === 'choice') {
                  return '<div class="stack-sm">' +
                    '<div style="font-weight:600;font-size:0.92rem;">' + (ei + 1) + '. ' + ui.esc(ex.prompt) + '</div>' +
                    '<div class="xs muted">Hinweis: ' + ui.esc(ex.hint) + '</div>' +
                    '<div class="grid-2" style="gap:8px;">' +
                      ex.options.map(function (opt, oi) {
                        var cls = val !== undefined ? (oi === ex.answer ? 'correct' : (oi === val ? 'wrong' : '')) : '';
                        return '<button class="quiz-opt ' + cls + '" data-gr-ei="' + ei + '" data-gr-oi="' + oi + '" ' + (val !== undefined ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + oi) + '</span><span>' + ui.esc(opt) + '</span></button>';
                      }).join('') +
                    '</div>' +
                    (val !== undefined ? '<div class="xs secondary">' + (val === ex.answer ? 'Richtig! ' : 'Lösung: ' + ex.options[ex.answer] + ' · ') + ui.esc(ex.explain) + '</div>' : '') +
                  '</div>';
                } else {
                  return '<div class="stack-sm">' +
                    '<div style="font-weight:600;font-size:0.92rem;">' + (ei + 1) + '. ' + ui.esc(ex.prompt) + '</div>' +
                    '<div class="xs muted">Hinweis: ' + ui.esc(ex.hint) + '</div>' +
                    '<div class="row">' +
                      '<input class="input" style="max-width:260px;" id="gr-fill-' + ei + '" value="' + ui.esc(val ? val.text : '') + '" placeholder="Antwort eintippen…" />' +
                      '<button class="btn sm btn-primary" data-gr-check="' + ei + '">Prüfen</button>' +
                    '</div>' +
                    (val !== undefined ? '<div class="xs" style="color:var(--' + (val.ok ? 'emerald' : 'rose') + ');">' + (val.ok ? 'Perfekt! ' : 'Erwartet: „' + ui.esc(ex.answer) + '“ · ') + ui.esc(ex.explain) + '</div>' : '') +
                  '</div>';
                }
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Grammar & Verbverbindungen</h2><p>10 zentrale Grammatikthemen direkt an echten Pflege-Interview-Beispielen erklärt + ' + vvs.length + ' wichtige Verbverbindungen.</p></div>' +
        '<div class="tabs">' +
          '<button class="tab-btn ' + (gramState.tab === 'topics' ? 'active' : '') + '" data-gr-tab="topics">10 Grammatik-Themen</button>' +
          '<button class="tab-btn ' + (gramState.tab === 'verbs' ? 'active' : '') + '" data-gr-tab="verbs">Verbverbindungen (' + vvs.length + ')</button>' +
        '</div>' +
      '</div>' + contentHtml;

    root.querySelectorAll('[data-gr-tab]').forEach(function (b) { b.addEventListener('click', function () { gramState.tab = b.getAttribute('data-gr-tab'); renderGrammar(root); }); });
    root.querySelectorAll('[data-gr-topic]').forEach(function (b) { b.addEventListener('click', function () { gramState.activeTopic = b.getAttribute('data-gr-topic'); renderGrammar(root); }); });
    var gd = root.querySelector('#gr-done');
    if (gd) gd.addEventListener('click', function () { Store().toggleMap('completedGrammar', active.id, 25, 'Grammatikthema abgeschlossen'); renderGrammar(root); });
    root.querySelectorAll('[data-gr-ex]').forEach(function (b) { b.addEventListener('click', function () { var ex = active.interviewExamples[+b.getAttribute('data-gr-ex')]; if (ex) Audio().speak(ex.de, { label: active.title }); }); });
    root.querySelectorAll('[data-gr-ei]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ei = +b.getAttribute('data-gr-ei'), oi = +b.getAttribute('data-gr-oi');
        gramState.answers[active.id + ':' + ei] = oi;
        if (oi === active.exercises[ei].answer) Store().addXp(10, 'Grammatik-Übung richtig!');
        renderGrammar(root);
      });
    });
    root.querySelectorAll('[data-gr-check]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ei = +b.getAttribute('data-gr-check');
        var inp = root.querySelector('#gr-fill-' + ei);
        var txt = (inp ? inp.value : '').trim();
        var expected = String(active.exercises[ei].answer || '').trim();
        var ok = txt.toLowerCase() === expected.toLowerCase();
        gramState.answers[active.id + ':' + ei] = { text: txt, ok: ok };
        if (ok) Store().addXp(10, 'Grammatik-Lücke richtig!');
        renderGrammar(root);
      });
    });
    var vvsEl = root.querySelector('#vv-search');
    if (vvsEl) { var vt; vvsEl.addEventListener('input', function (e) { clearTimeout(vt); vt = setTimeout(function () { gramState.vvSearch = e.target.value; renderGrammar(root); }, 180); }); }
    root.querySelectorAll('[data-vv-kind]').forEach(function (b) { b.addEventListener('click', function () { gramState.vvKind = b.getAttribute('data-vv-kind'); renderGrammar(root); }); });
    root.querySelectorAll('[data-vv-play]').forEach(function (b) { b.addEventListener('click', function () { var item = vvs.find(function (x) { return x.id === b.getAttribute('data-vv-play'); }); if (item) Audio().speak(item.expression + '. ' + item.example, { label: item.expression }); }); });
  }

  /* ===================================================================
     12. SHADOWING STUDIO
     =================================================================== */
  function renderShadowing(root) {
    if (window.PflegeShadowPreset) {
      shadowState.text = window.PflegeShadowPreset.text;
      shadowState.label = window.PflegeShadowPreset.label;
      shadowState.activeChunk = -1;
      shadowState.phase = 'idle';
      window.PflegeShadowPreset = null;
    }
    var ui = UI(), d = Data();
    var chunks = Audio().splitSentences(shadowState.text);
    var voices = Audio().getGermanVoices();
    var curVoice = Store().getState().prefs.voiceURI || '';
    var cueClass = shadowState.phase === 'listen' ? 'listen' : (shadowState.phase === 'repeat' ? 'repeat' : '');
    var cueLabel = shadowState.phase === 'listen' ? 'HÖREN · Genau zuhören' : (shadowState.phase === 'repeat' ? 'DEINE ZEIT · Laut nachsprechen!' : 'Bereit für deine Shadowing-Session');

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Shadowing Studio</h2><p>Satz für Satz zuhören, Pausen zum Nachsprechen einstellen, Tempo anpassen und deine eigene Aufnahme direkt vergleichen.</p></div>' +
        '<span class="badge badge-cyan">' + (Store().getState().shadowSessions || 0) + ' Sessions abgeschlossen</span>' +
      '</div>' +

      '<div class="shadow-stage stack" style="margin-bottom:18px;">' +
        '<div><span class="shadow-cue ' + cueClass + '" id="sh-cue">' + cueLabel + '</span></div>' +
        '<div class="shadow-text" id="sh-active-text">' + ui.esc(shadowState.activeChunk >= 0 && chunks[shadowState.activeChunk] ? chunks[shadowState.activeChunk] : (chunks[0] || shadowState.text)) + '</div>' +
        '<div class="xs muted">' + ui.esc(shadowState.label) + ' · ' + chunks.length + ' ' + (chunks.length === 1 ? 'Abschnitt' : 'Abschnitte') + '</div>' +
        '<div class="row" style="justify-content:center;margin-top:8px;">' +
          '<button class="btn btn-primary lg" id="sh-play">' + ui.icon('play') + ' Shadowing starten</button>' +
          '<button class="btn" id="sh-stop">' + ui.icon('square') + ' Stopp</button>' +
          '<button class="btn btn-emerald" id="sh-done">' + ui.icon('check') + ' Session fertig (+20 XP)</button>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="card stack">' +
          '<h3>Einstellungen & Textquelle</h3>' +
          '<div class="row">' +
            '<button class="btn sm" id="sh-pick-emp">' + ui.icon('briefcase') + ' Zufällige Employer-Antwort</button>' +
            '<button class="btn sm" id="sh-pick-sch">' + ui.icon('graduation') + ' Zufällige Schul-Antwort</button>' +
            '<button class="btn sm" id="sh-pick-sen">' + ui.icon('message') + ' Zufälliger Pflegesatz</button>' +
          '</div>' +
          '<div class="grid-3" style="gap:10px;">' +
            '<label class="stack-sm xs muted"><span>Tempo: <strong id="sh-rate-val">' + shadowState.rate + 'x</strong></span><input type="range" id="sh-rate" min="0.65" max="1.2" step="0.05" value="' + shadowState.rate + '" /></label>' +
            '<label class="stack-sm xs muted"><span>Sprechpause: <strong id="sh-gap-val">' + shadowState.gapSec + 's</strong></span><input type="range" id="sh-gap" min="1" max="6" step="0.5" value="' + shadowState.gapSec + '" /></label>' +
            '<label class="stack-sm xs muted"><span>Wiederholungen</span><select class="select" id="sh-repeats"><option value="1"' + (shadowState.repeats === 1 ? ' selected' : '') + '>1× pro Satz</option><option value="2"' + (shadowState.repeats === 2 ? ' selected' : '') + '>2× pro Satz</option><option value="3"' + (shadowState.repeats === 3 ? ' selected' : '') + '>3× pro Satz</option></select></label>' +
          '</div>' +
          (voices.length ? (
            '<label class="stack-sm xs muted"><span>Deutsche Stimme</span><select class="select" id="sh-voice">' +
              '<option value="">Automatisch (empfohlen)</option>' +
              voices.map(function (v) { return '<option value="' + ui.esc(v.voiceURI) + '"' + (curVoice === v.voiceURI ? ' selected' : '') + '>' + ui.esc(v.name + ' (' + v.lang + ')') + '</option>'; }).join('') +
            '</select></label>'
          ) : '') +
          '<label class="stack-sm xs muted"><span>Übungstext (bearbeitbar – auch eigener Text möglich!)</span><textarea class="textarea" id="sh-text">' + ui.esc(shadowState.text) + '</textarea></label>' +
          '<button class="btn sm" id="sh-apply-text">Abschnitte aktualisieren</button>' +
        '</div>' +

        '<div class="card stack">' +
          '<div class="row-between"><h3>Deine Stimme aufnehmen</h3><span id="sh-rec-status" class="xs muted">' + (Audio().isRecording() ? 'Aufnahme läuft…' : 'Zum Vergleichen') + '</span></div>' +
          '<div class="card-soft row">' +
            '<button class="btn btn-rose sm" id="sh-rec-btn">' + ui.icon('mic') + ' ' + (Audio().isRecording() ? 'Aufnahme stoppen' : 'Aufnehmen') + '</button>' +
            '<span class="xs muted">Sprich den Text selbst ein und höre ihn direkt nach dem Original an.</span>' +
          '</div>' +
          (shadowState.recUrl ? (
            '<div class="card-soft stack-sm">' +
              '<div class="xs muted">Letzte Aufnahme (' + shadowState.recDur + 's)</div>' +
              '<audio controls src="' + shadowState.recUrl + '" style="width:100%;"></audio>' +
            '</div>'
          ) : '') +
          '<div>' +
            '<div class="xs muted" style="font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Satzabschnitte (einzeln anklickbar)</div>' +
            '<div class="stack-sm">' +
              chunks.map(function (ch, idx) {
                return '<div class="dialogue-line ' + (idx === shadowState.activeChunk ? 'active-line' : '') + '" style="cursor:pointer;" data-sh-chunk="' + idx + '">' +
                  '<span class="quiz-key">' + (idx + 1) + '</span>' +
                  '<span class="small" style="flex:1;">' + ui.esc(ch) + '</span>' +
                  ui.icon('volume') +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    root.querySelector('#sh-rate').addEventListener('input', function (e) { shadowState.rate = parseFloat(e.target.value); root.querySelector('#sh-rate-val').textContent = shadowState.rate + 'x'; });
    root.querySelector('#sh-gap').addEventListener('input', function (e) { shadowState.gapSec = parseFloat(e.target.value); root.querySelector('#sh-gap-val').textContent = shadowState.gapSec + 's'; });
    root.querySelector('#sh-repeats').addEventListener('change', function (e) { shadowState.repeats = parseInt(e.target.value, 10); });
    var vSel = root.querySelector('#sh-voice');
    if (vSel) vSel.addEventListener('change', function (e) { Store().setPref('voiceURI', e.target.value); });
    root.querySelector('#sh-apply-text').addEventListener('click', function () {
      shadowState.text = root.querySelector('#sh-text').value.trim() || shadowState.text;
      shadowState.label = 'Eigener Text';
      shadowState.activeChunk = -1;
      renderShadowing(root);
    });
    root.querySelector('#sh-pick-emp').addEventListener('click', function () {
      var list = d.employerQuestions || []; if (!list.length) return;
      var q = list[Math.floor(Math.random() * list.length)];
      var lvl = Store().getState().prefs.defaultLevel || 'b2';
      shadowState.text = q[lvl] || q.b2; shadowState.label = q.id.toUpperCase() + ' · ' + q.cat; shadowState.activeChunk = -1; renderShadowing(root);
    });
    root.querySelector('#sh-pick-sch').addEventListener('click', function () {
      var list = d.schoolQuestions || []; if (!list.length) return;
      var q = list[Math.floor(Math.random() * list.length)];
      var lvl = Store().getState().prefs.defaultLevel || 'b2';
      shadowState.text = q[lvl] || q.b2; shadowState.label = q.id.toUpperCase() + ' · ' + q.cat; shadowState.activeChunk = -1; renderShadowing(root);
    });
    root.querySelector('#sh-pick-sen').addEventListener('click', function () {
      var list = d.sentences || []; if (!list.length) return;
      var pick = [];
      for (var i = 0; i < 3; i++) pick.push(list[Math.floor(Math.random() * list.length)].de);
      shadowState.text = pick.join(' '); shadowState.label = '3 Zufallssätze'; shadowState.activeChunk = -1; renderShadowing(root);
    });
    root.querySelectorAll('[data-sh-chunk]').forEach(function (el) {
      el.addEventListener('click', function () {
        var idx = +el.getAttribute('data-sh-chunk');
        shadowState.activeChunk = idx;
        Audio().speak(chunks[idx], { rate: shadowState.rate, label: 'Abschnitt ' + (idx + 1) });
        renderShadowing(root);
      });
    });
    root.querySelector('#sh-play').addEventListener('click', function () {
      var seq = [];
      chunks.forEach(function (ch, idx) {
        for (var r = 0; r < shadowState.repeats; r++) {
          seq.push({ text: ch, rate: shadowState.rate, pauseMs: Math.round(shadowState.gapSec * 1000), label: 'Abschnitt ' + (idx + 1) + '/' + chunks.length + ' (' + (r + 1) + '/' + shadowState.repeats + ')', chunkIdx: idx });
        }
      });
      Audio().playSequence(seq, {
        rate: shadowState.rate,
        onItemStart: function (_, item) {
          shadowState.activeChunk = item.chunkIdx;
          shadowState.phase = 'listen';
          var cue = root.querySelector('#sh-cue'), txt = root.querySelector('#sh-active-text');
          if (cue) { cue.className = 'shadow-cue listen'; cue.textContent = 'HÖREN · Genau zuhören'; }
          if (txt) txt.textContent = item.text;
          root.querySelectorAll('[data-sh-chunk]').forEach(function (el) { el.classList.toggle('active-line', +el.getAttribute('data-sh-chunk') === item.chunkIdx); });
        },
        onItemPause: function () {
          shadowState.phase = 'repeat';
          var cue = root.querySelector('#sh-cue');
          if (cue) { cue.className = 'shadow-cue repeat'; cue.textContent = 'DEINE ZEIT · Laut nachsprechen!'; }
        },
        onComplete: function () {
          shadowState.phase = 'idle';
          var cue = root.querySelector('#sh-cue');
          if (cue) { cue.className = 'shadow-cue'; cue.textContent = 'Fertig! Sehr gut gesprochen!'; }
        }
      });
    });
    root.querySelector('#sh-stop').addEventListener('click', function () { Audio().stop(); shadowState.phase = 'idle'; renderShadowing(root); });
    root.querySelector('#sh-done').addEventListener('click', function () {
      var st = Store().getState();
      st.shadowSessions = (st.shadowSessions || 0) + 1;
      Store().addXp(20, 'Shadowing-Session abgeschlossen!', 'speaking');
      ui.celebrate();
      renderShadowing(root);
    });
    root.querySelector('#sh-rec-btn').addEventListener('click', function () {
      if (Audio().isRecording()) {
        Audio().stopRecording(false).then(function (res) {
          if (res) { shadowState.recUrl = res.url; shadowState.recDur = res.durationSec; }
          renderShadowing(root);
        });
      } else {
        Audio().startRecording().then(function () {
          renderShadowing(root);
        }).catch(function (err) {
          ui.toast(err.message || 'Mikrofon nicht verfügbar.', 'err');
        });
      }
    });
  }

  window.PflegeViewsLang = {
    renderVocabulary: renderVocabulary,
    renderSentences: renderSentences,
    renderGrammar: renderGrammar,
    renderShadowing: renderShadowing
  };
})();
