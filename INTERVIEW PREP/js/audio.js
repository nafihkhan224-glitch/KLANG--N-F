/* =====================================================================
   KLANG – Web Speech API TTS, Multi-Speaker Player, Shadowing & Recorder
   ===================================================================== */
(function () {
  var synth = window.speechSynthesis || null;
  var voices = [];
  var isPaused = false;
  var isSpeaking = false;
  var activeQueue = null; // cancellation token
  var currentRate = 0.95;
  var currentLabel = '';
  var currentPreview = '';
  var uiCallback = null;

  var mediaRecorder = null;
  var recChunks = [];
  var recStream = null;
  var recUrl = null;
  var recStart = 0;

  function loadVoices() {
    if (!synth) return [];
    voices = synth.getVoices() || [];
    return voices;
  }

  function getGermanVoices() {
    var all = voices.length ? voices : loadVoices();
    var de = all.filter(function (v) { return /^de(-|_|$)/i.test(v.lang); });
    return de.length ? de : all;
  }

  function pickVoice(preferredURI, offsetIdx) {
    var de = getGermanVoices();
    if (!de.length) return null;
    if (offsetIdx && offsetIdx > 0 && de.length > 1) {
      return de[offsetIdx % de.length];
    }
    var uri = preferredURI || (window.PflegeStore && window.PflegeStore.getState().prefs.voiceURI);
    if (uri) {
      var found = de.find(function (v) { return v.voiceURI === uri; });
      if (found) return found;
    }
    // Prefer natural de-DE voices
    var best = de.find(function (v) { return v.lang === 'de-DE' && /google|microsoft|anna|petra|katja|conrad|hedda|stefan/i.test(v.name); });
    return best || de.find(function (v) { return v.lang === 'de-DE'; }) || de[0];
  }

  if (synth && typeof synth.onvoiceschanged !== 'undefined') {
    synth.onvoiceschanged = loadVoices;
  }
  loadVoices();

  function updateUI() {
    if (uiCallback) {
      uiCallback({ isSpeaking: isSpeaking, isPaused: isPaused, label: currentLabel, preview: currentPreview, rate: currentRate });
    }
    var bar = document.getElementById('floating-audio');
    var topStop = document.getElementById('btn-audio-stop-top');
    var faLabel = document.getElementById('fa-label');
    var faPreview = document.getElementById('fa-preview');
    var faRate = document.getElementById('fa-rate-btn');
    if (bar) {
      bar.classList.toggle('hidden', !isSpeaking);
      if (faLabel) faLabel.textContent = isPaused ? 'Pausiert' : (currentLabel || 'Audio spielt…');
      if (faPreview) faPreview.textContent = currentPreview || '';
      if (faRate) faRate.textContent = currentRate.toFixed(2).replace(/\.00$/, '.0') + 'x';
    }
    if (topStop) topStop.classList.toggle('hidden', !isSpeaking);
  }

  function stop() {
    activeQueue = null;
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    isSpeaking = false;
    isPaused = false;
    currentLabel = '';
    currentPreview = '';
    updateUI();
  }

  function togglePause() {
    if (!synth || !isSpeaking) return;
    if (isPaused) {
      try { synth.resume(); } catch (e) {}
      isPaused = false;
    } else {
      try { synth.pause(); } catch (e) {}
      isPaused = true;
    }
    updateUI();
  }

  function cycleRate() {
    var rates = [0.75, 1.0, 1.25, 1.5];
    var idx = rates.findIndex(function (r) { return Math.abs(r - currentRate) < 0.08; });
    currentRate = rates[(idx + 1) % rates.length];
    if (window.PflegeStore) window.PflegeStore.setPref('speechRate', currentRate);
    updateUI();
    return currentRate;
  }

  function setRate(r) {
    currentRate = r;
    if (window.PflegeStore) window.PflegeStore.setPref('speechRate', currentRate);
    updateUI();
  }

  function speak(text, opts) {
    opts = opts || {};
    if (!synth) {
      if (window.PflegeUI) window.PflegeUI.toast('Sprachausgabe wird in diesem Browser nicht unterstützt.', 'err');
      return;
    }
    stop();
    if (!text) return;

    var token = { cancelled: false };
    activeQueue = token;
    var rate = opts.rate || (window.PflegeStore && window.PflegeStore.getState().prefs.speechRate) || currentRate;
    currentRate = rate;
    currentLabel = opts.label || 'Vorlesen (Deutsch)';
    currentPreview = text;
    isSpeaking = true;
    isPaused = false;
    updateUI();

    var utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'de-DE';
    utt.rate = rate;
    utt.pitch = opts.pitch || 1;
    var v = pickVoice(opts.voiceURI, opts.voiceOffset || 0);
    if (v) utt.voice = v;

    utt.onend = function () {
      if (activeQueue !== token || token.cancelled) return;
      isSpeaking = false;
      isPaused = false;
      updateUI();
      if (opts.onEnd) opts.onEnd();
    };
    utt.onerror = function () {
      if (activeQueue !== token || token.cancelled) return;
      isSpeaking = false;
      isPaused = false;
      updateUI();
    };

    try {
      synth.speak(utt);
    } catch (e) {
      isSpeaking = false;
      updateUI();
    }
  }

  // Play a multi-item sequence (dialogue lines or shadowing chunks)
  function playSequence(items, opts) {
    opts = opts || {};
    if (!synth) {
      if (window.PflegeUI) window.PflegeUI.toast('Sprachausgabe wird in diesem Browser nicht unterstützt.', 'err');
      return;
    }
    stop();
    var token = { cancelled: false };
    activeQueue = token;
    var idx = opts.startIndex || 0;
    isSpeaking = true;
    isPaused = false;
    currentLabel = opts.label || 'Dialog läuft…';
    if (opts.rate) currentRate = opts.rate;
    updateUI();

    function next() {
      if (activeQueue !== token || token.cancelled) return;
      if (idx >= items.length) {
        isSpeaking = false;
        isPaused = false;
        updateUI();
        if (opts.onComplete) opts.onComplete();
        return;
      }
      var item = items[idx];
      currentPreview = item.text;
      if (item.label) currentLabel = item.label;
      updateUI();
      if (opts.onItemStart) opts.onItemStart(idx, item);

      var utt = new SpeechSynthesisUtterance(item.text);
      utt.lang = 'de-DE';
      utt.rate = item.rate || currentRate || 0.95;
      utt.pitch = item.pitch || 1;
      var v = pickVoice(null, item.voiceOffset || 0);
      if (v) utt.voice = v;

      var proceed = function () {
        if (activeQueue !== token || token.cancelled) return;
        var gap = item.pauseMs || 350;
        if (opts.onItemPause && gap >= 600) opts.onItemPause(idx, item, gap);
        setTimeout(function () {
          if (activeQueue !== token || token.cancelled) return;
          idx++;
          next();
        }, gap);
      };

      utt.onend = proceed;
      utt.onerror = proceed;
      try {
        synth.speak(utt);
      } catch (e) {
        proceed();
      }
    }
    next();
  }

  function splitSentences(text) {
    if (!text) return [];
    var parts = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
    return parts.map(function (s) { return s.trim(); }).filter(Boolean);
  }

  // Audio Recording (MediaRecorder API)
  function isRecordingSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }

  function startRecording(onStatus) {
    if (!isRecordingSupported()) {
      return Promise.reject(new Error('Mikrofon-Aufnahme wird von diesem Browser/Kontext nicht unterstützt. Nutzen Sie HTTPS oder localhost in Chrome/Edge/Firefox.'));
    }
    stopRecording(true);
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      recStream = stream;
      recChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      recStart = Date.now();
      mediaRecorder.ondataavailable = function (e) {
        if (e.data && e.data.size > 0) recChunks.push(e.data);
      };
      mediaRecorder.start();
      if (onStatus) onStatus('recording');
      return { stream: stream };
    });
  }

  function stopRecording(discard) {
    return new Promise(function (resolve) {
      if (!mediaRecorder || mediaRecorder.state === 'inactive') {
        cleanupStream();
        resolve(null);
        return;
      }
      var durationSec = Math.max(1, Math.round((Date.now() - recStart) / 1000));
      mediaRecorder.onstop = function () {
        cleanupStream();
        if (discard || !recChunks.length) {
          resolve(null);
          return;
        }
        var blob = new Blob(recChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        if (recUrl) {
          try { URL.revokeObjectURL(recUrl); } catch (e) {}
        }
        recUrl = URL.createObjectURL(blob);
        resolve({ url: recUrl, blob: blob, durationSec: durationSec });
      };
      try { mediaRecorder.stop(); } catch (e) { cleanupStream(); resolve(null); }
    });
  }

  function cleanupStream() {
    if (recStream) {
      recStream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      recStream = null;
    }
  }

  function isRecording() {
    return !!(mediaRecorder && mediaRecorder.state === 'recording');
  }

  // Read individual sentence cleanly with live callback
  function speakSentenceList(sentences, opts) {
    opts = opts || {};
    var items = sentences.map(function (text, i) {
      return { text: text, rate: opts.rate || currentRate || 1.0, pauseMs: opts.pauseMs || 280, label: (opts.label || 'Artikel') + ' · Satz ' + (i + 1) + '/' + sentences.length };
    });
    playSequence(items, {
      startIndex: opts.startIndex || 0,
      rate: opts.rate || currentRate || 1.0,
      onItemStart: opts.onItemStart,
      onComplete: opts.onComplete
    });
  }

  window.PflegeAudio = {
    isTtsSupported: function () { return !!synth; },
    isRecordingSupported: isRecordingSupported,
    getGermanVoices: getGermanVoices,
    speak: speak,
    playSequence: playSequence,
    speakSentenceList: speakSentenceList,
    splitSentences: splitSentences,
    stop: stop,
    togglePause: togglePause,
    cycleRate: cycleRate,
    setRate: setRate,
    getRate: function () { return currentRate; },
    startRecording: startRecording,
    stopRecording: stopRecording,
    isRecording: isRecording,
    onStateChange: function (cb) { uiCallback = cb; }
  };
})();
