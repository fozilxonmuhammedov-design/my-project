/* ============================================================
   LISTENING NAVIGATSIYA
   Speaker matnlari YASHIRIN
   Variantlar har safar ARALASH
   Har bir audio ostida SO'ZLAR ro'yxati
   ============================================================ */

var currentCategory = null;
var currentPart = 'Part 1';
var currentAudioId = null;

function renderListeningHome() {
  var container = document.getElementById('listeningContent');
  if (!container) return;

  currentCategory = null;
  currentPart = 'Part 1';
  currentAudioId = null;

  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
  if (typeof isSpeaking !== 'undefined') isSpeaking = false;
  if (typeof stopTimer === 'function') stopTimer();

  container.innerHTML =
    '<div class="listening-main-cards">' +
      '<div class="listen-main-card ielts-card" onclick="openListeningCategory(\'IELTS\')">' +
        '<span class="listen-card-icon">🎯</span>' +
        '<h3 class="listen-card-title">IELTS</h3>' +
        '<p class="listen-card-desc">Cambridge, Oxford va boshqa nashriyotlar bo\'yicha listening testlar</p>' +
        '<div class="listen-card-btn">Boshlash →</div>' +
      '</div>' +
      '<div class="listen-main-card cefr-card" onclick="openListeningCategory(\'CEFR\')">' +
        '<span class="listen-card-icon">📘</span>' +
        '<h3 class="listen-card-title">CEFR</h3>' +
        '<p class="listen-card-desc">Part 1 dan Part 6 gacha — daraja bo\'yicha audiolar</p>' +
        '<div class="listen-card-btn">Boshlash →</div>' +
      '</div>' +
    '</div>';
}

function openListeningCategory(category) {
  currentCategory = category;
  var container = document.getElementById('listeningContent');
  if (!container) return;

  if (category === 'IELTS') {
    container.innerHTML =
      '<button class="listening-back-btn" onclick="renderListeningHome()">Orqaga</button>' +
      '<div class="listening-subsection">' +
        '<h2 style="margin:0 0 16px;color:var(--listen-text);">🎯 IELTS Listening</h2>' +
        '<div class="listening-nav" id="ieltsPublisherNav"></div>' +
        '<div id="ieltsContent"></div>' +
      '</div>';
    renderIELTSPublishers();
  } else {
    container.innerHTML =
      '<button class="listening-back-btn" onclick="renderListeningHome()">Orqaga</button>' +
      '<div class="listening-subsection">' +
        '<h2 style="margin:0 0 16px;color:var(--listen-text);">📘 CEFR Listening</h2>' +
        '<div class="listening-nav" id="cefrPartNav"></div>' +
        '<div class="listening-nav" id="cefrAudioNav"></div>' +
        '<div id="cefrAudioContent"></div>' +
      '</div>';
    initCEFRNav();
  }
}

function renderIELTSPublishers() {
  var data = listeningData.IELTS || {};
  var publishers = Object.keys(data);
  var nav = document.getElementById('ieltsPublisherNav');
  if (!nav) return;

  if (publishers.length === 0) {
    document.getElementById('ieltsContent').innerHTML =
      '<p style="padding:20px;text-align:center;color:var(--listen-text-muted);">IELTS audiolari tez orada qo\'shiladi...</p>';
    return;
  }

  nav.innerHTML = publishers.map(function(p) {
    return '<button onclick="selectIELTSPublisher(\'' + p + '\', this)">' + p + '</button>';
  }).join('');

  if (publishers.length > 0) {
    selectIELTSPublisher(publishers[0], null);
  }
}

