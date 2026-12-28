/* =====================================================================
   KLANG 2.0 – KLANG Daily (German News & Interactive Reading Studio)
   Click-any-word lookup · Sentence-synced TTS (0.75x–1.5x) · A1–C2
   ===================================================================== */
(function () {
  var UI = function () { return window.PflegeUI; };
  var Store = function () { return window.PflegeStore; };
  var Audio = function () { return window.PflegeAudio; };
  var Lex = function () { return window.KlangLexikon; };

  var NEWS_CATS = [
    'Deutschland Aktuell', 'Politik & Gesellschaft', 'Kultur & Traditionen',
    'Essen & Küche', 'Wetter & Klima', 'Technik & Innovation',
    'Gesundheit & Lebensstil', 'Reisen & Tourismus', 'Bildung & Ausbildung',
    'Alltag in Deutschland', 'Sport & Unterhaltung', 'Umwelt & Nachhaltigkeit'
  ];

  var ns = {
    cefr: 'all',
    cat: 'all',
    tab: 'all', // 'all' | 'saved'
    search: '',
    activeId: null,
    rate: 1.0,
    activeSentIdx: -1,
    isPlaying: false,
    showEnSummary: true,
    answers: {},
    liveArticles: [],
    liveStatus: null
  };

  function getCombinedArticles() {
    var local = Store().getAllArticles(false);
    return (ns.liveArticles || []).concat(local);
  }

  function renderDaily(root) {
    var ui = UI(), st = Store().getState(), all = getCombinedArticles();

    if (ns.activeId) {
      var art = all.find(function (a) { return a.id === ns.activeId; });
      if (art) { renderArticleReader(root, art); return; }
      ns.activeId = null;
    }

    // Two daily picks (rotate gently based on date without fabricating news dates!)
    var dayNum = Math.floor(Date.now() / 86400000);
    var picks = all.length >= 2
      ? [all[dayNum % all.length], all[(dayNum + 5) % all.length]]
      : all.slice(0, 2);

    var q = ns.search.trim().toLowerCase();
    var filtered = all.filter(function (a) {
      if (ns.tab === 'saved' && !Store().isArticleSaved(a.id)) return false;
      if (ns.cefr !== 'all' && a.cefr !== ns.cefr) return false;
      if (ns.cat !== 'all' && a.category !== ns.cat) return false;
      if (q && (a.headline + ' ' + a.summaryEn + ' ' + a.category + ' ' + (a.paragraphs || []).join(' ')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    var readCount = Object.keys(st.readArticles || {}).length;
    var endpoint = (st.adminConfig && st.adminConfig.newsEndpoint) || '';

    var feedBanner = '';
    if (ns.liveStatus && ns.liveStatus.ok) {
      feedBanner = '<div class="card-soft row-between" style="margin-bottom:14px;border-color:rgba(52,211,153,0.4);"><span class="small" style="color:var(--emerald);">● ' + ui.esc(ns.liveStatus.message) + '</span><button class="btn sm" id="nd-refresh-feed">' + ui.icon('refresh') + ' Neu laden</button></div>';
    } else if (endpoint) {
      feedBanner = '<div class="tip-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;"><span><strong>Hinweis Live-Feed:</strong> ' + ui.esc((ns.liveStatus && ns.liveStatus.message) || 'Live-Nachrichten können abgerufen werden.') + '</span><button class="btn sm" id="nd-refresh-feed">' + ui.icon('refresh') + ' Live abrufen</button></div>';
    } else {
      feedBanner = '<div class="tip-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;"><span><strong>Transparenz:</strong> Es ist aktuell kein Live-Nachrichten-API-Endpunkt verbunden. Du liest kuratierte, zeitlose <strong>KLANG-Lernartikel</strong> (keine erfundenen Tagesmeldungen oder Fake-Daten). Im <a href="#/admin" style="color:var(--cyan);font-weight:700;">Admin-Bereich</a> können Nafihkhan &amp; Fidha neue Artikel veröffentlichen oder eine öffentliche Feed-URL eintragen.</span></div>';
    }

    root.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<h2>KLANG Daily – German News &amp; Reading</h2>' +
          '<p>Tippe auf <strong>jedes deutsche Wort</strong> im Artikel für ein sofortiges Wörterbuch-Popup. Mit automatischem Vorlesen (<strong>0.75x – 1.5x</strong>) &amp; Verständnisfragen.</p>' +
        '</div>' +
        '<div class="row">' +
          '<span class="badge badge-emerald">' + readCount + ' gelesen</span>' +
          '<div class="tabs">' +
            '<button class="tab-btn ' + (ns.tab === 'all' ? 'active' : '') + '" data-ntab="all">Alle (' + all.length + ')</button>' +
            '<button class="tab-btn ' + (ns.tab === 'saved' ? 'active' : '') + '" data-ntab="saved">Gespeichert (' + st.savedArticles.length + ')</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      feedBanner +

      (ns.tab === 'all' && !q && ns.cefr === 'all' && ns.cat === 'all' && picks.length ? (
        '<section style="margin-bottom:20px;">' +
          '<div class="row-between" style="margin-bottom:10px;"><h3 style="font-size:1.08rem;">Heute empfohlen (2 Leseimpulse)</h3><span class="xs muted">A1–C2 abgestuft · Täglich wechselnde Auswahl</span></div>' +
          '<div class="grid-2">' + picks.map(function (a) { return articleCardHtml(a, true); }).join('') + '</div>' +
        '</section>'
      ) : '') +

      '<div class="card filter-bar">' +
        '<div class="filter-top">' +
          '<input class="input input-search" id="nd-search" type="search" value="' + ui.esc(ns.search) + '" placeholder="Artikel, Thema oder Stichwort suchen…" />' +
          '<div class="chips-scroll">' +
            ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (lv) {
              return '<button class="chip ' + (ns.cefr === lv ? 'active' : '') + '" data-ncefr="' + lv + '">' + (lv === 'all' ? 'Alle CEFR' : lv) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="chips-scroll">' +
          '<button class="chip ' + (ns.cat === 'all' ? 'active' : '') + '" data-ncat="all">Alle Themen</button>' +
          NEWS_CATS.map(function (c) {
            return '<button class="chip ' + (ns.cat === c ? 'active' : '') + '" data-ncat="' + ui.esc(c) + '">' + ui.esc(c) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="grid-auto">' +
        (filtered.length ? filtered.map(function (a) { return articleCardHtml(a, false); }).join('') : '<div class="card empty-hint" style="grid-column:1/-1;">Keine Artikel für diesen Filter gefunden.</div>') +
      '</div>';

    var sEl = root.querySelector('#nd-search');
    if (sEl) {
      var t;
      sEl.addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(function () { ns.search = e.target.value; renderDaily(root); }, 180); });
    }
    root.querySelectorAll('[data-ntab]').forEach(function (b) { b.addEventListener('click', function () { ns.tab = b.getAttribute('data-ntab'); renderDaily(root); }); });
    root.querySelectorAll('[data-ncefr]').forEach(function (b) { b.addEventListener('click', function () { ns.cefr = b.getAttribute('data-ncefr'); renderDaily(root); }); });
    root.querySelectorAll('[data-ncat]').forEach(function (b) { b.addEventListener('click', function () { ns.cat = b.getAttribute('data-ncat'); renderDaily(root); }); });
    root.querySelectorAll('[data-open-art]').forEach(function (b) {
      b.addEventListener('click', function () {
        ns.activeId = b.getAttribute('data-open-art');
        ns.activeSentIdx = -1;
        ns.isPlaying = false;
        Audio().stop();
        renderDaily(root);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    var rf = root.querySelector('#nd-refresh-feed');
    if (rf) {
      rf.addEventListener('click', function () {
        rf.disabled = true;
        window.KlangAPI.fetchLiveNews(endpoint).then(function (res) {
          ns.liveStatus = res;
          ns.liveArticles = res.ok ? res.articles : [];
          ui.toast(res.message, res.ok ? 'ok' : '');
          renderDaily(root);
        });
      });
    }
  }

  function articleCardHtml(a, featured) {
    var ui = UI(), st = Store().getState();
    var isRead = !!(st.readArticles && st.readArticles[a.id]);
    var isSaved = Store().isArticleSaved(a.id);
    var srcLabel = a.sourceType === 'live' ? (a.sourceName + (a.publishedAt ? ' · ' + a.publishedAt : ''))
      : (a.sourceType === 'admin' ? 'Admin-Veröffentlichung' : 'KLANG Redaktion · Lernartikel');

    return '<button class="card interactive news-card ' + (a.isPremium ? 'premium-card' : '') + '" data-open-art="' + ui.esc(a.id) + '" style="text-align:left;">' +
      (featured ? '<div class="news-card-accent"></div>' : '') +
      '<div class="row-between" style="width:100%;">' +
        '<div class="row" style="gap:5px;">' +
          '<span class="cefr-pill cefr-' + ui.esc(a.cefr) + '">' + ui.esc(a.cefr) + '</span>' +
          '<span class="badge">' + ui.esc(a.category) + '</span>' +
          (a.isPremium ? '<span class="badge badge-amber">Plus Preview</span>' : '') +
        '</div>' +
        '<div class="row" style="gap:5px;">' +
          (isRead ? '<span class="badge badge-emerald">' + ui.icon('check') + ' Gelesen</span>' : '') +
          (isSaved ? '<span style="color:var(--amber);">' + ui.icon('bookmarkFill') + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<h3 style="font-size:' + (featured ? '1.18rem' : '1.04rem') + ';">' + ui.esc(a.headline) + '</h3>' +
      '<p class="small muted">' + ui.esc(a.summaryEn) + '</p>' +
      '<div class="row-between xs muted" style="width:100%;margin-top:auto;padding-top:4px;">' +
        '<span>' + ui.esc(srcLabel) + '</span>' +
        '<span>' + (a.readMin || 3) + ' Min · ' + ui.icon('volume') + ' Audio</span>' +
      '</div>' +
    '</button>';
  }

  function renderArticleReader(root, art) {
    var ui = UI(), st = Store().getState();
    var isSaved = Store().isArticleSaved(art.id);
    var isRead = !!(st.readArticles && st.readArticles[art.id]);
    var xpAmount = (Store().getXpRules().articleRead || 20);

    // Flatten paragraphs into individually highlightable sentences
    var allSentences = [];
    var paraHtml = (art.paragraphs || []).map(function (p) {
      var sents = Audio().splitSentences(p);
      var inner = sents.map(function (sent) {
        var idx = allSentences.length;
        allSentences.push(sent);
        var cls = 'art-sentence' + (idx === ns.activeSentIdx ? ' speaking-now' : '');
        return '<span class="' + cls + '" data-sidx="' + idx + '">' + Lex().tokenizeSentenceHtml(sent) + '</span> ';
      }).join('');
      return '<p>' + inner + '</p>';
    }).join('');

    var sourceLine = art.sourceType === 'live'
      ? (art.sourceName + (art.publishedAt ? ' · ' + art.publishedAt : ''))
      : (art.sourceName + ' · ' + (art.editorialLabel || 'Zeitloser Lernartikel'));

    root.innerHTML =
      '<div class="row-between" style="margin-bottom:14px;">' +
        '<button class="btn sm" id="ar-back">← Alle Artikel</button>' +
        '<div class="row">' +
          '<button class="btn sm ' + (isSaved ? 'btn-amber' : '') + '" id="ar-save">' + ui.icon(isSaved ? 'bookmarkFill' : 'bookmark') + (isSaved ? ' Gespeichert' : ' Artikel speichern') + '</button>' +
          '<button class="btn sm ' + (isRead ? 'btn-emerald' : 'btn-primary') + '" id="ar-done">' + ui.icon('check') + (isRead ? ' Gelesen' : ' Als gelesen (+' + xpAmount + ' XP)') + '</button>' +
        '</div>' +
      '</div>' +

      '<article class="card stack">' +
        '<div>' +
          '<div class="row" style="gap:6px;margin-bottom:8px;">' +
            '<span class="cefr-pill cefr-' + ui.esc(art.cefr) + '">' + ui.esc(art.cefr) + '</span>' +
            '<span class="badge badge-cyan">' + ui.esc(art.category) + '</span>' +
            '<span class="badge">' + (art.readMin || 3) + ' Min Lesezeit</span>' +
            (art.isPremium ? '<span class="badge badge-amber">Plus Preview (frei testbar)</span>' : '') +
          '</div>' +
          '<h2 style="font-size:clamp(1.35rem,2.5vw,1.9rem);">' + ui.esc(art.headline) + '</h2>' +
          '<div class="xs muted" style="margin-top:6px;">Quelle: ' + ui.esc(sourceLine) + (art.sourceUrl ? ' · <a href="' + ui.esc(art.sourceUrl) + '" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);">Originalquelle ↗</a>' : '') + '</div>' +
        '</div>' +

        '<!-- Automatic Audio Player -->' +
        '<div class="news-audio-bar">' +
          '<div class="row">' +
            '<button class="btn sm btn-primary" id="ar-play">' + ui.icon(ns.isPlaying ? 'pause' : 'play') + (ns.isPlaying ? ' Stopp' : ' Artikel anhören') + '</button>' +
            '<button class="icon-btn sm" id="ar-prev-s" title="Vorheriger Satz">‹</button>' +
            '<button class="icon-btn sm" id="ar-rep-s" title="Aktuellen Satz wiederholen">' + ui.icon('repeat') + '</button>' +
            '<button class="icon-btn sm" id="ar-next-s" title="Nächster Satz">›</button>' +
          '</div>' +
          '<div class="row">' +
            '<span class="xs muted">Tempo:</span>' +
            '<div class="speed-pills">' +
              [0.75, 1, 1.25, 1.5].map(function (r) {
                return '<button class="speed-pill ' + (Math.abs(ns.rate - r) < 0.04 ? 'active' : '') + '" data-ar-rate="' + r + '">' + r + 'x</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="xs muted" style="width:100%;">' + (art.audioUrl ? 'Studio-Audio verfügbar' : 'Vorlesen über Browser-Stimme (de-DE) · Jeder Satz wird live markiert') + '</div>' +
        '</div>' +

        (art.audioUrl ? '<audio controls src="' + ui.esc(art.audioUrl) + '" style="width:100%;"></audio>' : '') +

        '<div class="card-soft row-between" style="padding:10px 14px;">' +
          '<span class="small secondary"><strong>Englische Kurzfassung:</strong> ' + (ns.showEnSummary ? ui.esc(art.summaryEn) : '<em>Ausgeblendet</em>') + '</span>' +
          '<button class="chip" id="ar-en-toggle">' + (ns.showEnSummary ? 'Verbergen' : 'Zeigen') + '</button>' +
        '</div>' +

        '<div class="tip-box"><span><strong>Interaktives Lesen:</strong> Klicke oder tippe auf <em>jedes deutsche Wort</em> im Text, um Bedeutung, CEFR-Stufe, Synonyme, Beispiele &amp; Speichern sofort im Popup zu öffnen!</span></div>' +

        '<div class="article-reader" id="ar-reader">' + paraHtml + '</div>' +

        ((art.vocab && art.vocab.length) ? (
          '<div>' +
            '<h3 style="font-size:1.02rem;margin-bottom:8px;">Schlüsselvokabeln (zum Speichern anklicken)</h3>' +
            '<div class="vocab-pills">' +
              art.vocab.map(function (v) {
                var bare = String(v.word || '').replace(/^(der|die|das)\s+/i, '');
                var inNb = Store().isInNotebook(bare);
                return '<button class="chip ' + (inNb ? 'active' : '') + '" data-ar-kv="' + ui.esc(bare) + '" data-ar-kven="' + ui.esc(v.en) + '" data-ar-kvcefr="' + ui.esc(v.cefr || art.cefr) + '"><strong>' + ui.esc(v.word) + '</strong> · ' + ui.esc(v.en) + (inNb ? ' ✓' : ' +') + '</button>';
              }).join('') +
            '</div>' +
          '</div>'
        ) : '') +

        renderQuizBlock('Leseverstehen', art.id, 'r', art.questions || []) +
        renderQuizBlock('Hörverstehen', art.id, 'l', art.listeningQuestions || []) +
      '</article>';

    // Bind clickable words!
    Lex().bindClickableWords(root.querySelector('#ar-reader'));

    root.querySelector('#ar-back').addEventListener('click', function () {
      Audio().stop(); Lex().closePopup(); ns.activeId = null; ns.isPlaying = false; ns.activeSentIdx = -1; renderDaily(root);
    });
    root.querySelector('#ar-save').addEventListener('click', function () { Store().toggleSavedArticle(art.id); renderArticleReader(root, art); });
    root.querySelector('#ar-done').addEventListener('click', function () {
      var st2 = Store().getState();
      if (!st2.readArticles[art.id]) {
        st2.readArticles[art.id] = Store().todayStr();
        var log = Store().ensureTodayLog(); log.articles = (log.articles || 0) + 1;
        Store().claimXp('article:' + art.id, xpAmount, 'Artikel gelesen: ' + art.headline.slice(0, 28), null, 'reading');
        Store().save();
      }
      renderArticleReader(root, art);
    });
    root.querySelector('#ar-en-toggle').addEventListener('click', function () { ns.showEnSummary = !ns.showEnSummary; renderArticleReader(root, art); });

    function highlightSent(idx) {
      ns.activeSentIdx = idx;
      root.querySelectorAll('[data-sidx]').forEach(function (el) {
        el.classList.toggle('speaking-now', +el.getAttribute('data-sidx') === idx);
      });
      var curEl = root.querySelector('[data-sidx="' + idx + '"]');
      if (curEl && curEl.scrollIntoView) {
        try { curEl.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
      }
    }

    function playFrom(startIdx) {
      ns.isPlaying = true;
      var btn = root.querySelector('#ar-play');
      if (btn) btn.innerHTML = ui.icon('square') + ' Stopp';
      Audio().speakSentenceList(allSentences, {
        startIndex: Math.max(0, startIdx),
        rate: ns.rate,
        label: art.cefr + ' Artikel',
        onItemStart: function (i) { highlightSent(i); },
        onComplete: function () {
          ns.isPlaying = false;
          ns.activeSentIdx = -1;
          var b2 = root.querySelector('#ar-play');
          if (b2) b2.innerHTML = ui.icon('play') + ' Artikel anhören';
          root.querySelectorAll('[data-sidx]').forEach(function (el) { el.classList.remove('speaking-now'); });
        }
      });
    }

    root.querySelector('#ar-play').addEventListener('click', function () {
      if (ns.isPlaying) { Audio().stop(); ns.isPlaying = false; this.innerHTML = ui.icon('play') + ' Artikel anhören'; }
      else playFrom(ns.activeSentIdx >= 0 ? ns.activeSentIdx : 0);
    });
    root.querySelector('#ar-prev-s').addEventListener('click', function () { playFrom(Math.max(0, ns.activeSentIdx - 1)); });
    root.querySelector('#ar-next-s').addEventListener('click', function () { playFrom(Math.min(allSentences.length - 1, ns.activeSentIdx + 1)); });
    root.querySelector('#ar-rep-s').addEventListener('click', function () {
      var idx = Math.max(0, ns.activeSentIdx);
      highlightSent(idx);
      Audio().speak(allSentences[idx], { rate: ns.rate, label: 'Satz ' + (idx + 1) });
    });
    root.querySelectorAll('[data-ar-rate]').forEach(function (b) {
      b.addEventListener('click', function () {
        ns.rate = parseFloat(b.getAttribute('data-ar-rate'));
        Audio().setRate(ns.rate);
        root.querySelectorAll('[data-ar-rate]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    root.querySelectorAll('[data-ar-kv]').forEach(function (b) {
      b.addEventListener('click', function () {
        var w = b.getAttribute('data-ar-kv');
        if (Store().isInNotebook(w)) { Lex().showPopupFor(b, w); return; }
        var found = Lex().lookupWord(w);
        if (found && found.entry) Store().addNotebookWord(found.entry);
        else Store().addNotebookWord({ word: w, display: w, en: b.getAttribute('data-ar-kven'), cefr: b.getAttribute('data-ar-kvcefr'), topic: art.category });
        renderArticleReader(root, art);
      });
    });
    root.querySelectorAll('[data-aq-oi]').forEach(function (b) {
      b.addEventListener('click', function () {
        var kind = b.getAttribute('data-aq-kind');
        var qi = +b.getAttribute('data-aq-qi');
        var oi = +b.getAttribute('data-aq-oi');
        var qArr = kind === 'l' ? (art.listeningQuestions || []) : (art.questions || []);
        ns.answers[art.id + ':' + kind + ':' + qi] = oi;
        if (oi === qArr[qi].answer) {
          var amt = kind === 'l' ? (Store().getXpRules().listeningChallenge || 20) : 10;
          Store().claimXp('aq:' + art.id + ':' + kind + ':' + qi, kind === 'l' && qi === 0 ? amt : 8, (kind === 'l' ? 'Hörfrage' : 'Lesefrage') + ' richtig!', null, kind === 'l' ? 'listening' : 'reading');
        }
        renderArticleReader(root, art);
      });
    });
  }

  function renderQuizBlock(heading, artId, kind, list) {
    if (!list.length) return '';
    var ui = UI();
    return '<div class="card-soft stack">' +
      '<h3>' + ui.esc(heading) + '</h3>' +
      list.map(function (q, qi) {
        var picked = ns.answers[artId + ':' + kind + ':' + qi];
        return '<div class="stack-sm">' +
          '<div style="font-weight:600;font-size:0.93rem;">' + (qi + 1) + '. ' + ui.esc(q.q) + '</div>' +
          q.options.map(function (opt, oi) {
            var cls = picked !== undefined ? (oi === q.answer ? 'correct' : (oi === picked ? 'wrong' : '')) : '';
            return '<button class="quiz-opt ' + cls + '" data-aq-kind="' + kind + '" data-aq-qi="' + qi + '" data-aq-oi="' + oi + '" ' + (picked !== undefined ? 'disabled' : '') + '><span class="quiz-key">' + String.fromCharCode(65 + oi) + '</span><span>' + ui.esc(opt) + '</span></button>';
          }).join('') +
          (picked !== undefined ? '<div class="xs secondary">' + ui.esc(q.explain || '') + '</div>' : '') +
        '</div>';
      }).join('') +
    '</div>';
  }

  window.KlangViewsNews = {
    NEWS_CATS: NEWS_CATS,
    renderDaily: renderDaily,
    openArticle: function (id) { ns.activeId = id; window.location.hash = '#/daily'; }
  };
})();
