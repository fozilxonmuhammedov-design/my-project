/* ============================================================
   APP
   ============================================================ */

function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(function(s) { s.classList.remove('active'); });

  var target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
  } else {
    console.error('[App] "' + id + '" id-li bo\'lim topilmadi');
    return;
  }

  document.querySelectorAll('.site-nav .nav-btn, nav button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  if (id === 'listening' && typeof renderListeningHome === 'function') {
    renderListeningHome();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function () {
  console.log('[App] DOMContentLoaded');

  if (typeof structures !== 'undefined' && typeof renderStructures === 'function') {
    renderStructures(structures);
  }
  if (typeof vocabulary !== 'undefined' && typeof renderVocab === 'function') {
    renderVocab(vocabulary);
  }
  if (typeof tenses !== 'undefined' && typeof renderTenses === 'function') {
    renderTenses(tenses);
  }
  if (typeof irregularVerbs !== 'undefined' && typeof renderIrregular === 'function') {
    renderIrregular(irregularVerbs);
  }

  if (typeof renderListeningHome === 'function' && typeof listeningData !== 'undefined') {
    renderListeningHome();
    console.log('[App] Listening tayyor');
  }

  var activeBtn = document.querySelector('.site-nav .nav-btn.active, nav button.active');
  var firstNavBtn = document.querySelector('.site-nav .nav-btn, nav button');
  if (!activeBtn && firstNavBtn) firstNavBtn.classList.add('active');

  console.log('[App] Tayyor');
});

window.showSection = showSection;