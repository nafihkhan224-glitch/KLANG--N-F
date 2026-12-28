/* =====================================================================
   KLANG 2.0 – Smart Dictionary Engine & Interactive Word Popup
   Supports umlaut folding, typo tolerance (Levenshtein), and click-any-word
   ===================================================================== */
(function () {
  var popupEl = null;
  var backdropEl = null;
  var lastWordEl = null;

  function ui() { return window.PflegeUI; }
  function store() { return window.PflegeStore; }
  function audio() { return window.PflegeAudio; }

  function normalizeDe(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim();
  }

  function stripPunct(w) {
    return String(w || '').replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß-]+$/g, '');
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var matrix = [];
    for (var i = 0; i <= b.length; i++) matrix[i] = [i];
    for (var j = 0; j <= a.length; j++) matrix[0][j] = j;
    for (i = 1; i <= b.length; i++) {
      for (j = 1; j <= a.length; j++) {
        var cost = a[j - 1] === b[i - 1] ? 0 : 1;
        matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + cost);
      }
    }
    return matrix[b.length][a.length];
  }

  function buildUnifiedIndex() {
    var lex = store().getAllLexikon();
    var out = lex.map(function (x) { return Object.assign({ source: 'lexikon' }, x); });
    var seen = {};
    out.forEach(function (x) { seen[x.word.toLowerCase()] = true; });

    // Merge existing 330 Medical Vocabulary entries seamlessly
    var med = (window.PflegeData && window.PflegeData.vocabulary) || [];
    med.forEach(function (v) {
      var bare = String(v.de || '').replace(/^(der|die|das)\s+/i, '').trim();
      var key = bare.toLowerCase();
      if (!bare || seen[key]) return;
      seen[key] = true;
      var art = (v.article || '').toLowerCase();
      var gender = art === 'der' ? 'maskulin' : (art === 'die' ? 'feminin' : (art === 'das' ? 'neutral' : ''));
      out.push({
        id: v.id,
        source: 'pflege-vocab',
        word: bare,
        display: v.de,
        en: v.en,
        cefr: 'B1–B2',
        cefrNote: 'Fachwortschatz Pflege (nicht einzeln nach A1–C2 klassifiziert)',
        pos: art ? 'Nomen' : 'Ausdruck',
        article: art,
        plural: v.plural || '',
        gender: gender,
        prateritum: '',
        perfekt: '',
        auxiliary: '',
        separable: '',
        reflexive: '',
        prepositions: [],
        comparative: '',
        superlative: '',
        grammarNote: v.verbs && v.verbs.length ? ('Typische Wendungen: ' + v.verbs.join(', ')) : '',
        synonyms: [],
        antonyms: [],
        collocations: v.verbs || [],
        wordFamily: [],
        exampleSimple: v.example || '',
        exampleSimpleEn: v.exampleEn || '',
        exampleAdvanced: '',
        exampleAdvancedEn: '',
        topic: v.cat || 'Pflege',
        verified: true
      });
    });
    return out;
  }

  // Exact + inflection-aware lookup for clicked words inside articles
  function lookupWord(rawToken) {
    var clean = stripPunct(rawToken);
    if (!clean) return null;
    var low = clean.toLowerCase();
    var idx = buildUnifiedIndex();

    // 1. Exact lemma match
    var exact = idx.find(function (e) { return e.word.toLowerCase() === low; });
    if (exact) return { entry: exact, matchKind: 'exact', query: clean };

    // 2. Match inside plural or wordFamily or collocations
    var fam = idx.find(function (e) {
      var plBare = String(e.plural || '').replace(/^die\s+/i, '').toLowerCase();
      if (plBare && plBare === low) return true;
      if (e.prateritum && e.prateritum.toLowerCase().indexOf(low) !== -1) return true;
      if (e.perfekt && e.perfekt.toLowerCase().indexOf(low) !== -1) return true;
      return (e.wordFamily || []).some(function (wf) { return wf.toLowerCase() === low; });
    });
    if (fam) return { entry: fam, matchKind: 'related', query: clean };

    // 3. Light German suffix stripping (inflected adjectives/nouns/verbs)
    var suffixes = ['ungen', 'chen', 'heit', 'keit', 'sten', 'stem', 'ster', 'end', 'ern', 'eln', 'ten', 'tet', 'est', 'en', 'er', 'es', 'em', 'e', 'n', 's', 't'];
    for (var s = 0; s < suffixes.length; s++) {
      var suf = suffixes[s];
      if (low.length > suf.length + 3 && low.slice(-suf.length) === suf) {
        var stem = low.slice(0, -suf.length);
        var m = idx.find(function (e) {
          var el = e.word.toLowerCase();
          return el === stem || el === stem + 'en' || el === stem + 'n' || el === stem + 'e';
        });
        if (m) return { entry: m, matchKind: 'heuristic', query: clean };
      }
    }

    // 4. Close typo/fuzzy match (only small edit distance)
    var best = null, bestD = 99;
    var normQ = normalizeDe(low);
    idx.forEach(function (e) {
      if (Math.abs(e.word.length - clean.length) > 2) return;
      var d = levenshtein(normQ, normalizeDe(e.word));
      if (d < bestD) { bestD = d; best = e; }
    });
    var threshold = clean.length <= 5 ? 1 : 2;
    if (best && bestD <= threshold) return { entry: best, matchKind: 'fuzzy', query: clean };

    // 5. Honest miss (never fabricate meanings!)
    return { entry: null, matchKind: 'missing', query: clean };
  }

  function searchLexikon(query, filters) {
    filters = filters || {};
    var idx = buildUnifiedIndex();
    var q = String(query || '').trim().toLowerCase();
    var normQ = normalizeDe(q);

    var filtered = idx.filter(function (e) {
      if (filters.pos && filters.pos !== 'all' && e.pos !== filters.pos) return false;
      if (filters.cefr && filters.cefr !== 'all' && String(e.cefr || '').indexOf(filters.cefr) === -1) return false;
      if (filters.topic && filters.topic !== 'all' && e.topic !== filters.topic) return false;
      return true;
    });

    if (!q) return { results: filtered.slice(0, 60), total: filtered.length, suggestion: null };

    var scored = [];
    filtered.forEach(function (e) {
      var w = e.word.toLowerCase();
      var nw = normalizeDe(w);
      var en = (e.en || '').toLowerCase();
      var syn = (e.synonyms || []).join(' ').toLowerCase();
      var fam = (e.wordFamily || []).join(' ').toLowerCase();
      var score = 0;

      if (w === q || nw === normQ) score = 100;
      else if (w.indexOf(q) === 0 || nw.indexOf(normQ) === 0) score = 85;
      else if (en === q) score = 80;
      else if (en.indexOf(q) === 0) score = 68;
      else if (w.indexOf(q) !== -1 || nw.indexOf(normQ) !== -1) score = 58;
      else if (en.indexOf(q) !== -1) score = 48;
      else if (syn.indexOf(q) !== -1 || fam.indexOf(q) !== -1) score = 38;
      else if (normQ.length >= 3) {
        var dist = levenshtein(normQ, nw);
        var maxDist = normQ.length <= 5 ? 1 : (normQ.length <= 8 ? 2 : 3);
        if (dist <= maxDist) score = 30 - dist * 6;
      }
      if (score > 0) scored.push({ item: e, score: score });
    });

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.word.length - b.item.word.length;
    });

    var suggestion = null;
    if (!scored.length && normQ.length >= 3) {
      var closest = null, minD = 99;
      idx.forEach(function (e) {
        var d = levenshtein(normQ, normalizeDe(e.word));
        if (d < minD) { minD = d; closest = e.word; }
      });
      if (minD <= 3) suggestion = closest;
    }

    return {
      results: scored.slice(0, 60).map(function (s) { return s.item; }),
      total: scored.length,
      suggestion: suggestion
    };
  }

  function tokenizeSentenceHtml(sentence) {
    var parts = sentence.split(/(\s+)/);
    return parts.map(function (tok) {
      if (!tok || /^\s+$/.test(tok)) return tok;
      if (!/[A-Za-zÄÖÜäöüß]/.test(tok)) return ui().esc(tok);
      var m = tok.match(/^([^A-Za-zÄÖÜäöüß]*)([A-Za-zÄÖÜäöüß-]+)([^A-Za-zÄÖÜäöüß]*)$/);
      if (!m) return ui().esc(tok);
      return ui().esc(m[1]) + '<span class="art-word" role="button" tabindex="0" data-word="' + ui().esc(m[2]) + '">' + ui().esc(m[2]) + '</span>' + ui().esc(m[3]);
    }).join('');
  }

  function closePopup() {
    if (popupEl) { popupEl.remove(); popupEl = null; }
    if (backdropEl) { backdropEl.remove(); backdropEl = null; }
    if (lastWordEl) { lastWordEl.classList.remove('selected'); lastWordEl = null; }
  }

  function showPopupFor(wordEl, rawWord) {
    closePopup();
    var res = lookupWord(rawWord);
    if (!res) return;
    if (wordEl) { wordEl.classList.add('selected'); lastWordEl = wordEl; }

    backdropEl = document.createElement('div');
    backdropEl.className = 'word-popup-backdrop';
    backdropEl.addEventListener('click', closePopup);

    popupEl = document.createElement('div');
    popupEl.className = 'word-popup';
    popupEl.setAttribute('role', 'dialog');
    popupEl.setAttribute('aria-label', 'Wörterbuch: ' + res.query);

    var e = res.entry;
    var saved = e ? store().isInNotebook(e.word) : false;

    if (!e) {
      var enc = encodeURIComponent(res.query);
      popupEl.innerHTML =
        '<div class="row-between" style="margin-bottom:8px;">' +
          '<h3 style="font-size:1.25rem;">' + ui().esc(res.query) + '</h3>' +
          '<button class="icon-btn sm" id="wp-close">' + ui().icon('x') + '</button>' +
        '</div>' +
        '<div class="card-soft small secondary" style="margin-bottom:10px;">Dieses Wort ist noch nicht in der verifizierten KLANG-Datenbank. Wir erfinden keine unbestätigten Bedeutungen.</div>' +
        '<div class="row">' +
          '<button class="btn sm btn-primary" id="wp-speak">' + ui().icon('volume') + ' Anhören</button>' +
          '<a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://www.dwds.de/wb/' + enc + '">DWDS ↗</a>' +
          '<a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://de.wiktionary.org/wiki/' + enc + '">Wiktionary ↗</a>' +
        '</div>';
    } else {
      var matchBadge = res.matchKind === 'exact' ? '' :
        (res.matchKind === 'related' ? '<span class="badge badge-cyan">Verwandte Form von „' + ui().esc(e.word) + '“</span>' :
         '<span class="badge badge-amber">Vermutete Grundform (prüfen)</span>');

      var cefrCls = 'cefr-' + (String(e.cefr || '').match(/A1|A2|B1|B2|C1|C2/) || ['B1'])[0];
      var gramBits = [];
      if (e.pos === 'Nomen' && e.plural) gramBits.push('Plural: ' + e.plural);
      if (e.pos === 'Nomen' && e.gender) gramBits.push(e.gender);
      if (e.pos === 'Verb' && e.prateritum) gramBits.push(e.prateritum + ' · ' + e.perfekt);
      if (e.pos === 'Verb' && e.separable) gramBits.push(e.separable);
      if (e.pos === 'Adjektiv' && e.comparative) gramBits.push(e.comparative + ' · ' + e.superlative);

      popupEl.innerHTML =
        '<div class="row-between" style="align-items:flex-start;">' +
          '<div>' +
            '<div class="row" style="gap:5px;margin-bottom:4px;">' +
              '<span class="cefr-pill ' + cefrCls + '">' + ui().esc(e.cefr) + '</span>' +
              '<span class="badge">' + ui().esc(e.pos) + '</span>' +
              matchBadge +
            '</div>' +
            '<h3 style="font-size:1.3rem;">' + ui().articleSpan(e.display || e.word) + '</h3>' +
            '<div style="font-weight:600;color:var(--cyan);margin-top:2px;">' + ui().esc(e.en) + '</div>' +
          '</div>' +
          '<button class="icon-btn sm" id="wp-close">' + ui().icon('x') + '</button>' +
        '</div>' +
        (gramBits.length ? '<div class="xs muted" style="margin-top:6px;">' + ui().esc(gramBits.join(' · ')) + '</div>' : '') +
        (e.grammarNote ? '<div class="xs secondary" style="margin-top:4px;">' + ui().esc(e.grammarNote) + '</div>' : '') +
        ((e.synonyms && e.synonyms.length) || (e.antonyms && e.antonyms.length) ? (
          '<div class="card-soft xs" style="margin-top:10px;padding:9px 11px;">' +
            (e.synonyms && e.synonyms.length ? '<div><strong>Synonyme:</strong> ' + ui().esc(e.synonyms.join(', ')) + '</div>' : '') +
            (e.antonyms && e.antonyms.length ? '<div style="margin-top:3px;"><strong>Gegenteile:</strong> ' + ui().esc(e.antonyms.join(', ')) + '</div>' : '') +
          '</div>'
        ) : '') +
        (e.exampleSimple ? (
          '<div class="card-soft xs" style="margin-top:8px;padding:9px 11px;">' +
            '<div style="font-weight:600;color:var(--text-primary);">' + ui().esc(e.exampleSimple) + '</div>' +
            '<div class="muted">' + ui().esc(e.exampleSimpleEn) + '</div>' +
            (e.exampleAdvanced ? '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--divider);font-weight:600;color:var(--text-primary);">' + ui().esc(e.exampleAdvanced) + '</div><div class="muted">' + ui().esc(e.exampleAdvancedEn) + '</div>' : '') +
          '</div>'
        ) : '') +
        '<div class="row" style="margin-top:12px;">' +
          '<button class="btn sm btn-primary" id="wp-speak">' + ui().icon('volume') + ' Anhören</button>' +
          '<button class="btn sm ' + (saved ? 'btn-emerald' : '') + '" id="wp-save">' + ui().icon(saved ? 'check' : 'bookmark') + (saved ? ' Im Heft' : ' Speichern') + '</button>' +
          '<a class="btn sm btn-ghost" target="_blank" rel="noopener noreferrer" href="https://www.dwds.de/wb/' + encodeURIComponent(e.word) + '">DWDS ↗</a>' +
        '</div>' +
        (e.cefrNote ? '<div class="xs muted" style="margin-top:8px;opacity:0.8;">' + ui().esc(e.cefrNote) + '</div>' : '');
    }

    document.body.appendChild(backdropEl);
    document.body.appendChild(popupEl);

    // Position near word on desktop
    if (window.innerWidth > 640 && wordEl) {
      var rect = wordEl.getBoundingClientRect();
      var pw = popupEl.offsetWidth || 380;
      var ph = popupEl.offsetHeight || 320;
      var left = Math.min(window.innerWidth - pw - 14, Math.max(14, rect.left - pw / 3));
      var top = rect.bottom + 10;
      if (top + ph > window.innerHeight - 14) {
        top = Math.max(14, rect.top - ph - 10);
      }
      popupEl.style.left = left + 'px';
      popupEl.style.top = top + 'px';
    }

    var cl = popupEl.querySelector('#wp-close'); if (cl) cl.addEventListener('click', closePopup);
    var sp = popupEl.querySelector('#wp-speak'); if (sp) sp.addEventListener('click', function () { audio().speak(e ? (e.display || e.word) : res.query, { label: 'Aussprache' }); });
    var sv = popupEl.querySelector('#wp-save');
    if (sv && e) {
      sv.addEventListener('click', function () {
        if (store().isInNotebook(e.word)) {
          store().removeNotebookWord(e.word);
          sv.classList.remove('btn-emerald');
          sv.innerHTML = ui().icon('bookmark') + ' Speichern';
          ui().toast('Aus Vokabelheft entfernt', '');
        } else {
          store().addNotebookWord(e);
          sv.classList.add('btn-emerald');
          sv.innerHTML = ui().icon('check') + ' Im Heft';
        }
      });
    }
  }

  function bindClickableWords(container) {
    if (!container) return;
    container.querySelectorAll('.art-word').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        showPopupFor(el, el.getAttribute('data-word'));
      });
      el.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          showPopupFor(el, el.getAttribute('data-word'));
        }
      });
    });
  }

  window.KlangLexikon = {
    buildUnifiedIndex: buildUnifiedIndex,
    lookupWord: lookupWord,
    searchLexikon: searchLexikon,
    tokenizeSentenceHtml: tokenizeSentenceHtml,
    showPopupFor: showPopupFor,
    closePopup: closePopup,
    bindClickableWords: bindClickableWords
  };
})();
