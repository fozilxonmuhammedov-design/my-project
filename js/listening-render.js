/* ============================================================
   LISTENING RENDER
   Speaker yakka o'qiladi
   Variantlar har safar ARALASH
   ============================================================ */

var currentAudioPlayer = null;
var isSpeaking = false;
var currentPlayingAudioId = null;
var currentPlayingIndex = -1;
var timerInterval = null;
var timerSeconds = 0;
var timerRunning = false;

function getEnglishVoice() {
  var voices = speechSynthesis.getVoices();
  return voices.find(function(v) { return v.lang.startsWith('en') && v.name.includes('Google'); })
      || voices.find(function(v) { return v.lang.startsWith('en-US'); })
      || voices.find(function(v) { return v.lang.startsWith('en'); })
      || null;
}

function speakText(text, rate) {
  rate = rate || 0.9;
  return new Promise(function(resolve) {
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    utter.pitch = 1;
    var voice = getEnglishVoice();
    if (voice) utter.voice = voice;
    utter.onend = function() { resolve(); };
    utter.onerror = function() { resolve(); };
    speechSynthesis.speak(utter);
  });
}

function startTimer(seconds) {
  stopTimer();
  timerSeconds = seconds;
  timerRunning = true;
  updateTimerDisplay();

  timerInterval = setInterval(function() {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
    } else {
      stopTimer();
      var form = document.getElementById('listeningForm');
      if (form) {
        var audioId = form.dataset.audioId;
        if (audioId) checkAnswers(null, audioId);
      }
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

function updateTimerDisplay() {
  var el = document.getElementById('listeningTimer');
  if (!el) return;
  var m = Math.floor(timerSeconds / 60);
  var s = timerSeconds % 60;
  el.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  el.classList.toggle('warning', timerSeconds <= 30);
}

async function playAudio(audioId) {
  var audio = findAudioById(audioId);
  if (!audio) return;

  if (isSpeaking) {
    stopPlayback(audioId);
    return;
  }

  currentPlayingAudioId = audioId;
  currentPlayingIndex = -1;
  await playAllSequential(audioId);
}

async function playFromSpeaker(audioId, speakerIndex) {
  var audio = findAudioById(audioId);
  if (!audio) return;

  if (isSpeaking && currentPlayingAudioId === audioId && currentPlayingIndex === speakerIndex) {
    stopPlayback(audioId);
    return;
  }

  stopPlayback(audioId);

  currentPlayingAudioId = audioId;
  currentPlayingIndex = speakerIndex;
  isSpeaking = true;
  updatePlayButton(audioId, true);
  highlightSpeaker(audioId, speakerIndex);

  var sp = audio.speakers[speakerIndex];
  var repeat = sp.repeat || 1;

  for (var r = 0; r < repeat; r++) {
    if (!isSpeaking) break;
    await speakText(sp.text, 0.9);
    if (r < repeat - 1) await sleep(400);
  }

  isSpeaking = false;
  currentPlayingAudioId = null;
  currentPlayingIndex = -1;
  updatePlayButton(audioId, false);
  highlightSpeaker(audioId, -1);
}

async function playAllSequential(audioId) {
  var audio = findAudioById(audioId);
  if (!audio) return;

  isSpeaking = true;
  updatePlayButton(audioId, true);

  if (audio.audioUrl) {
    currentAudioPlayer = new Audio(audio.audioUrl);
    currentAudioPlayer.onended = function() {
      isSpeaking = false;
      currentPlayingAudioId = null;
      updatePlayButton(audioId, false);
      highlightSpeaker(audioId, -1);
      currentAudioPlayer = null;
    };
    currentAudioPlayer.onerror = function() {
      currentAudioPlayer = null;
      playAllWithSpeech(audio, audioId);
    };
    currentAudioPlayer.play().catch(function() {
      playAllWithSpeech(audio, audioId);
    });
    return;
  }

  await playAllWithSpeech(audio, audioId);
}

async function playAllWithSpeech(audio, audioId) {
  for (var i = 0; i < audio.speakers.length; i++) {
    if (!isSpeaking) break;
    var sp = audio.speakers[i];
    currentPlayingIndex = i;
    highlightSpeaker(audioId, i);

    for (var r = 0; r < (sp.repeat || 1); r++) {
      if (!isSpeaking) break;
      await speakText(sp.text, 0.9);
      await sleep(400);
    }
    await sleep(600);
  }
  isSpeaking = false;
  currentPlayingAudioId = null;
  currentPlayingIndex = -1;
  updatePlayButton(audioId, false);
  highlightSpeaker(audioId, -1);
}

function stopPlayback(audioId) {
  speechSynthesis.cancel();
  if (currentAudioPlayer) {
    currentAudioPlayer.pause();
    currentAudioPlayer.currentTime = 0;
    currentAudioPlayer = null;
  }
  isSpeaking = false;
  currentPlayingAudioId = null;
  currentPlayingIndex = -1;
  updatePlayButton(audioId, false);
  highlightSpeaker(audioId, -1);
}

function sleep(ms) {
  return new Promise(function(r) { setTimeout(r, ms); });
}

function findAudioById(id) {
  for (var section in listeningData) {
    for (var part in listeningData[section]) {
      var arr = listeningData[section][part];
      if (Array.isArray(arr)) {
        var found = arr.find(function(a) { return a.id === id; });
        if (found) return found;
      }
    }
  }
  return null;
}

function updatePlayButton(audioId, playing) {
  var btn = document.querySelector('[data-play-btn="' + audioId + '"]');
  if (btn) {
    btn.innerHTML = playing ? 'To\'xtatish' : 'Tinglash';
    btn.classList.toggle('playing', playing);
  }
}

function highlightSpeaker(audioId, index) {
  var items = document.querySelectorAll('[data-speaker-list="' + audioId + '"] .speaker-line');
  items.forEach(function(el, i) {
    el.classList.toggle('active', i === index);
  });
}

/* ============================================================
   ARALASHTIRISH — variantlarni har safar aralashtirish
   ============================================================ */
function shuffleArray(arr) {
  var copy = arr.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function checkAnswers(event, audioId) {
  if (event) event.preventDefault();
  var audio = findAudioById(audioId);
  if (!audio) return;

  var form = document.getElementById('listeningForm');
  if (!form) return;

  var answered = 0;
  audio.questions.forEach(function(q) {
    if (form.querySelector('input[name="' + q.id + '"]:checked')) answered++;
  });

  if (answered < audio.questions.length) {
    alert('Iltimos, barcha savollarga javob bering! (' + answered + '/' + audio.questions.length + ')');
    return;
  }

  stopTimer();
  stopPlayback(audioId);

  var correctCount = 0;
  audio.questions.forEach(function(q) {
    var selected = form.querySelector('input[name="' + q.id + '"]:checked');
    var block = form.querySelector('[data-qid="' + q.id + '"]');
    block.classList.remove('correct', 'wrong');

    if (selected) {
      var isCorrect = selected.dataset.correct === 'true';
      if (isCorrect) {
        correctCount++;
        block.classList.add('correct');
      } else {
        block.classList.add('wrong');
      }
    }
  });

  var resultEl = document.getElementById('listeningResult');
  resultEl.innerHTML = '<div class="result-box"><strong>Natija: ' + correctCount + ' / ' + audio.questions.length + '</strong>' +
    (correctCount === audio.questions.length
      ? '<p>Ajoyib! Hammasi to\'g\'ri!</p>'
      : '<p>Yaxshi harakat! Quyidagi to\'g\'ri javoblarni ko\'rib chiqing.</p>') +
    '</div>';

  var transcriptEl = document.getElementById('listeningTranscript');
  transcriptEl.innerHTML = '<h3>To\'liq transkript</h3>' +
    '<div class="transcript-box">' +
    audio.speakers.map(function(sp, i) {
      return '<p><strong>' + (i + 1) + '. ' + escapeHtml(sp.speaker) + ':</strong> ' + escapeHtml(sp.text) + '</p>';
    }).join('') +
    '</div>' +
    '<h3 style="margin-top:24px;">To\'g\'ri javoblar</h3>' +
    '<div class="transcript-box">' +
    audio.questions.map(function(q, i) {
      var correctOpt = q.options.find(function(o) { return o.correct; });
      return '<p><strong>' + (i + 1) + '.</strong> → <span style="color:var(--listen-success);font-weight:700;">' +
        escapeHtml(correctOpt ? correctOpt.text : '') + '</span></p>';
    }).join('') +
    '</div>';
}

if (typeof speechSynthesis !== 'undefined') {
  speechSynthesis.onvoiceschanged = function() { getEnglishVoice(); };
}

window.playAudio = playAudio;
window.playFromSpeaker = playFromSpeaker;
window.checkAnswers = checkAnswers;
window.findAudioById = findAudioById;
window.startTimer = startTimer;
window.stopTimer = stopTimer;
window.stopPlayback = stopPlayback;
window.shuffleArray = shuffleArray;