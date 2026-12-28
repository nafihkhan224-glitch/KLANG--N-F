/* =====================================================================
   KLANG 2.0 – KLANG Lexikon (Smart Dictionary) & Personal Notebook (SM-2)
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Audio = function () { return window.PflegeAudio; };
  var Lex = function () { return window.KlangLexikon; };

  var ls = { query: '', pos: 'all', cefr: 'all', acOpen: false, selectedWord: null };
  var nb = { mode: 'list', cefr: 'all', topic: 'all', search: '', fcIdx: 0, fcFlipped: false, srsIdx: 0, srsReveal: false, quiz: null };

  /* ===================================================================
     KLANG LEXIKON – Smart Vocabulary Search
     =================================================================== */
  function renderLexikon(root) {
    var ui = UI();
    var allIdx = Lex().buildUnifiedIndex();
    var res = Lex().searchLexikon(ls.query, { pos: ls.pos, cefr: ls.cefr });
    var acHits = ls.query.trim().length >= 1 ? res.results.slice(0, 7) : [];

    var posOptions = ['all', 'Nomen', 'Verb', 'Adjektiv', 'Adverb', 'Präposition', 'Konjunktion', 'Pronomen'];

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>KLANG Lexikon – Smartes Wörterbuch</h2><p>' + allIdx.length + ' Einträge (verifizierte KLANG-Einträge + Pflege-Fachwortschatz) mit Autocomplete, Umlaut-Toleranz &amp; Tippfehler-Erkennung.</p></div>' +
        '<a href="#/notebook" class="btn sm">' + ui.icon('bookmark') + ' Vokabelheft (' + Store().getState().notebook.length + ')</a>' +
      '</div>' +

      '<div class="card filter-bar" style="overflow:visible;">' +
        '<div class="filter-top" style="align-items:stretch;">' +
          '<div class="autocomplete-wrap">' +
            '<input class="input" style="width:100%;" id="lx-search" type="search" autocomplete="off" value="' + ui.esc(ls.query) + '" placeholder="Beliebiges deutsches oder englisches Wort suchen (z. B. Verantwortung, helfen, nachhaltig, ae/oe/ue)…" />' +
            (ls.acOpen && acHits.length ? (
              '<div class="autocomplete-list" id="lx-ac">' +
                acHits.map(function (item) {
                  return '<button class="ac-item" data-ac-word="' + ui.esc(item.word) + '">' +
                    '<span><strong>' + ui.articleSpan(item.display || item.word) + '</strong> <span class="xs muted">· ' + ui.esc(item.en) + '</span></span>' +
                    '<span class="cefr-pill cefr-' + (String(item.cefr).match(/A1|A2|B1|B2|C1|C2/) || ['B1'])[0] + '">' + ui.esc(item.cefr) + '</span>' +
                  '</button>';
                }).join('') +
              '</div>'
            ) : '') +
          '</div>' +
          '<select class="select" id="lx-pos" aria-label="Wortart">' +
            posOptions.map(function (p) { return '<option value="' + p + '"' + (ls.pos === p ? ' selected' : '') + '>' + (p === 'all' ? 'Alle Wortarten' : p) + '</option>'; }).join('') +
          '</select>' +
          '<select class="select" id="lx-cefr" aria-label="CEFR">' +
            ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (c) { return '<option value="' + c + '"' + (ls.cefr === c ? ' selected' : '') + '>' + (c === 'all' ? 'Alle CEFR' : c) + '</option>'; }).join('') +
          '</select>' +
        '</div>' +
        '<div class="row-between xs muted">' +
          '<span>' + res.total + ' Treffer' + (res.total > 60 ? ' (zeige Top 60)' : '') + '</span>' +
          '<span>Tipp: „ae“, „oe“, „ue“, „ss“ und kleine Tippfehler werden automatisch erkannt.</span>' +
        '</div>' +
      '</div>' +

      (res.suggestion ? (
        '<div class="tip-box" style="margin-bottom:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
          '<span>Meintest du: <button class="btn sm btn-primary" id="lx-suggest">' + ui.esc(res.suggestion) + '</button></span>' +
          '<a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://www.dwds.de/wb/' + encodeURIComponent(ls.query) + '">Extern auf DWDS prüfen ↗</a>' +
        '</div>'
      ) : '') +

      '<div class="grid-2">' +
        (res.results.length ? res.results.map(function (e) { return lexCardHtml(e); }).join('') : (
          '<div class="card empty-hint" style="grid-column:1/-1;">' +
            '<p>Kein verifizierter Eintrag für „' + ui.esc(ls.query) + '“ in der lokalen Datenbank.</p>' +
            '<div class="row" style="justify-content:center;margin-top:12px;">' +
              '<a class="btn btn-primary sm" target="_blank" rel="noopener noreferrer" href="https://www.dwds.de/wb/' + encodeURIComponent(ls.query) + '">Auf DWDS nachschlagen ↗</a>' +
              '<a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://de.wiktionary.org/wiki/' + encodeURIComponent(ls.query) + '">Auf Wiktionary nachschlagen ↗</a>' +
              '<a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://www.duden.de/suchen/dudenonline/' + encodeURIComponent(ls.query) + '">Duden ↗</a>' +
            '</div>' +
          '</div>'
        )) +
      '</div>';

    var inp = root.querySelector('#lx-search');
    if (inp) {
      var timer;
      inp.addEventListener('input', function (e) {
        ls.query = e.target.value;
        ls.acOpen = ls.query.trim().length >= 1;
        clearTimeout(timer);
        timer = setTimeout(function () {
          renderLexikon(root);
          var ni = root.querySelector('#lx-search');
          if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
        }, 160);
      });
      inp.addEventListener('blur', function () { setTimeout(function () { var ac = root.querySelector('#lx-ac'); if (ac) ac.remove(); }, 180); });
    }
    root.querySelectorAll('[data-ac-word]').forEach(function (b) {
      b.addEventListener('mousedown', function (e) {
        e.preventDefault();
        ls.query = b.getAttribute('data-ac-word');
        ls.acOpen = false;
        renderLexikon(root);
      });
    });
    var sg = root.querySelector('#lx-suggest');
    if (sg) sg.addEventListener('click', function () { ls.query = res.suggestion; renderLexikon(root); });
    root.querySelector('#lx-pos').addEventListener('change', function (e) { ls.pos = e.target.value; renderLexikon(root); });
    root.querySelector('#lx-cefr').addEventListener('change', function (e) { ls.cefr = e.target.value; renderLexikon(root); });

    root.querySelectorAll('[data-lx-play]').forEach(function (b) {
      b.addEventListener('click', function () {
        var found = allIdx.find(function (x) { return x.id === b.getAttribute('data-lx-play'); });
        if (found) Audio().speak((found.display || found.word) + (found.exampleSimple ? '. ' + found.exampleSimple : ''), { label: found.display || found.word });
      });
    });
    root.querySelectorAll('[data-lx-save]').forEach(function (b) {
      b.addEventListener('click', function () {
        var found = allIdx.find(function (x) { return x.id === b.getAttribute('data-lx-save'); });
        if (!found) return;
        if (Store().isInNotebook(found.word)) Store().removeNotebookWord(found.word);
        else Store().addNotebookWord(found);
        renderLexikon(root);
      });
    });
  }

  function lexCardHtml(e) {
    var ui = UI();
    var saved = Store().isInNotebook(e.word);
    var cefrCls = 'cefr-' + (String(e.cefr).match(/A1|A2|B1|B2|C1|C2/) || ['B1'])[0];

    var details = [];
    if (e.pos === 'Nomen') {
      if (e.plural) details.push('Plural: ' + e.plural);
      if (e.gender) details.push('Genus: ' + e.gender);
    }
    if (e.pos === 'Verb') {
      if (e.prateritum) details.push('Präteritum: ' + e.prateritum);
      if (e.perfekt) details.push('Perfekt: ' + e.perfekt);
      if (e.auxiliary) details.push('Hilfsverb: ' + e.auxiliary);
      if (e.separable) details.push(e.separable);
      if (e.reflexive && e.reflexive !== 'nein') details.push('Reflexiv: ' + e.reflexive);
    }
    if (e.pos === 'Adjektiv') {
      if (e.comparative) details.push('Komparativ: ' + e.comparative);
      if (e.superlative) details.push('Superlativ: ' + e.superlative);
    }
    if (e.prepositions && e.prepositions.length) {
      details.push('Präpositionen: ' + e.prepositions.join(', '));
    }

    return '<article class="card stack-sm">' +
      '<div class="row-between" style="align-items:flex-start;">' +
        '<div>' +
          '<div class="row" style="gap:5px;margin-bottom:4px;">' +
            '<span class="cefr-pill ' + cefrCls + '">' + ui.esc(e.cefr) + '</span>' +
            '<span class="badge">' + ui.esc(e.pos) + '</span>' +
            (e.verified ? '<span class="badge badge-emerald">Geprüft</span>' : '<span class="badge badge-amber">Prüfen</span>') +
          '</div>' +
          '<h3 style="font-size:1.28rem;">' + ui.articleSpan(e.display || e.word) + '</h3>' +
          '<div style="font-weight:600;color:var(--cyan);">' + ui.esc(e.en) + '</div>' +
        '</div>' +
        '<div class="row" style="gap:5px;">' +
          '<button class="icon-btn sm" data-lx-play="' + ui.esc(e.id) + '" title="Anhören">' + ui.icon('volume') + '</button>' +
          '<button class="btn sm ' + (saved ? 'btn-emerald' : '') + '" data-lx-save="' + ui.esc(e.id) + '">' + ui.icon(saved ? 'check' : 'plus') + (saved ? ' Gespeichert' : ' Merken') + '</button>' +
        '</div>' +
      '</div>' +
      (details.length ? '<div class="xs secondary" style="font-weight:500;">' + ui.esc(details.join(' · ')) + '</div>' : '') +
      (e.grammarNote ? '<div class="xs muted">' + ui.esc(e.grammarNote) + '</div>' : '') +
      ((e.synonyms && e.synonyms.length) || (e.antonyms && e.antonyms.length) ? (
        '<div class="row" style="gap:6px;">' +
          (e.synonyms && e.synonyms.length ? '<span class="vocab-pill"><strong>Syn:</strong> ' + ui.esc(e.synonyms.join(', ')) + '</span>' : '') +
          (e.antonyms && e.antonyms.length ? '<span class="vocab-pill"><strong>Geg:</strong> ' + ui.esc(e.antonyms.join(', ')) + '</span>' : '') +
        '</div>'
      ) : '') +
      ((e.collocations && e.collocations.length) || (e.wordFamily && e.wordFamily.length) ? (
        '<div class="xs muted">' +
          (e.collocations && e.collocations.length ? '<div><strong>Kombinationen:</strong> ' + ui.esc(e.collocations.join(' · ')) + '</div>' : '') +
          (e.wordFamily && e.wordFamily.length ? '<div><strong>Wortfamilie:</strong> ' + ui.esc(e.wordFamily.join(' · ')) + '</div>' : '') +
        '</div>'
      ) : '') +
      (e.exampleSimple ? (
        '<div class="card-soft small" style="padding:10px 12px;">' +
          '<div><strong>Alltag:</strong> ' + ui.esc(e.exampleSimple) + '</div>' +
          '<div class="xs muted">' + ui.esc(e.exampleSimpleEn) + '</div>' +
          (e.exampleAdvanced ? '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--divider);"><strong>B2/C1:</strong> ' + ui.esc(e.exampleAdvanced) + '</div><div class="xs muted">' + ui.esc(e.exampleAdvancedEn) + '</div>' : '') +
        '</div>'
      ) : '') +
      '<div class="row-between xs muted">' +
        '<span>' + ui.esc(e.cefrNote || 'Orientierungswert') + '</span>' +
        '<a target="_blank" rel="noopener noreferrer" href="https://www.dwds.de/wb/' + encodeURIComponent(e.word) + '" style="color:var(--cyan);text-decoration:none;">DWDS ↗</a>' +
      '</div>' +
    '</article>';
  }

  /* ===================================================================
     PERSONAL VOCABULARY NOTEBOOK (SM-2 Spaced Repetition)
     =================================================================== */
  function renderNotebook(root) {
    var ui = UI(), words = Store().getState().notebook || [];
    var due = Store().getDueNotebookWords();
    var learned = words.filter(function (w) { return w.learned; }).length;
    var topics = ['all'];
    words.forEach(function (w) { if (w.topic && topics.indexOf(w.topic) === -1) topics.push(w.topic); });

    var q = nb.search.trim().toLowerCase();
    var filtered = words.filter(function (w) {
      if (nb.cefr !== 'all' && String(w.cefr).indexOf(nb.cefr) === -1) return false;
      if (nb.topic !== 'all' && w.topic !== nb.topic) return false;
      if (q && (w.word + ' ' + w.en + ' ' + (w.exampleSimple || '')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    var body = '';
    if (!words.length) {
      body = '<div class="card empty-hint">' +
        '<h3>Dein Vokabelheft ist noch leer</h3>' +
        '<p class="small muted" style="margin:8px 0 14px;">Klicke in <strong>KLANG Daily</strong> auf jedes beliebige Wort, nutze das <strong>KLANG Lexikon</strong> oder füge eigene Wörter hinzu.</p>' +
        '<div class="row" style="justify-content:center;"><a href="#/daily" class="btn btn-primary sm">Zu KLANG Daily</a><a href="#/lexikon" class="btn sm">Zum Lexikon</a><button class="btn sm" id="nb-add-btn">+ Eigenes Wort</button></div>' +
      '</div>';
    } else if (nb.mode === 'srs') {
      if (!due.length) {
        body = '<div class="card empty-hint"><h3>Alle Wiederholungen für heute erledigt!</h3><p class="small muted" style="margin-top:6px;">Komm morgen zurück für dein nächstes Spaced-Repetition-Intervall.</p></div>';
      } else {
        var card = due[0];
        body =
          '<div class="card stack" style="max-width:600px;margin:0 auto;text-align:center;">' +
            '<div class="row-between"><span class="badge badge-cyan">' + due.length + ' fällig heute</span><span class="cefr-pill cefr-' + (String(card.cefr).match(/A1|A2|B1|B2|C1|C2/) || ['B1'])[0] + '">' + ui.esc(card.cefr) + '</span></div>' +
            '<div style="padding:20px 0;">' +
              '<div class="fc-word">' + ui.articleSpan(card.display || card.word) + '</div>' +
              '<div class="xs muted">' + ui.esc(card.pos + ' · ' + (card.topic || 'Allgemein')) + '</div>' +
              '<button class="btn sm" id="nb-srs-play" style="margin-top:10px;">' + ui.icon('volume') + ' Anhören</button>' +
            '</div>' +
            (nb.srsReveal ? (
              '<div class="answer-box" style="text-align:left;">' +
                '<div style="font-weight:700;font-size:1.15rem;color:var(--cyan);">' + ui.esc(card.en) + '</div>' +
                (card.exampleSimple ? '<div class="small" style="margin-top:6px;">' + ui.esc(card.exampleSimple) + '</div><div class="xs muted">' + ui.esc(card.exampleSimpleEn) + '</div>' : '') +
              '</div>' +
              '<div class="xs muted">Wie gut konntest du dich erinnern? (SM-2 Intervallplanung)</div>' +
              '<div class="row" style="justify-content:center;">' +
                '<button class="btn sm btn-rose" data-srs-rate="0">Nochmal (1d)</button>' +
                '<button class="btn sm btn-amber" data-srs-rate="1">Schwer</button>' +
                '<button class="btn sm btn-primary" data-srs-rate="2">Gut</button>' +
                '<button class="btn sm btn-emerald" data-srs-rate="3">Leicht</button>' +
              '</div>'
            ) : '<button class="btn btn-primary" id="nb-srs-show">Bedeutung zeigen</button>') +
          '</div>';
      }
    } else if (nb.mode === 'flash') {
      var list = filtered.length ? filtered : words;
      var c = list[nb.fcIdx % list.length];
      body =
        '<div class="stack" style="align-items:center;">' +
          '<div class="small muted mono">Karte ' + ((nb.fcIdx % list.length) + 1) + ' / ' + list.length + '</div>' +
          '<div class="flashcard-stage" style="width:100%;"><div class="flashcard ' + (nb.fcFlipped ? 'flipped' : '') + '" id="nb-fc">' +
            '<div class="fc-face"><span class="badge">' + ui.esc(c.pos) + '</span><div class="fc-word">' + ui.articleSpan(c.display || c.word) + '</div><div class="xs muted">Tippen zum Umdrehen</div></div>' +
            '<div class="fc-face fc-back"><span class="badge badge-emerald">' + ui.esc(c.en) + '</span><div class="small" style="margin-top:10px;">' + ui.esc(c.exampleSimple || '') + '</div></div>' +
          '</div></div>' +
          '<div class="row"><button class="btn sm" id="nb-fc-prev">← Zurück</button><button class="btn sm" id="nb-fc-next">Weiter →</button></div>' +
        '</div>';
    } else if (nb.mode === 'quiz') {
      if (words.length < 4) {
        body = '<div class="card empty-hint">Speichere mindestens 4 Wörter im Vokabelheft, um das Quiz zu starten.</div>';
      } else {
        if (!nb.quiz) {
          var pool = words.slice().sort(function () { return Math.random() - 0.5; }).slice(0, Math.min(8, words.length));
          nb.quiz = {
            idx: 0, score: 0, picked: null,
            qs: pool.map(function (it) {
              var opts = [it.en].concat(words.filter(function (x) { return x.word !== it.word; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3).map(function (d) { return d.en; })).sort(function () { return Math.random() - 0.5; });
              return { it: it, opts: opts, ans: opts.indexOf(it.en) };
            })
          };
        }
        var cur = nb.quiz.qs[nb.quiz.idx];
        body = !cur
          ? '<div class="card" style="text-align:center;padding:30px;"><h3>Quiz beendet!</h3><div class="timer-display" style="margin:10px 0;">' + nb.quiz.score + ' / ' + nb.quiz.qs.length + '</div><button class="btn btn-primary" id="nb-q-re">Nochmal</button></div>'
          : '<div class="card stack" style="max-width:640px;margin:0 auto;">' +
              '<div class="row-between"><span class="badge badge-cyan">Frage ' + (nb.quiz.idx + 1) + '/' + nb.quiz.qs.length + '</span><span class="badge badge-emerald">Score: ' + nb.quiz.score + '</span></div>' +
              '<h3 style="text-align:center;font-size:1.55rem;">' + ui.articleSpan(cur.it.display || cur.it.word) + '</h3>' +
              '<div class="stack-sm">' + cur.opts.map(function (o, i) {
                var cls = nb.quiz.picked !== null ? (i === cur.ans ? 'correct' : (i === nb.quiz.picked ? 'wrong' : '')) : '';
                return '<button class="quiz-opt ' + cls + '" data-nb-qo="' + i + '" ' + (nb.quiz.picked !== null ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + i) + '</span><span>' + ui.esc(o) + '</span></button>';
              }).join('') + '</div>' +
              (nb.quiz.picked !== null ? '<button class="btn btn-primary sm" id="nb-q-next">Weiter →</button>' : '') +
            '</div>';
      }
    } else {
      body = '<div class="grid-2">' + filtered.map(function (w) {
        return '<article class="card stack-sm" style="' + (w.learned ? 'border-color:rgba(52,211,153,0.42);' : '') + '">' +
          '<div class="row-between">' +
            '<div class="row" style="gap:5px;"><span class="cefr-pill cefr-' + (String(w.cefr).match(/A1|A2|B1|B2|C1|C2/) || ['B1'])[0] + '">' + ui.esc(w.cefr) + '</span><span class="badge">' + ui.esc(w.topic || 'Allgemein') + '</span></div>' +
            '<div class="row" style="gap:4px;">' +
              '<button class="icon-btn sm" data-nb-play="' + ui.esc(w.word) + '">' + ui.icon('volume') + '</button>' +
              '<button class="icon-btn sm" data-nb-learn="' + ui.esc(w.word) + '" style="' + (w.learned ? 'color:var(--emerald);' : '') + '" title="Als gelernt markieren">' + ui.icon('check') + '</button>' +
              '<button class="icon-btn sm" data-nb-del="' + ui.esc(w.word) + '" title="Entfernen">' + ui.icon('trash') + '</button>' +
            '</div>' +
          '</div>' +
          '<div style="font-family:var(--font-display);font-size:1.18rem;font-weight:700;">' + ui.articleSpan(w.display || w.word) + '</div>' +
          '<div class="small" style="color:var(--cyan);font-weight:600;">' + ui.esc(w.en) + '</div>' +
          (w.exampleSimple ? '<div class="xs muted">' + ui.esc(w.exampleSimple) + '</div>' : '') +
          '<div class="xs muted mono">Nächste Wiederholung: ' + ui.esc(w.nextReview || Store().todayStr()) + ' · Intervall: ' + (w.srsInterval || 0) + 'd</div>' +
        '</article>';
      }).join('') + '</div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div><h2>Persönliches Vokabelheft</h2><p>' + words.length + ' gespeicherte Wörter · ' + learned + ' gelernt · <strong>' + due.length + ' heute zur Wiederholung fällig</strong> (SM-2 Spaced Repetition).</p></div>' +
        '<div class="row">' +
          '<button class="btn sm btn-primary" id="nb-add-btn">' + ui.icon('plus') + ' Wort hinzufügen</button>' +
          '<div class="tabs">' +
            '<button class="tab-btn ' + (nb.mode === 'list' ? 'active' : '') + '" data-nbm="list">Liste</button>' +
            '<button class="tab-btn ' + (nb.mode === 'srs' ? 'active' : '') + '" data-nbm="srs">SRS (' + due.length + ')</button>' +
            '<button class="tab-btn ' + (nb.mode === 'flash' ? 'active' : '') + '" data-nbm="flash">Flashcards</button>' +
            '<button class="tab-btn ' + (nb.mode === 'quiz' ? 'active' : '') + '" data-nbm="quiz">Quiz</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (words.length && nb.mode === 'list' ? (
        '<div class="card filter-bar"><div class="filter-top">' +
          '<input class="input input-search" id="nb-search" type="search" value="' + ui.esc(nb.search) + '" placeholder="Im Vokabelheft suchen…" />' +
          '<select class="select" id="nb-cefr">' + ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (c) { return '<option value="' + c + '"' + (nb.cefr === c ? ' selected' : '') + '>' + (c === 'all' ? 'Alle CEFR' : c) + '</option>'; }).join('') + '</select>' +
          '<select class="select" id="nb-topic">' + topics.map(function (t) { return '<option value="' + ui.esc(t) + '"' + (nb.topic === t ? ' selected' : '') + '>' + (t === 'all' ? 'Alle Themen' : ui.esc(t)) + '</option>'; }).join('') + '</select>' +
        '</div></div>'
      ) : '') +
      body;

    root.querySelectorAll('[data-nbm]').forEach(function (b) { b.addEventListener('click', function () { nb.mode = b.getAttribute('data-nbm'); nb.srsReveal = false; nb.fcFlipped = false; if (nb.mode === 'quiz') nb.quiz = null; renderNotebook(root); }); });
    var nsEl = root.querySelector('#nb-search'); if (nsEl) nsEl.addEventListener('input', function (e) { nb.search = e.target.value; renderNotebook(root); });
    var ncEl = root.querySelector('#nb-cefr'); if (ncEl) ncEl.addEventListener('change', function (e) { nb.cefr = e.target.value; renderNotebook(root); });
    var ntEl = root.querySelector('#nb-topic'); if (ntEl) ntEl.addEventListener('change', function (e) { nb.topic = e.target.value; renderNotebook(root); });
    root.querySelectorAll('#nb-add-btn').forEach(function (b) { b.addEventListener('click', function () { openAddWordModal(root); }); });
    root.querySelectorAll('[data-nb-play]').forEach(function (b) { b.addEventListener('click', function () { Audio().speak(b.getAttribute('data-nb-play'), { label: 'Vokabel' }); }); });
    root.querySelectorAll('[data-nb-learn]').forEach(function (b) { b.addEventListener('click', function () { Store().toggleNotebookLearned(b.getAttribute('data-nb-learn')); renderNotebook(root); }); });
    root.querySelectorAll('[data-nb-del]').forEach(function (b) { b.addEventListener('click', function () { Store().removeNotebookWord(b.getAttribute('data-nb-del')); renderNotebook(root); }); });

    var srsShow = root.querySelector('#nb-srs-show'); if (srsShow) srsShow.addEventListener('click', function () { nb.srsReveal = true; renderNotebook(root); });
    var srsPlay = root.querySelector('#nb-srs-play'); if (srsPlay && due[0]) srsPlay.addEventListener('click', function () { Audio().speak(due[0].display || due[0].word, { label: 'Wiederholung' }); });
    root.querySelectorAll('[data-srs-rate]').forEach(function (b) { b.addEventListener('click', function () { if (due[0]) Store().reviewNotebookWord(due[0].word, +b.getAttribute('data-srs-rate')); nb.srsReveal = false; renderNotebook(root); }); });

    var fc = root.querySelector('#nb-fc'); if (fc) fc.addEventListener('click', function () { nb.fcFlipped = !nb.fcFlipped; fc.classList.toggle('flipped'); });
    var fp = root.querySelector('#nb-fc-prev'), fn = root.querySelector('#nb-fc-next');
    if (fp) fp.addEventListener('click', function () { nb.fcIdx = Math.max(0, nb.fcIdx - 1); nb.fcFlipped = false; renderNotebook(root); });
    if (fn) fn.addEventListener('click', function () { nb.fcIdx++; nb.fcFlipped = false; renderNotebook(root); });

    root.querySelectorAll('[data-nb-qo]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-nb-qo'); nb.quiz.picked = i;
        if (i === nb.quiz.qs[nb.quiz.idx].ans) { nb.quiz.score++; Store().claimXp('nbq:' + Store().todayStr() + ':' + nb.quiz.idx + ':' + nb.quiz.qs[nb.quiz.idx].it.word, 4, 'Quiz richtig!', null, 'vocab'); }
        renderNotebook(root);
      });
    });
    var qn = root.querySelector('#nb-q-next'); if (qn) qn.addEventListener('click', function () { nb.quiz.idx++; nb.quiz.picked = null; renderNotebook(root); });
    var qr = root.querySelector('#nb-q-re'); if (qr) qr.addEventListener('click', function () { nb.quiz = null; renderNotebook(root); });
  }

  function openAddWordModal(root) {
    UI().openModal('Eigenes Wort speichern',
      '<div class="form-grid">' +
        '<label class="form-field"><span>Deutsches Wort</span><input class="input" id="mw-word" placeholder="z. B. Geduld" /></label>' +
        '<label class="form-field"><span>Mit Artikel (optional)</span><input class="input" id="mw-disp" placeholder="z. B. die Geduld" /></label>' +
        '<label class="form-field"><span>Englische Bedeutung</span><input class="input" id="mw-en" placeholder="e.g. patience" /></label>' +
        '<label class="form-field"><span>CEFR-Stufe</span><select class="select" id="mw-cefr"><option>A1</option><option>A2</option><option selected>B1</option><option>B2</option><option>C1</option><option>C2</option></select></label>' +
        '<label class="form-field"><span>Thema</span><input class="input" id="mw-topic" value="Alltag" /></label>' +
        '<label class="form-field"><span>Wortart</span><select class="select" id="mw-pos"><option>Nomen</option><option>Verb</option><option>Adjektiv</option><option>Adverb</option><option>Ausdruck</option></select></label>' +
        '<label class="form-field full"><span>Beispielsatz</span><input class="input" id="mw-ex" placeholder="Man braucht im Alltag viel Geduld." /></label>' +
      '</div>' +
      '<div class="row" style="margin-top:14px;justify-content:flex-end;"><button class="btn btn-primary" id="mw-save">Speichern</button></div>'
    );
    document.getElementById('mw-save').addEventListener('click', function () {
      var w = document.getElementById('mw-word').value.trim();
      var en = document.getElementById('mw-en').value.trim();
      if (!w || !en) { UI().toast('Bitte Wort und Bedeutung eingeben.', 'err'); return; }
      Store().addNotebookWord({
        word: w, display: document.getElementById('mw-disp').value.trim() || w, en: en,
        cefr: document.getElementById('mw-cefr').value, topic: document.getElementById('mw-topic').value.trim() || 'Allgemein',
        pos: document.getElementById('mw-pos').value, exampleSimple: document.getElementById('mw-ex').value.trim()
      });
      UI().closeModal();
      renderNotebook(root);
    });
  }

  window.KlangViewsLexikon = { renderLexikon: renderLexikon, renderNotebook: renderNotebook };
})();
