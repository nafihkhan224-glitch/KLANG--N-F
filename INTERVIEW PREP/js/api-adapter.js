/* =====================================================================
   KLANG 2.0 – Backend & Live News Feed Adapter
   Zero secrets in frontend code. Graceful fallback on GitHub Pages.
   ===================================================================== */
(function () {
  function fetchWithTimeout(url, ms) {
    return new Promise(function (resolve, reject) {
      var controller = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (controller) controller.abort();
        reject(new Error('Zeitüberschreitung beim Abrufen der Quelle.'));
      }, ms || 5500);
      fetch(url, controller ? { signal: controller.signal, headers: { Accept: 'application/json' } } : undefined)
        .then(function (res) {
          clearTimeout(timer);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(resolve)
        .catch(function (err) {
          clearTimeout(timer);
          reject(err);
        });
    });
  }

  function sanitizeArticle(raw, idx) {
    if (!raw || !raw.headline) return null;
    var paragraphs = Array.isArray(raw.paragraphs)
      ? raw.paragraphs.filter(Boolean)
      : (raw.body ? String(raw.body).split(/\n\n+/).filter(Boolean) : (raw.summary ? [String(raw.summary)] : []));
    return {
      id: String(raw.id || ('live-' + idx)),
      headline: String(raw.headline),
      category: String(raw.category || 'Deutschland Aktuell'),
      cefr: /^(A1|A2|B1|B2|C1|C2)$/.test(raw.cefr) ? raw.cefr : 'B2',
      readMin: Number(raw.readMin) || Math.max(2, Math.ceil(paragraphs.join(' ').split(/\s+/).length / 130)),
      sourceType: 'live',
      sourceName: String(raw.sourceName || 'Externe Nachrichtenquelle'),
      sourceUrl: /^https?:\/\//i.test(raw.sourceUrl || '') ? raw.sourceUrl : '',
      publishedAt: raw.publishedAt ? String(raw.publishedAt) : '',
      summaryEn: String(raw.summaryEn || 'Live German article loaded from your configured public endpoint.'),
      paragraphs: paragraphs,
      vocab: Array.isArray(raw.vocab) ? raw.vocab : [],
      audioUrl: /^https?:\/\//i.test(raw.audioUrl || '') ? raw.audioUrl : '',
      questions: Array.isArray(raw.questions) ? raw.questions : [],
      listeningQuestions: Array.isArray(raw.listeningQuestions) ? raw.listeningQuestions : [],
      isPremium: !!raw.isPremium,
      status: 'published'
    };
  }

  // Fetches live news ONLY from an explicitly configured CORS-safe public JSON endpoint.
  // Never exposes API keys in the browser.
  function fetchLiveNews(endpointUrl) {
    var url = (endpointUrl || '').trim();
    if (!url) {
      return Promise.resolve({
        ok: false,
        reason: 'no_endpoint',
        message: 'Kein Live-Nachrichten-Endpunkt konfiguriert. Es werden kuratierte KLANG-Lernartikel und im Admin-Bereich veröffentlichte Artikel angezeigt.',
        articles: []
      });
    }
    if (!/^https?:\/\//i.test(url)) {
      return Promise.resolve({
        ok: false,
        reason: 'invalid_url',
        message: 'Die konfigurierte Feed-URL muss mit https:// oder http:// beginnen.',
        articles: []
      });
    }
    return fetchWithTimeout(url, 6000)
      .then(function (data) {
        var list = Array.isArray(data) ? data : (Array.isArray(data && data.articles) ? data.articles : []);
        var cleaned = list.map(sanitizeArticle).filter(Boolean);
        if (!cleaned.length) {
          return {
            ok: false,
            reason: 'empty',
            message: 'Die Quelle lieferte aktuell keine Artikel zurück. Fallback auf KLANG-Redaktionsartikel.',
            articles: []
          };
        }
        return {
          ok: true,
          reason: 'live',
          message: cleaned.length + ' Live-Artikel erfolgreich geladen.',
          articles: cleaned
        };
      })
      .catch(function (err) {
        return {
          ok: false,
          reason: 'network_error',
          message: 'Frische Nachrichten konnten nicht abgerufen werden (' + (err && err.message ? err.message : 'Netzwerkfehler') + '). Fallback auf kuratierte KLANG-Lernartikel aktiv.',
          articles: []
        };
      });
  }

  // Backend integration status (ready for future Supabase / REST API auth + XP verification)
  function getStatus() {
    var st = window.PflegeStore && window.PflegeStore.getState();
    var endpoint = (st && st.adminConfig && st.adminConfig.newsEndpoint) || '';
    return {
      mode: 'local-static',
      hosting: 'GitHub Pages compatible',
      xpVerification: 'client-anti-farm (server-ready via claim_id)',
      newsEndpointConfigured: !!endpoint,
      newsEndpoint: endpoint
    };
  }

  // Placeholder sync hook for future authenticated backend
  function claimXpServerStub(payload) {
    return Promise.resolve({ synced: false, mode: 'local', payload: payload });
  }

  window.KlangAPI = {
    fetchLiveNews: fetchLiveNews,
    getStatus: getStatus,
    claimXpServerStub: claimXpServerStub
  };
})();
