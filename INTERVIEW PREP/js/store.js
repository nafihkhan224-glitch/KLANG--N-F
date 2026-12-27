/* =====================================================================
   KLANG – LocalStorage State, XP, Streaks & Progress Store
   ===================================================================== */
(function () {
  var STORAGE_KEY = 'klang_state_v1';
  var LEGACY_KEY = 'pflegestart_state_v1';

  var RANKS = [
    { minXp: 0, level: 1, title: 'KLANG-Starter' },
    { minXp: 150, level: 2, title: 'Stations-Entdecker' },
    { minXp: 400, level: 3, title: 'B2-Kandidat' },
    { minXp: 750, level: 4, title: 'Pflege-Talent' },
    { minXp: 1200, level: 5, title: 'Stationsprofi' },
    { minXp: 1800, level: 6, title: 'Interview-Star' },
    { minXp: 2600, level: 7, title: 'Ausbildungs-Champion' },
    { minXp: 3600, level: 8, title: 'KLANG-Meister' }
  ];

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function defaultState() {
    return {
      version: 1,
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      dailyLog: {}, // { 'YYYY-MM-DD': { xp, vocab, sentences, speaking, tasks: [] } }
      prefs: {
        theme: 'dark',
        defaultLevel: 'b2', // 'b1' | 'b2' | 'b2p'
        showTranslations: true,
        dailyVocabGoal: 10,
        voiceURI: '',
        speechRate: 0.95
      },
      bookmarks: [],      // array of string keys like 'emp-001', 'sch-010', 's-005', 'v-012'
      practiced: {},      // { id: true }
      notes: {},          // { id: 'text' }
      masteredVocab: {},  // { id: true }
      learnedSentences: {}, // { id: true }
      completedPw: {},    // { id: true }
      pwQuizScores: {},   // { id: number }
      completedListening: {}, // { id: true }
      completedReading: {},   // { id: true }
      writingDrafts: {},  // { id: 'text' }
      completedWriting: {}, // { id: true }
      completedGrammar: {}, // { id: true }
      shadowSessions: 0,
      speakingSessions: 0,
      mockHistory: [],    // [{ date, mode, count, avgScore }]
      weeklyScores: {},   // { testId: { score, total, date } }
      sevenDayDone: {},   // { 'day-1': true }
      thirtyDayDone: {},  // { 'd-01': true }
      checklistDone: {},  // { id: true }
      unlockedBadges: {}, // { id: true }
      roleplayDone: {}    // { id: true }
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
      var raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        state = deepMerge(defaultState(), parsed);
      }
    } catch (e) {
      state = defaultState();
    }
    syncStreakCheck();
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    listeners.forEach(function (fn) {
      try { fn(state); } catch (err) {}
    });
  }

  function syncStreakCheck() {
    if (!state.lastActiveDate) return;
    var today = todayStr();
    if (state.lastActiveDate === today) return;
    var last = new Date(state.lastActiveDate + 'T00:00:00');
    var now = new Date(today + 'T00:00:00');
    var diffDays = Math.round((now - last) / 86400000);
    if (diffDays > 1) {
      state.streak = 0;
    }
  }

  function ensureTodayLog() {
    var t = todayStr();
    if (!state.dailyLog[t]) {
      state.dailyLog[t] = { xp: 0, vocab: 0, sentences: 0, speaking: 0, tasks: [] };
    }
    return state.dailyLog[t];
  }

  function touchActivity() {
    var t = todayStr();
    if (state.lastActiveDate !== t) {
      if (state.lastActiveDate) {
        var last = new Date(state.lastActiveDate + 'T00:00:00');
        var now = new Date(t + 'T00:00:00');
        var diff = Math.round((now - last) / 86400000);
        state.streak = (diff === 1) ? (state.streak + 1) : 1;
      } else {
        state.streak = 1;
      }
      state.lastActiveDate = t;
    }
  }

  function addXp(amount, reason, counterKey) {
    if (!amount || amount <= 0) return;
    touchActivity();
    var prevRank = getRank();
    state.xp += amount;
    var log = ensureTodayLog();
    log.xp += amount;
    if (counterKey && typeof log[counterKey] === 'number') {
      log[counterKey] += 1;
    }
    checkAchievements();
    save();
    var newRank = getRank();
    if (window.PflegeUI && window.PflegeUI.toast) {
      window.PflegeUI.toast('+' + amount + ' XP · ' + (reason || 'Weiter so!'), 'xp');
      if (newRank.level > prevRank.level) {
        window.PflegeUI.celebrate();
        window.PflegeUI.toast('Level Up! Level ' + newRank.level + ': ' + newRank.title, 'ok');
      }
    }
  }

  function getRank() {
    var r = RANKS[0];
    for (var i = 0; i < RANKS.length; i++) {
      if (state.xp >= RANKS[i].minXp) r = RANKS[i];
    }
    var next = null;
    for (var j = 0; j < RANKS.length; j++) {
      if (RANKS[j].minXp > state.xp) { next = RANKS[j]; break; }
    }
    var pct = 100;
    if (next) {
      pct = Math.round(((state.xp - r.minXp) / (next.minXp - r.minXp)) * 100);
    }
    return {
      level: r.level,
      title: r.title,
      minXp: r.minXp,
      nextXp: next ? next.minXp : r.minXp,
      progressPct: Math.max(0, Math.min(100, pct))
    };
  }

  function toggleBookmark(id, metaLabel) {
    var idx = state.bookmarks.indexOf(id);
    var added = false;
    if (idx === -1) {
      state.bookmarks.unshift(id);
      added = true;
    } else {
      state.bookmarks.splice(idx, 1);
    }
    save();
    if (window.PflegeUI && window.PflegeUI.toast) {
      window.PflegeUI.toast(added ? ('Gespeichert: ' + (metaLabel || 'Lesezeichen')) : 'Aus Gespeichert entfernt', added ? 'ok' : '');
    }
    return added;
  }

  function isBookmarked(id) {
    return state.bookmarks.indexOf(id) !== -1;
  }

  function toggleMap(mapName, id, xpAmount, reason, counterKey) {
    if (!state[mapName]) state[mapName] = {};
    var nowOn = !state[mapName][id];
    if (nowOn) {
      state[mapName][id] = true;
      if (xpAmount) addXp(xpAmount, reason, counterKey);
      else { checkAchievements(); save(); }
    } else {
      delete state[mapName][id];
      save();
    }
    return nowOn;
  }

  function setNote(id, text) {
    if (text && text.trim()) {
      state.notes[id] = text;
    } else {
      delete state.notes[id];
    }
    save();
  }

  function setPref(key, value) {
    state.prefs[key] = value;
    save();
  }

  function checkAchievements() {
    var j = window.PflegeData && window.PflegeData.journey;
    if (!j || !j.achievements) return;
    var metrics = getMetrics();
    j.achievements.forEach(function (ach) {
      if (state.unlockedBadges[ach.id]) return;
      var val = metrics[ach.metric] || 0;
      if (val >= ach.target) {
        state.unlockedBadges[ach.id] = true;
        if (window.PflegeUI && window.PflegeUI.toast) {
          window.PflegeUI.toast('Erfolg freigeschaltet: ' + ach.title, 'ok');
          window.PflegeUI.celebrate();
        }
      }
    });
  }

  function getMetrics() {
    var empPracticed = 0;
    var schPracticed = 0;
    Object.keys(state.practiced).forEach(function (k) {
      if (k.indexOf('emp-') === 0) empPracticed++;
      if (k.indexOf('sch-') === 0) schPracticed++;
    });
    return {
      xp: state.xp,
      streak: state.streak,
      empPracticed: empPracticed,
      schPracticed: schPracticed,
      totalPracticed: empPracticed + schPracticed,
      vocabMastered: Object.keys(state.masteredVocab).length,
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

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(str) {
    var parsed = JSON.parse(str);
    state = deepMerge(defaultState(), parsed);
    save();
  }

  function resetAll() {
    state = defaultState();
    save();
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  load();

  window.PflegeStore = {
    getState: function () { return state; },
    todayStr: todayStr,
    ensureTodayLog: ensureTodayLog,
    getRank: getRank,
    getMetrics: getMetrics,
    addXp: addXp,
    save: save,
    toggleBookmark: toggleBookmark,
    isBookmarked: isBookmarked,
    toggleMap: toggleMap,
    setNote: setNote,
    setPref: setPref,
    checkAchievements: checkAchievements,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetAll: resetAll,
    subscribe: subscribe
  };
})();