function selectIELTSPublisher(publisher, btn) {
  document.querySelectorAll('#ieltsPublisherNav button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  var tests = listeningData.IELTS[publisher] || {};
  var testNames = Object.keys(tests);
  var content = document.getElementById('ieltsContent');

  if (testNames.length === 0) {
    content.innerHTML = '<p style="color:var(--listen-text-muted);">Testlar topilmadi.</p>';
    return;
  }

  content.innerHTML =
    '<div class="listening-nav" id="ieltsTestNav" style="margin-bottom:16px;">' +
      testNames.map(function(t) {
        return '<button onclick="selectIELTSTest(\'' + publisher + '\',\'' + t + '\', this)">' + t + '</button>';
      }).join('') +
    '</div>' +
    '<div id="ieltsAudioNav" class="listening-nav"></div>' +
    '<div id="ieltsAudioContent"></div>';

  selectIELTSTest(publisher, testNames[0], null);
}

function selectIELTSTest(publisher, testName, btn) {
  document.querySelectorAll('#ieltsTestNav button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  var audios = listeningData.IELTS[publisher][testName] || [];
  var audioNav = document.getElementById('ieltsAudioNav');
  if (!audioNav) return;

  audioNav.innerHTML = audios.map(function(a, i) {
    return '<button onclick="selectIELTSAudio(\'' + a.id + '\', this)">Audio ' + (i + 1) + '</button>';
  }).join('');

  if (audios.length > 0) {
    selectIELTSAudio(audios[0].id, null);
  }
}

function selectIELTSAudio(audioId, btn) {
  document.querySelectorAll('#ieltsAudioNav button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
  if (typeof isSpeaking !== 'undefined') isSpeaking = false;
  if (typeof stopTimer === 'function') stopTimer();

  renderListeningTo(audioId, 'ieltsAudioContent');
}

function initCEFRNav() {
  if (typeof listeningData === 'undefined' || !listeningData.CEFR) return;

  var parts = Object.keys(listeningData.CEFR);
  var partNav = document.getElementById('cefrPartNav');
  if (!partNav) return;

  partNav.innerHTML = parts.map(function(p) {
    return '<button onclick="selectCEFRPart(\'' + p + '\', this)" class="' + (p === currentPart ? 'active' : '') + '">' + p + '</button>';
  }).join('');

  selectCEFRPart(currentPart, null);
}

function selectCEFRPart(part, btn) {
  currentPart = part;
  document.querySelectorAll('#cefrPartNav button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  var audios = (listeningData.CEFR && listeningData.CEFR[part]) ? listeningData.CEFR[part] : [];
  var audioNav = document.getElementById('cefrAudioNav');
  if (!audioNav) return;

  audioNav.innerHTML = audios.map(function(a, i) {
    return '<button onclick="selectCEFRAudio(\'' + a.id + '\', this)" data-audio-nav="' + a.id + '">Audio ' + (i + 1) + '</button>';
  }).join('');

  if (audios.length > 0) {
    selectCEFRAudio(audios[0].id, null);
  }
}

function selectCEFRAudio(audioId, btn) {
  currentAudioId = audioId;
  document.querySelectorAll('#cefrAudioNav button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) {
    btn.classList.add('active');
  } else {
    var target = document.querySelector('[data-audio-nav="' + audioId + '"]');
    if (target) target.classList.add('active');
  }

  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
  if (typeof isSpeaking !== 'undefined') isSpeaking = false;
  if (typeof stopTimer === 'function') stopTimer();

  renderListeningTo(audioId, 'cefrAudioContent');
}

/* ============================================================
   SO'ZLAR RO'YXATI
   ============================================================ */
function renderWords(words) {
  if (!words || words.length === 0) return '';

  var wordsHTML = '';
  for (var i = 0; i < words.length; i++) {
    var w = words[i];
    wordsHTML +=
      '<div class="word-item">' +
        '<span class="word-en">' + escapeHtml(w.en) + '</span>' +
        '<span class="word-uz">' + escapeHtml(w.uz) + '</span>' +
      '</div>';
  }

  return '<div class="listening-words-card">' +
    '<h3>📚 So\'zlarni yodlash</h3>' +
    '<p class="words-hint">Ushbu audiodagi asosiy so\'zlar va ularning tarjimasi</p>' +
    '<div class="words-grid">' + wordsHTML + '</div>' +
    '</div>';
}

/* ============================================================
   RENDER
   ============================================================ */
function renderListeningTo(audioId, containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  var audio = findAudioById(audioId);
  if (!audio) {
    container.innerHTML = '<p>Audio topilmadi.</p>';
    return;
  }

  var speakersHTML = '';
  for (var i = 0; i < audio.speakers.length; i++) {
    var sp = audio.speakers[i];
    speakersHTML +=
      '<div class="speaker-line" data-index="' + i + '" ' +
        'onclick="playFromSpeaker(\'' + audio.id + '\', ' + i + ')" ' +
        'role="button" tabindex="0" ' +
        'title="Shu gapni tinglash">' +
        '<span class="speaker-icon">▶</span>' +
        '<span class="speaker-name">' + escapeHtml(sp.speaker) + '</span>' +
        '<span class="speaker-repeat">×' + sp.repeat + '</span>' +
      '</div>';
  }

  var questionsHTML = '';
  for (var qi = 0; qi < audio.questions.length; qi++) {
    var q = audio.questions[qi];
    var shuffledOptions = shuffleArray(q.options);
    var optionsHTML = '';
    for (var oi = 0; oi < shuffledOptions.length; oi++) {
      var opt = shuffledOptions[oi];
      optionsHTML +=
        '<label class="option">' +
          '<input type="radio" name="' + q.id + '" value="' + oi + '" data-correct="' + opt.correct + '">' +
          '<span>' + escapeHtml(opt.text) + '</span>' +
        '</label>';
    }
    questionsHTML +=
      '<div class="question-block" data-qid="' + q.id + '">' +
        '<p class="question-text"><strong>' + (qi + 1) + '.</strong> Tinglang va to\'g\'ri javobni tanlang</p>' +
        '<div class="options">' + optionsHTML + '</div>' +
      '</div>';
  }

  container.innerHTML =
    '<div class="listening-player-card">' +
      '<div class="listening-header">' +
        '<div>' +
          '<h2>' + escapeHtml(audio.title) + '</h2>' +
          '<p class="listening-meta">' +
            '<span class="badge level-' + escapeHtml(audio.level) + '">' + escapeHtml(audio.level) + '</span>' +
            '<span>' + audio.speakers.length + ' ta gap</span>' +
            '<span class="listening-tip">💡 Istalgan speaker ga bosing — faqat o\'sha o\'qiladi</span>' +
          '</p>' +
        '</div>' +
        '<button class="play-btn" data-play-btn="' + audio.id + '" onclick="playAudio(\'' + audio.id + '\')">Tinglash</button>' +
      '</div>' +
      '<p class="listening-desc">' + escapeHtml(audio.description) + '</p>' +
      '<div class="listening-timer-wrap">' +
        '<div class="listening-timer" id="listeningTimer">00:00</div>' +
        '<div class="listening-timer-options">' +
          '<button onclick="setTimerFor(\'' + audio.id + '\', 60)">1 daqiqa</button>' +
          '<button onclick="setTimerFor(\'' + audio.id + '\', 120)">2 daqiqa</button>' +
          '<button onclick="setTimerFor(\'' + audio.id + '\', 240)">4 daqiqa</button>' +
          '<button onclick="setTimerFor(\'' + audio.id + '\', 300)">5 daqiqa</button>' +
          '<button onclick="setTimerFor(\'' + audio.id + '\', 600)">10 daqiqa</button>' +
          '<button onclick="stopTimer()">To\'xtatish</button>' +
        '</div>' +
      '</div>' +
      '<div class="speaker-list" data-speaker-list="' + audio.id + '">' + speakersHTML + '</div>' +
    '</div>' +
    '<div class="listening-questions-card">' +
      '<h3>Savollar</h3>' +
      '<p class="listening-hint">Audioni tinglang va to\'g\'ri javobni tanlang. Savol matni ko\'rinmaydi — faqat eshitib toping.</p>' +
      '<form id="listeningForm" data-audio-id="' + audio.id + '" onsubmit="checkAnswers(event, \'' + audio.id + '\')">' +
        questionsHTML +
        '<button type="submit" class="check-btn" id="checkBtn">Javoblarni tekshirish</button>' +
      '</form>' +
      '<div id="listeningResult" class="listening-result"></div>' +
      '<div id="listeningTranscript" class="listening-transcript"></div>' +
    '</div>' +
    renderWords(audio.words);

  window.setTimerFor = function(audioId, seconds) {
    startTimer(seconds);
  };
}

window.renderListeningHome = renderListeningHome;
window.openListeningCategory = openListeningCategory;
window.renderIELTSPublishers = renderIELTSPublishers;
window.selectIELTSPublisher = selectIELTSPublisher;
window.selectIELTSTest = selectIELTSTest;
window.selectIELTSAudio = selectIELTSAudio;
window.initCEFRNav = initCEFRNav;
window.selectCEFRPart = selectCEFRPart;
window.selectCEFRAudio = selectCEFRAudio;
window.renderListeningTo = renderListeningTo;
window.renderWords = renderWords;