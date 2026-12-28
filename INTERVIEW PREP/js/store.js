/* =====================================================================
   KLANG 2.0 – State Store, Gaming Ranks, Anti-Farm XP, SM-2 Notebook & CMS
   ===================================================================== */
(function () {
  var STORAGE_KEY = 'klang_state_v2';
  var LEGACY_KEYS = ['klang_state_v1', 'pflegestart_state_v1'];

  var DEFAULT_RANKS = [
    { id: 'bronze', name: 'Bronze', minXp: 0, color: '#d97706', icon: 'shield' },
    { id: 'silver', name: 'Silver', minXp: 250, color: '#cbd5e1', icon: 'shield' },
    { id: 'gold', name: 'Gold', minXp: 650, color: '#fbbf24', icon: 'trophy' },
    { id: 'platinum', name: 'Platinum', minXp: 1250, color: '#67e8f9', icon: 'sparkles' },
    { id: 'diamond', name: 'Diamond', minXp: 2100, color: '#38bdf8', icon: 'star' },
    { id: 'master', name: 'Master', minXp: 3200, color: '#a78bfa', icon: 'flame' },
    { id: 'conqueror', name: 'Conqueror', minXp: 4800, color: '#f472b6', icon: 'trophy' }
  ];

  var DEFAULT_XP_RULES = {
    articleRead: 20,
    vocabFive: 15,
    listeningChallenge: 20,
    speakingChallenge: 25,
    writingExercise: 25,
    allDailyBonus: 30,
    weeklyChallenge: 100,
    monthlyChallenge: 150,
    dailySoftCap: 600
  };

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function weekKey() {
    var d = new Date();
    var onejan = new Date(d.getFullYear(), 0, 1);
    var wk = Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
    return d.getFullYear() + '-W' + String(wk).padStart(2, '0');
  }

  function monthKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }

  function defaultState() {
    return {
      version: 2,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      lastActiveDate: null,
      claimedXp: {},
      xpHistory: [],
      dailyLog: {},
      profile: {
        displayName: 'KLANG Learner',
        avatarColor: 'cyan',
        cefrLevel: 'B2',
        dailyGoalMin: 20,
        goalText: 'Sicher im deutschen Vorstellungsgespräch & Alltag sprechen',
        subscriptionTier: 'Free Preview'
      },
      prefs: {
        theme: 'dark',
        defaultLevel: 'b2',
        showTranslations: true,
        dailyVocabGoal: 10,
        voiceURI: '',
        speechRate: 1.0
      },
      bookmarks: [],
      practiced: {},
      notes: {},
      masteredVocab: {},
      learnedSentences: {},
      completedPw: {},
      pwQuizScores: {},
      completedListening: {},
      completedReading: {},
      writingDrafts: {},
      completedWriting: {},
      completedGrammar: {},
      shadowSessions: 0,
      speakingSessions: 0,
      mockHistory: [],
      weeklyScores: {},
      sevenDayDone: {},
      thirtyDayDone: {},
      checklistDone: {},
      unlockedBadges: {},
      roleplayDone: {},
      savedArticles: [],
      readArticles: {},
      articleQuizDone: {},
      notebook: [],
      dailyTasksV2: {},
      weeklyDoneV2: {},
      monthlyDoneV2: {},
      adminArticles: [],
      deletedArticleIds: [],
      adminLexikon: [],
      vocabVerifiedOverrides: {},
      adminChallenges: [],
      adminConfig: {
        xpRules: JSON.parse(JSON.stringify(DEFAULT_XP_RULES)),
        rankThresholds: JSON.parse(JSON.stringify(DEFAULT_RANKS)),
        newsEndpoint: '',
        premiumOverrides: {},
        showDemoLeaderboard: true
      }
    };
  }

  function deepMerge(target, src) {
    if (!src || typeof src !== 'object') return target;
    Object.keys(src).forEach(function (k) {
      if (Array.isArray(src[k])) {
        target[k] = src[k].slice();
      } else if (src[k] && typeof src[k] === 'object' && target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) {
        deepMerge(target[k], src[k]);
      } else {
        target[k] = src[k];
      }
    });
    return target;
  }

  var state = defaultState();
  var listeners = [];

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (var i = 0; i < LEGACY_KEYS.length; i++) {
          raw = localStorage.getItem(LEGACY_KEYS[i]);
          if (raw) break;
        }
      }
      if (raw) {
        var parsed = JSON.parse(raw);
        state = deepMerge(defaultState(), parsed);
        if (!Array.isArray(state.adminConfig.rankThresholds) || state.adminConfig.rankThresholds.length < 5) {
          state.adminConfig.rankThresholds = JSON.parse(JSON.stringify(DEFAULT_RANKS));
        }
        state.adminConfig.xpRules = deepMerge(JSON.parse(JSON.stringify(DEFAULT_XP_RULES)), state.adminConfig.xpRules);
        state.version = 2;
      }
    } catch (e) {
      state = defaultState();
    }
    syncStreakCheck();
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    listeners.forEach(function (fn) { try { fn(state); } catch (err) {} });
  }

  function syncStreakCheck() {
    if (!state.lastActiveDate) return;
    var today = todayStr();
    if (state.lastActiveDate === today) return;
    var last = new Date(state.lastActiveDate + 'T00:00:00');
    var now = new Date(today + 'T00:00:00');
    if (Math.round((now - last) / 86400000) > 1) state.streak = 0;
  }

  function ensureTodayLog() {
    var t = todayStr();
    if (!state.dailyLog[t]) state.dailyLog[t] = { xp: 0, vocab: 0, sentences: 0, speaking: 0, articles: 0, tasks: [] };
    return state.dailyLog[t];
  }

  function touchActivity() {
    var t = todayStr();
    if (state.lastActiveDate !== t) {
      if (state.lastActiveDate) {
        var diff = Math.round((new Date(t + 'T00:00:00') - new Date(state.lastActiveDate + 'T00:00:00')) / 86400000);
        state.streak = (diff === 1) ? (state.streak + 1) : 1;
      } else {
        state.streak = 1;
      }
      if (state.streak > (state.bestStreak || 0)) state.bestStreak = state.streak;
      state.lastActiveDate = t;
    }
  }

  function getXpRules() { return (state.adminConfig && state.adminConfig.xpRules) || DEFAULT_XP_RULES; }
  function getRankThresholds() { return ((state.adminConfig && state.adminConfig.rankThresholds) || DEFAULT_RANKS).slice().sort(function (a, b) { return a.minXp - b.minXp; }); }

  function getRank(xpOverride) {
    var xp = typeof xpOverride === 'number' ? xpOverride : state.xp;
    var ranks = getRankThresholds();
    var idx = 0;
    for (var i = 0; i < ranks.length; i++) if (xp >= ranks[i].minXp) idx = i;
    var cur = ranks[idx] || DEFAULT_RANKS[0];
    var next = ranks[idx + 1] || null;
    var pct = next && next.minXp > cur.minXp ? Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100) : 100;
    return {
      id: cur.id, level: idx + 1, title: cur.name, color: cur.color || '#22d3ee', icon: cur.icon || 'shield',
      minXp: cur.minXp, nextName: next ? next.name : 'Max', nextXp: next ? next.minXp : cur.minXp,
      xpToNext: next ? Math.max(0, next.minXp - xp) : 0, progressPct: Math.max(0, Math.min(100, pct))
    };
  }

  function claimXp(claimId, amount, reason, counterKey, category) {
    if (!amount || amount <= 0) return false;
    if (claimId && state.claimedXp[claimId]) return false;
    var log = ensureTodayLog();
    var cap = getXpRules().dailySoftCap || 600;
    if (log.xp >= cap && category !== 'bonus') {
      if (window.PflegeUI && window.PflegeUI.toast) window.PflegeUI.toast('Tägliches XP-Limit (' + cap + ' XP) erreicht.', '');
      return false;
    }
    if (claimId) state.claimedXp[claimId] = todayStr();
    return applyXp(amount, reason, counterKey, category || 'general');
  }

  function addXp(amount, reason, counterKey) {
    if (!amount || amount <= 0) return false;
    var log = ensureTodayLog();
    if (log.xp >= (getXpRules().dailySoftCap || 600)) return false;
    return applyXp(amount, reason, counterKey, counterKey || 'practice');
  }

  function applyXp(amount, reason, counterKey, category) {
    touchActivity();
    var prevRank = getRank();
    state.xp += amount;
    var log = ensureTodayLog();
    log.xp += amount;
    if (counterKey && typeof log[counterKey] === 'number') log[counterKey] += 1;
    state.xpHistory.unshift({ ts: Date.now(), date: todayStr(), amount: amount, reason: reason || 'Lernfortschritt', category: category || 'general' });
    if (state.xpHistory.length > 60) state.xpHistory = state.xpHistory.slice(0, 60);
    if (window.KlangAPI && window.KlangAPI.claimXpServerStub) window.KlangAPI.claimXpServerStub({ amount: amount, reason: reason, category: category });
    checkAchievements();
    save();
    var newRank = getRank();
    if (window.PflegeUI && window.PflegeUI.toast) {
      window.PflegeUI.toast('+' + amount + ' XP · ' + (reason || 'Weiter so!'), 'xp');
      if (newRank.level > prevRank.level) {
        if (window.PflegeUI.showRankUp) window.PflegeUI.showRankUp(prevRank, newRank);
        else window.PflegeUI.celebrate();
      }
    }
    return true;
  }

  function checkVocabBatchBonus() {
    var log = ensureTodayLog();
    var n = log.vocab || 0;
    if (n > 0 && n % 5 === 0) {
      claimXp('vocab-batch:' + todayStr() + ':' + Math.floor(n / 5), getXpRules().vocabFive || 15, '5 Vokabeln heute gelernt!', null, 'vocab');
    }
  }

  function toggleBookmark(id, metaLabel) {
    var idx = state.bookmarks.indexOf(id), added = false;
    if (idx === -1) { state.bookmarks.unshift(id); added = true; } else state.bookmarks.splice(idx, 1);
    save();
    if (window.PflegeUI && window.PflegeUI.toast) window.PflegeUI.toast(added ? ('Gespeichert: ' + (metaLabel || 'Lesezeichen')) : 'Aus Gespeichert entfernt', added ? 'ok' : '');
    return added;
  }
  function isBookmarked(id) { return state.bookmarks.indexOf(id) !== -1; }

  function toggleSavedArticle(id) {
    var idx = state.savedArticles.indexOf(id), added = false;
    if (idx === -1) { state.savedArticles.unshift(id); added = true; } else state.savedArticles.splice(idx, 1);
    save();
    if (window.PflegeUI && window.PflegeUI.toast) window.PflegeUI.toast(added ? 'Artikel gespeichert!' : 'Artikel entfernt', added ? 'ok' : '');
    return added;
  }
  function isArticleSaved(id) { return state.savedArticles.indexOf(id) !== -1; }

  function toggleMap(mapName, id, xpAmount, reason, counterKey) {
    if (!state[mapName]) state[mapName] = {};
    var nowOn = !state[mapName][id];
    if (nowOn) {
      state[mapName][id] = true;
      if (xpAmount) claimXp(mapName + ':' + id, xpAmount, reason, counterKey, mapName);
      else { checkAchievements(); save(); }
      if (counterKey === 'vocab') checkVocabBatchBonus();
    } else {
      delete state[mapName][id];
      save();
    }
    return nowOn;
  }

  function findNotebookIndex(word) {
    var key = String(word || '').trim().toLowerCase();
    return state.notebook.findIndex(function (w) { return String(w.word || '').trim().toLowerCase() === key; });
  }

  function addNotebookWord(entry) {
    if (!entry || !entry.word) return false;
    if (findNotebookIndex(entry.word) !== -1) {
      if (window.PflegeUI) window.PflegeUI.toast('Bereits im Vokabelheft: ' + (entry.display || entry.word), '');
      return false;
    }
    var item = {
      word: String(entry.word).trim(), display: entry.display || entry.word, en: entry.en || '—',
      cefr: entry.cefr || 'Unklar', pos: entry.pos || 'Wort', topic: entry.topic || 'Allgemein',
      article: entry.article || '', plural: entry.plural || '', grammarNote: entry.grammarNote || '',
      synonyms: Array.isArray(entry.synonyms) ? entry.synonyms : [], antonyms: Array.isArray(entry.antonyms) ? entry.antonyms : [],
      exampleSimple: entry.exampleSimple || '', exampleSimpleEn: entry.exampleSimpleEn || '',
      exampleAdvanced: entry.exampleAdvanced || '', exampleAdvancedEn: entry.exampleAdvancedEn || '',
      addedAt: todayStr(), learned: false, srsInterval: 0, srsEase: 2.5, srsReps: 0, nextReview: todayStr()
    };
    state.notebook.unshift(item);
    var log = ensureTodayLog();
    log.vocab = (log.vocab || 0) + 1;
    checkVocabBatchBonus();
    checkAchievements();
    save();
    if (window.PflegeUI) window.PflegeUI.toast('Im Vokabelheft gespeichert: ' + item.display, 'ok');
    return true;
  }

  function removeNotebookWord(word) {
    var idx = findNotebookIndex(word);
    if (idx !== -1) { state.notebook.splice(idx, 1); save(); }
  }
  function isInNotebook(word) { return findNotebookIndex(word) !== -1; }

  function reviewNotebookWord(word, rating) {
    var idx = findNotebookIndex(word);
    if (idx === -1) return null;
    var w = state.notebook[idx];
    var interval = w.srsInterval || 0, ease = w.srsEase || 2.5, reps = w.srsReps || 0;
    if (rating === 0) { reps = 0; interval = 1; ease = Math.max(1.3, ease - 0.2); }
    else if (rating === 1) { reps += 1; interval = Math.max(1, interval === 0 ? 1 : Math.round(interval * 1.2)); ease = Math.max(1.3, ease - 0.14); }
    else if (rating === 2) { reps += 1; interval = reps === 1 ? 1 : (reps === 2 ? 4 : Math.round(interval * ease)); }
    else { reps += 1; interval = reps === 1 ? 3 : Math.round(interval * ease * 1.3); ease = Math.min(3.2, ease + 0.15); }
    var nd = new Date(); nd.setDate(nd.getDate() + interval);
    w.srsInterval = interval; w.srsEase = Math.round(ease * 100) / 100; w.srsReps = reps;
    w.nextReview = nd.getFullYear() + '-' + String(nd.getMonth() + 1).padStart(2, '0') + '-' + String(nd.getDate()).padStart(2, '0');
    if (reps >= 2 && rating >= 2) w.learned = true;
    if (rating >= 2) claimXp('srs:' + todayStr() + ':' + w.word.toLowerCase(), 3, 'Wiederholt: ' + w.display, null, 'vocab');
    save();
    return w;
  }

  function getDueNotebookWords() {
    var t = todayStr();
    return state.notebook.filter(function (w) { return !w.nextReview || w.nextReview <= t; });
  }

  function toggleNotebookLearned(word) {
    var idx = findNotebookIndex(word);
    if (idx === -1) return;
    state.notebook[idx].learned = !state.notebook[idx].learned;
    if (state.notebook[idx].learned) claimXp('nb-learned:' + word.toLowerCase(), 5, 'Wort gelernt: ' + state.notebook[idx].display, null, 'vocab');
    else save();
  }

  function setNote(id, text) { if (text && text.trim()) state.notes[id] = text; else delete state.notes[id]; save(); }
  function setPref(key, value) { state.prefs[key] = value; save(); }
  function setProfile(patch) { deepMerge(state.profile, patch); save(); }

  function getAllArticles(includeDrafts) {
    var base = (window.PflegeData && window.PflegeData.newsArticles) || [];
    var deleted = state.deletedArticleIds || [];
    var overrides = state.adminArticles || [];
    var premOv = (state.adminConfig && state.adminConfig.premiumOverrides) || {};
    var map = {}, list = [];
    base.forEach(function (a) {
      if (deleted.indexOf(a.id) !== -1) return;
      var copy = Object.assign({}, a);
      if (typeof premOv[a.id] === 'boolean') copy.isPremium = premOv[a.id];
      map[a.id] = copy; list.push(copy);
    });
    overrides.forEach(function (a) {
      var copy = Object.assign({}, a);
      if (typeof premOv[a.id] === 'boolean') copy.isPremium = premOv[a.id];
      if (map[a.id]) {
        var idx = list.findIndex(function (x) { return x.id === a.id; });
        if (idx !== -1) list[idx] = copy;
      } else list.unshift(copy);
      map[a.id] = copy;
    });
    return includeDrafts ? list : list.filter(function (a) { return a.status !== 'draft'; });
  }

  function getAllLexikon() {
    var base = (window.PflegeData && window.PflegeData.lexikon) || [];
    var custom = state.adminLexikon || [];
    var verOv = state.vocabVerifiedOverrides || {};
    var map = {}, out = [];
    custom.forEach(function (x) {
      var c = Object.assign({}, x);
      if (typeof verOv[c.id] === 'boolean') c.verified = verOv[c.id];
      map[c.id] = true; out.push(c);
    });
    base.forEach(function (x) {
      if (map[x.id]) return;
      var c = Object.assign({}, x);
      if (typeof verOv[c.id] === 'boolean') c.verified = verOv[c.id];
      out.push(c);
    });
    return out;
  }

  function checkAchievements() {
    var j = window.PflegeData && window.PflegeData.journey;
    if (!j || !j.achievements) return;
    var metrics = getMetrics();
    j.achievements.forEach(function (ach) {
      if (state.unlockedBadges[ach.id]) return;
      if ((metrics[ach.metric] || 0) >= ach.target) {
        state.unlockedBadges[ach.id] = true;
        if (window.PflegeUI && window.PflegeUI.toast) {
          window.PflegeUI.toast('Erfolg freigeschaltet: ' + ach.title, 'ok');
          window.PflegeUI.celebrate();
        }
      }
    });
  }

  function getMetrics() {
    var empPracticed = 0, schPracticed = 0;
    Object.keys(state.practiced).forEach(function (k) {
      if (k.indexOf('emp-') === 0) empPracticed++;
      if (k.indexOf('sch-') === 0) schPracticed++;
    });
    return {
      xp: state.xp, streak: state.streak, bestStreak: state.bestStreak || state.streak,
      empPracticed: empPracticed, schPracticed: schPracticed, totalPracticed: empPracticed + schPracticed,
      vocabMastered: Object.keys(state.masteredVocab).length,
      notebookCount: state.notebook.length,
      notebookLearned: state.notebook.filter(function (w) { return w.learned; }).length,
      articlesRead: Object.keys(state.readArticles).length,
      savedArticles: state.savedArticles.length,
      sentencesLearned: Object.keys(state.learnedSentences).length,
      pwDone: Object.keys(state.completedPw).length,
      listeningDone: Object.keys(state.completedListening).length,
      readingDone: Object.keys(state.completedReading).length,
      writingDone: Object.keys(state.completedWriting).length,
      grammarDone: Object.keys(state.completedGrammar).length,
      shadowSessions: state.shadowSessions || 0,
      speakingSessions: state.speakingSessions || 0,
      mockCount: (state.mockHistory || []).length,
      bookmarks: state.bookmarks.length,
      thirtyDays: Object.keys(state.thirtyDayDone).length,
      sevenDays: Object.keys(state.sevenDayDone).length,
      checklistDone: Object.keys(state.checklistDone).length,
      weeklyTests: Object.keys(state.weeklyScores).length
    };
  }

  function exportJSON() { return JSON.stringify(state, null, 2); }
  function importJSON(str) { state = deepMerge(defaultState(), JSON.parse(str)); save(); }
  function resetAll() { state = defaultState(); save(); }
  function subscribe(fn) { listeners.push(fn); }

  load();

  window.PflegeStore = {
    getState: function () { return state; },
    DEFAULT_RANKS: DEFAULT_RANKS, DEFAULT_XP_RULES: DEFAULT_XP_RULES,
    todayStr: todayStr, weekKey: weekKey, monthKey: monthKey,
    ensureTodayLog: ensureTodayLog, getXpRules: getXpRules, getRankThresholds: getRankThresholds,
    getRank: getRank, getMetrics: getMetrics, claimXp: claimXp, addXp: addXp, save: save,
    toggleBookmark: toggleBookmark, isBookmarked: isBookmarked,
    toggleSavedArticle: toggleSavedArticle, isArticleSaved: isArticleSaved,
    toggleMap: toggleMap,
    addNotebookWord: addNotebookWord, removeNotebookWord: removeNotebookWord,
    isInNotebook: isInNotebook, reviewNotebookWord: reviewNotebookWord,
    getDueNotebookWords: getDueNotebookWords, toggleNotebookLearned: toggleNotebookLearned,
    setNote: setNote, setPref: setPref, setProfile: setProfile,
    getAllArticles: getAllArticles, getAllLexikon: getAllLexikon,
    checkAchievements: checkAchievements,
    exportJSON: exportJSON, importJSON: importJSON, resetAll: resetAll, subscribe: subscribe
  };
})();
