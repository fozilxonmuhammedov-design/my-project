/* ============================================================
   FILTER.JS — BARCHA BO'LIMLAR UCHUN QIDIRUV
   Version: 8.0 — Linking qo'shildi
   ============================================================ */

/* ============================================================
   1. TUZILMALAR FILTRI
   ============================================================ */
function filterStructures() {
  const searchInput = document.getElementById('searchInput');
  const levelFilter = document.getElementById('levelFilter');
  const bandFilter = document.getElementById('bandFilter');

  if (!searchInput || !levelFilter || !bandFilter) return;
  if (typeof structures === 'undefined' || !Array.isArray(structures)) return;
  if (typeof renderStructures !== 'function') return;

  const query = searchInput.value.toLowerCase().trim();
  const selectedLevel = levelFilter.value;
  const selectedBand = bandFilter.value;

  const filtered = structures.filter(s => {
    if (!s) return false;
    const name = String(s.name ?? '').toLowerCase();
    const formula = String(s.formula ?? '').toLowerCase();
    const level = String(s.level ?? '');
    const band = String(s.ieltsBand ?? '');

    const matchesSearch = !query || name === query || formula === query || name.includes(query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;
    const matchesBand = selectedBand === 'all' || band === selectedBand;

    return matchesSearch && matchesLevel && matchesBand;
  });

  renderStructures(filtered);
}

/* ============================================================
   2. SO'ZLAR FILTRI
   ============================================================ */
function filterVocab() {
  const searchInput = document.getElementById('vocabSearch');
  const levelFilter = document.getElementById('vocabLevel');

  if (!searchInput || !levelFilter) return;
  if (typeof vocabulary === 'undefined' || !Array.isArray(vocabulary)) return;
  if (typeof renderVocab !== 'function') return;

  const query = searchInput.value.toLowerCase().trim();
  const selectedLevel = levelFilter.value;

  const filtered = vocabulary.filter(v => {
    if (!v) return false;
    const word = String(v.word ?? '').toLowerCase();
    const level = String(v.level ?? '');

    const matchesSearch = !query || word === query || word.startsWith(query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;

    return matchesSearch && matchesLevel;
  });

  renderVocab(filtered);
}

/* ============================================================
   3. ZAMONLAR FILTRI
   ============================================================ */
function filterTenses() {
  const searchInput = document.getElementById('tenseSearch');

  if (!searchInput) return;
  if (typeof tenses === 'undefined' || !Array.isArray(tenses)) return;
  if (typeof renderTenses !== 'function') return;

  const query = searchInput.value.toLowerCase().trim();

  const filtered = tenses.filter(t => {
    if (!t) return false;
    const name = String(t.name ?? '').toLowerCase();
    const uzName = String(t.uzName ?? '').toLowerCase();
    return !query || name === query || uzName === query || name.includes(query);
  });

  renderTenses(filtered);
}

/* ============================================================
   4. NOTO'G'RI FE'LLAR FILTRI
   ============================================================ */
function filterIrregular() {
  const searchInput = document.getElementById('irregularSearch');
  const levelFilter = document.getElementById('irregularLevel');

  if (!searchInput || !levelFilter) return;
  if (typeof irregularVerbs === 'undefined' || !Array.isArray(irregularVerbs)) return;
  if (typeof renderIrregular !== 'function') return;

  const query = searchInput.value.toLowerCase().trim();
  const selectedLevel = levelFilter.value;

  const filtered = irregularVerbs.filter(v => {
    if (!v) return false;
    const base = String(v.base ?? '').toLowerCase();
    const past = String(v.past ?? '').toLowerCase();
    const pp = String(v.pastParticiple ?? '').toLowerCase();
    const level = String(v.level ?? '');

    const matchesSearch = !query || base === query || past === query || pp === query || base.startsWith(query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;

    return matchesSearch && matchesLevel;
  });

  renderIrregular(filtered);
}

/* ============================================================
   5. LINKING WORDS FILTRI — YANGI
   ============================================================ */
function filterLinking() {
  const searchInput = document.getElementById('linkingSearch');
  if (!searchInput) return;
  if (typeof linkingData === 'undefined') return;
  if (typeof renderLinking !== 'function') return;

  const query = searchInput.value.trim().toLowerCase();

  // Barcha so'zlarni yig'ish
  let allWords = [];
  linkingData.categories.forEach(cat => {
    allWords = allWords.concat(cat.words);
  });

  if (query === '') {
    renderLinking(allWords);
    return;
  }

  const filtered = allWords.filter(w => {
    const word = (w.word || '').toLowerCase();
    return word === query || word.startsWith(query);
  });

  renderLinking(filtered);
}

/* ============================================================
   6. HAMMA FILTRLARNI TOZALASH
   ============================================================ */
function resetAllFilters() {
  const sSearch = document.getElementById('searchInput');
  const sLevel = document.getElementById('levelFilter');
  const sBand = document.getElementById('bandFilter');
  if (sSearch) sSearch.value = '';
  if (sLevel) sLevel.value = 'all';
  if (sBand) sBand.value = 'all';

  const vSearch = document.getElementById('vocabSearch');
  const vLevel = document.getElementById('vocabLevel');
  if (vSearch) vSearch.value = '';
  if (vLevel) vLevel.value = 'all';

  const tSearch = document.getElementById('tenseSearch');
  if (tSearch) tSearch.value = '';

  const iSearch = document.getElementById('irregularSearch');
  const iLevel = document.getElementById('irregularLevel');
  if (iSearch) iSearch.value = '';
  if (iLevel) iLevel.value = 'all';

  const lSearch = document.getElementById('linkingSearch');
  if (lSearch) lSearch.value = '';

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
  if (typeof linkingData !== 'undefined' && typeof renderLinking === 'function') {
    let allWords = [];
    linkingData.categories.forEach(cat => {
      allWords = allWords.concat(cat.words);
    });
    renderLinking(allWords);
  }
}

/* Global eksport */
window.filterStructures = filterStructures;
window.filterVocab = filterVocab;
window.filterTenses = filterTenses;
window.filterIrregular = filterIrregular;
window.filterLinking = filterLinking;
window.resetAllFilters = resetAllFilters;