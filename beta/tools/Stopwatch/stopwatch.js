/* ======================================================
   STOPWATCH.JS — Pixel Power Hub Stopwatch
   Features: millisecond precision, lap timing,
   fastest/slowest lap highlighting, CSV export,
   keyboard shortcuts, screen reader announcements.
====================================================== */
(function () {
  'use strict';
  var startTime = null;
  var elapsed = 0;
  var intervalId = null;
  var isRunning = false;
  var laps = [];
  var lastLapTotal = 0;

  var display = document.getElementById('timer-display');
  var statusEl = document.getElementById('timer-status');
  var startStopBtn = document.getElementById('start-stop-btn');
  var lapBtn = document.getElementById('lap-btn');
  var resetBtn = document.getElementById('reset-btn');
  var exportBtn = document.getElementById('export-btn');
  var lapSection = document.getElementById('lap-section');
  var lapList = document.getElementById('lap-list');

  function pad(n, len) { return String(n).padStart(len || 2, '0'); }

  function formatTime(ms) {
    var totalCs = Math.floor(ms / 10);
    var cs = totalCs % 100;
    var totalSec = Math.floor(totalCs / 100);
    var sec = totalSec % 60;
    var totalMin = Math.floor(totalSec / 60);
    var min = totalMin % 60;
    var hr = Math.floor(totalMin / 60);
    if (hr > 0) return pad(hr) + ':' + pad(min) + ':' + pad(sec) + '.' + pad(cs);
    return pad(min) + ':' + pad(sec) + '.' + pad(cs);
  }

  function getElapsed() {
    if (isRunning) return elapsed + (performance.now() - startTime);
    return elapsed;
  }

  function updateDisplay() { display.textContent = formatTime(getElapsed()); }
  function tick() { updateDisplay(); }

  function speak(text) {
    if (!window.speechSynthesis) return;
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    var ut = new SpeechSynthesisUtterance(text);
    ut.rate = 1.1;
    window.speechSynthesis.speak(ut);
  }

  function start() {
    if (isRunning) return;
    isRunning = true;
    startTime = performance.now();
    intervalId = setInterval(tick, 31);
    startStopBtn.textContent = 'Stop';
    startStopBtn.classList.add('running');
    statusEl.textContent = 'Running';
    speak('Timer started');
  }

  function stop() {
    if (!isRunning) return;
    elapsed += performance.now() - startTime;
    isRunning = false;
    clearInterval(intervalId);
    intervalId = null;
    startStopBtn.textContent = 'Start';
    startStopBtn.classList.remove('running');
    statusEl.textContent = 'Stopped at ' + formatTime(elapsed);
    speak('Timer stopped at ' + formatTime(elapsed));
    updateDisplay();
  }

  function toggle() { if (isRunning) stop(); else start(); }

  function reset() {
    stop();
    elapsed = 0;
    laps = [];
    lastLapTotal = 0;
    updateDisplay();
    statusEl.textContent = 'Ready';
    startStopBtn.textContent = 'Start';
    startStopBtn.classList.remove('running');
    lapSection.classList.add('hidden');
    lapList.innerHTML = '';
    speak('Timer reset');
  }

  function recordLap() {
    if (!isRunning && elapsed === 0) return;
    var total = getElapsed();
    var lapTime = total - lastLapTotal;
    lastLapTotal = total;
    laps.push({ lap: lapTime, total: total });
    renderLaps();
    speak('Lap ' + laps.length + ': ' + formatTime(lapTime));
  }

  function renderLaps() {
    if (laps.length === 0) { lapSection.classList.add('hidden'); return; }
    lapSection.classList.remove('hidden');
    var fastestIdx = -1, slowestIdx = -1;
    if (laps.length >= 2) {
      var fastest = Infinity, slowest = -Infinity;
      for (var i = 0; i < laps.length; i++) {
        if (laps[i].lap < fastest) { fastest = laps[i].lap; fastestIdx = i; }
        if (laps[i].lap > slowest) { slowest = laps[i].lap; slowestIdx = i; }
      }
    }
    lapList.innerHTML = '';
    for (var i = laps.length - 1; i >= 0; i--) {
      var item = document.createElement('div');
      item.className = 'lap-item';
      item.setAttribute('role', 'listitem');
      if (i === fastestIdx) item.classList.add('fastest');
      if (i === slowestIdx) item.classList.add('slowest');
      item.innerHTML = '<span class="lap-number">' + (i + 1) + '</span>' +
        '<span class="lap-time">' + formatTime(laps[i].lap) + '</span>' +
        '<span class="lap-total">' + formatTime(laps[i].total) + '</span>';
      lapList.appendChild(item);
    }
  }

  function exportLaps() {
    if (laps.length === 0) { speak('No laps to export'); return; }
    var csv = 'Lap,Lap Time,Total Time\n';
    for (var i = 0; i < laps.length; i++) {
      csv += (i + 1) + ',' + formatTime(laps[i].lap) + ',' + formatTime(laps[i].total) + '\n';
    }
    var blob = new Blob([csv], { type: 'text/csv' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'stopwatch-laps.csv';
    a.click();
    URL.revokeObjectURL(url);
    speak('Laps exported');
  }

  startStopBtn.addEventListener('click', toggle);
  lapBtn.addEventListener('click', recordLap);
  resetBtn.addEventListener('click', reset);
  exportBtn.addEventListener('click', exportLaps);

  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    else if (e.key === 'l' || e.key === 'L') { e.preventDefault(); recordLap(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); reset(); }
  });

  updateDisplay();
})();
