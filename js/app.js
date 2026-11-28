/* ============================================================
   APP — ASOSIY ISHGA TUSHIRISH
   Version: 6.1 — Takomillashtirilgan va xavfsiz
   ============================================================ */

/* ---------- Navigatsiya ---------- */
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
  if (btn) {
    btn.classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Ishga tushirish ---------- */
document.addEventListener('DOMContentLoaded', function () {
  console.log('[App] DOMContentLoaded boshlandi');

  // 1. Structures
  if (typeof structures !== 'undefined' && Array.isArray(structures) && typeof renderStructures === 'function') {
    console.log('[App] renderStructures:', structures.length);
    renderStructures(structures);
  } else {
    console.warn('[App] structures yoki renderStructures topilmadi');
  }

  // 2. Vocabulary
  if (typeof vocabulary !== 'undefined' && Array.isArray(vocabulary) && typeof renderVocab === 'function') {
    console.log('[App] renderVocab:', vocabulary.length);
    renderVocab(vocabulary);
  } else {
    console.warn('[App] vocabulary yoki renderVocab topilmadi');
  }

  // 3. Tenses
  if (typeof tenses !== 'undefined' && Array.isArray(tenses) && typeof renderTenses === 'function') {
    console.log('[App] renderTenses:', tenses.length);
    renderTenses(tenses);
  } else {
    console.warn('[App] tenses yoki renderTenses topilmadi');
  }

  // 4. Irregular Verbs
  if (typeof irregularVerbs !== 'undefined' && Array.isArray(irregularVerbs) && typeof renderIrregular === 'function') {
    console.log('[App] renderIrregular:', irregularVerbs.length);
    renderIrregular(irregularVerbs);
  } else {
    console.warn('[App] irregularVerbs yoki renderIrregular topilmadi');
  }

  // Faol tugma mavjudligini tekshirish, bo'lmasa birinchisini faollashtirish
  const activeBtn = document.querySelector('.site-nav .nav-btn.active, nav button.active');
  const firstNavBtn = document.querySelector('.site-nav .nav-btn, nav button');
  
  if (!activeBtn && firstNavBtn) {
    firstNavBtn.classList.add('active');
  }

  console.log('[App] Ishga tushirish tugadi');
});

/* ---------- Global eksportlar ---------- */
window.showSection = showSection;