(function() {
  var STORAGE_KEY = 'moje-hry-parent-v1';

  function loadSettings() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var data = JSON.parse(raw);
        return {
          locked: data.locked && typeof data.locked === 'object' ? data.locked : {},
          timerEnd: typeof data.timerEnd === 'number' ? data.timerEnd : 0
        };
      }
    } catch (e) {}
    return { locked: {}, timerEnd: 0 };
  }

  function saveSettings(s) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch (e) {}
  }

  function isGameLocked(href) {
    var s = loadSettings();
    return !!s.locked[href];
  }

  function setGameLocked(href, locked) {
    var s = loadSettings();
    if (locked) s.locked[href] = true;
    else delete s.locked[href];
    saveSettings(s);
  }

  function startTimer(minutes) {
    var s = loadSettings();
    s.timerEnd = Date.now() + minutes * 60 * 1000;
    saveSettings(s);
    checkTimer();
  }

  function stopTimer() {
    var s = loadSettings();
    s.timerEnd = 0;
    saveSettings(s);
    hideTimeUp();
  }

  function getRemainingMs() {
    var s = loadSettings();
    if (!s.timerEnd) return null;
    return s.timerEnd - Date.now();
  }

  function makeMathChallenge() {
    var a = 6 + Math.floor(Math.random() * 7);
    var b = 4 + Math.floor(Math.random() * 6);
    return { text: a + ' + ' + b + ' = ?', answer: a + b };
  }

  // --- Obrazovka po vypršení času (funguje v menu i ve hrách) ---
  var timeUpEl = null;
  var currentChallenge = null;

  function ensureTimeUpOverlay() {
    if (timeUpEl) return timeUpEl;
    var style = document.createElement('style');
    style.textContent =
      '#mh-timeup{position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.92);' +
      'display:flex;align-items:center;justify-content:center;padding:20px;' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}' +
      '#mh-timeup-box{background:#fff;color:#0f172a;border-radius:28px;padding:30px 26px;' +
      'max-width:400px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.4);}' +
      '#mh-timeup-box .ico{font-size:62px;line-height:1;margin-bottom:8px;}' +
      '#mh-timeup-box h2{margin:0 0 8px;font-size:28px;font-weight:900;}' +
      '#mh-timeup-box p{margin:0 0 20px;font-size:17px;color:#475569;font-weight:600;}' +
      '#mh-timeup-unlock{border:none;border-radius:999px;padding:12px 24px;font-size:16px;' +
      'font-weight:800;background:#e2e8f0;color:#1e293b;cursor:pointer;}' +
      '#mh-timeup-gate{margin-top:16px;display:none;flex-direction:column;gap:10px;align-items:center;}' +
      '#mh-timeup-gate input{width:110px;padding:10px;font-size:22px;font-weight:800;text-align:center;' +
      'border:2px solid #cbd5e1;border-radius:14px;}' +
      '#mh-timeup-gate button{border:none;border-radius:14px;padding:10px 20px;font-size:16px;' +
      'font-weight:800;background:#16a34a;color:#fff;cursor:pointer;}' +
      '#mh-timeup-err{color:#dc2626;font-size:14px;font-weight:700;min-height:18px;}';
    document.head.appendChild(style);

    timeUpEl = document.createElement('div');
    timeUpEl.id = 'mh-timeup';
    timeUpEl.style.display = 'none';
    timeUpEl.innerHTML =
      '<div id="mh-timeup-box">' +
        '<div class="ico">🌙</div>' +
        '<h2>Čas hraní skončil</h2>' +
        '<p>Dáme si pauzu a zkusíme si něco jiného!</p>' +
        '<button type="button" id="mh-timeup-unlock">Pro rodiče: přidat čas / vypnout</button>' +
        '<div id="mh-timeup-gate">' +
          '<div id="mh-timeup-q" style="font-size:18px;font-weight:800;"></div>' +
          '<input type="number" inputmode="numeric" id="mh-timeup-a" placeholder="?" />' +
          '<button type="button" id="mh-timeup-ok">Odemknout (+15 min)</button>' +
          '<button type="button" id="mh-timeup-off" style="background:#64748b;">Vypnout časovač</button>' +
          '<div id="mh-timeup-err"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(timeUpEl);

    var gate = timeUpEl.querySelector('#mh-timeup-gate');
    var qEl = timeUpEl.querySelector('#mh-timeup-q');
    var aEl = timeUpEl.querySelector('#mh-timeup-a');
    var errEl = timeUpEl.querySelector('#mh-timeup-err');

    timeUpEl.querySelector('#mh-timeup-unlock').addEventListener('click', function() {
      currentChallenge = makeMathChallenge();
      qEl.textContent = 'Pro pokračování spočítej: ' + currentChallenge.text;
      aEl.value = '';
      errEl.textContent = '';
      gate.style.display = 'flex';
      aEl.focus();
    });

    function verify() {
      if (parseInt(aEl.value, 10) === currentChallenge.answer) return true;
      errEl.textContent = 'Zkus to znovu.';
      return false;
    }

    timeUpEl.querySelector('#mh-timeup-ok').addEventListener('click', function() {
      if (!verify()) return;
      startTimer(15);
      gate.style.display = 'none';
    });

    timeUpEl.querySelector('#mh-timeup-off').addEventListener('click', function() {
      if (!verify()) return;
      stopTimer();
      gate.style.display = 'none';
    });

    return timeUpEl;
  }

  function showTimeUp() {
    var el = ensureTimeUpOverlay();
    el.style.display = 'flex';
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function hideTimeUp() {
    if (timeUpEl) timeUpEl.style.display = 'none';
  }

  function checkTimer() {
    var rem = getRemainingMs();
    if (rem !== null && rem <= 0) {
      showTimeUp();
    } else {
      hideTimeUp();
    }
  }

  setInterval(checkTimer, 1000);
  window.addEventListener('DOMContentLoaded', checkTimer);
  window.addEventListener('storage', checkTimer);

  window.ParentControls = {
    loadSettings: loadSettings,
    isGameLocked: isGameLocked,
    setGameLocked: setGameLocked,
    startTimer: startTimer,
    stopTimer: stopTimer,
    getRemainingMs: getRemainingMs,
    makeMathChallenge: makeMathChallenge,
    checkTimer: checkTimer
  };
})();