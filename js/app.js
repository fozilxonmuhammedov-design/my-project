/* ============================================================
   APP — ASOSIY ISHGA TUSHIRISH
   Version: 10.0 — Linking kategoriyalar qo'shildi
   ============================================================ */

function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
  } else {
    console.error(`[App] "${id}" id-li bo'lim topilmadi`);
    return;
  }

  document.querySelectorAll('.site-nav .nav-btn, nav button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  // Listening bo'limi ochilganda bosh sahifani ko'rsatish
  if (id === 'listening' && typeof renderListeningHome === 'function') {
    renderListeningHome();
  }

  // ============================================================
  // LINKING — endi KATEGORIYALAR chiqadi
  // ============================================================
  if (id === 'linking') {
    // Search input'ni tozalash
    const search = document.getElementById('linkingSearch');
    if (search) search.value = '';

    // Kategoriyalar sahifasini ko'rsatish
    if (typeof renderLinkingCategories === 'function') {
      renderLinkingCategories();
    } else if (typeof renderLinking === 'function' && typeof linkingData !== 'undefined') {
      // Zaxira variant (eski usul)
      let allWords = [];
      linkingData.categories.forEach(cat => {
        allWords = allWords.concat(cat.words);
      });
      renderLinking(allWords);
    }

    // Quiz
    if (typeof renderLinkingQuiz === 'function') {
      renderLinkingQuiz();
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function () {
  console.log('[App] DOMContentLoaded boshlandi');

  // 1. Structures
  if (typeof structures !== 'undefined' && Array.isArray(structures) && typeof renderStructures === 'function') {
    console.log('[App] renderStructures:', structures.length);
    renderStructures(structures);
  }

  // 2. Vocabulary
  if (typeof vocabulary !== 'undefined' && Array.isArray(vocabulary) && typeof renderVocab === 'function') {
    console.log('[App] renderVocab:', vocabulary.length);
    renderVocab(vocabulary);
  }

  // 3. Tenses
  if (typeof tenses !== 'undefined' && Array.isArray(tenses) && typeof renderTenses === 'function') {
    console.log('[App] renderTenses:', tenses.length);
    renderTenses(tenses);
  }

  // 4. Irregular Verbs
  if (typeof irregularVerbs !== 'undefined' && Array.isArray(irregularVerbs) && typeof renderIrregular === 'function') {
    console.log('[App] renderIrregular:', irregularVerbs.length);
    renderIrregular(irregularVerbs);
  }

  // 5. Linking Words — KATEGORIYALAR
  if (typeof renderLinkingCategories === 'function') {
    console.log('[App] renderLinkingCategories chaqirilmoqda');
    renderLinkingCategories();
  } else if (typeof linkingData !== 'undefined' && typeof renderLinking === 'function') {
    // Zaxira variant
    let allWords = [];
    linkingData.categories.forEach(cat => {
      allWords = allWords.concat(cat.words);
    });
    console.log('[App] renderLinking (zaxira):', allWords.length);
    renderLinking(allWords);
  }

  // 5b. Linking Quiz
  if (typeof renderLinkingQuiz === 'function' && typeof linkingQuiz !== 'undefined') {
    renderLinkingQuiz();
    console.log('[App] renderLinkingQuiz tayyor');
  }

  // 6. Listening
  if (typeof renderListeningHome === 'function' && typeof listeningData !== 'undefined') {
    try {
      renderListeningHome();
      console.log('[App] Listening bosh sahifasi tayyor');
    } catch (e) {
      console.warn('[App] Listening init xatosi:', e);
    }
  }

  // Faol tugma
  const activeBtn = document.querySelector('.site-nav .nav-btn.active, nav button.active');
  const firstNavBtn = document.querySelector('.site-nav .nav-btn, nav button');
  if (!activeBtn && firstNavBtn) firstNavBtn.classList.add('active');

  console.log('[App] Ishga tushirish tugadi');
});

window.showSection = showSection;