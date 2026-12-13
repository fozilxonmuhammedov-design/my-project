/* ============================================================
   FILTER.JS — BARCHA BO'LIMLAR UCHUN QIDIRUV
   Version: 7.1 — Tuzilmalar uchun moslashuvchan qidiruv
   ============================================================ */

/* ============================================================
   YORDAMCHI FUNKSIYALAR
   ============================================================ */
function _norm(v) {
  return String(v ?? '').trim().toLowerCase();
}

/* Tuzilmalar uchun: name, formula ichida qidiradi (contains) */
function _structMatch(name, formula, query) {
  if (!query) return true;
  const n = _norm(name);
  const f = _norm(formula);
  return n.includes(query) || f.includes(query);
}

/* So'zlar uchun: aniq tenglik yoki boshlanish */
function _vocabMatch(word, query) {
  if (!query) return true;
  const w = _norm(word);
  return w === query || w.startsWith(query);
}

/* Zamonlar uchun: name yoki uzName ichida */
function _tenseMatch(name, uzName, query) {
  if (!query) return true;
  const n = _norm(name);
  const u = _norm(uzName);
  return n.includes(query) || u.includes(query);
}

/* Fe'llar uchun: base, past, pp aniq yoki boshlanish */
function _verbMatch(base, past, pp, query) {
  if (!query) return true;
  const b = _norm(base);
  const p = _norm(past);
  const ppn = _norm(pp);
  return b === query || b.startsWith(query) ||
         p === query || p.startsWith(query) ||
         ppn === query || ppn.startsWith(query);
}

/* ============================================================
1. TUZILMALAR FILTRI — name + formula ichida qidiradi
   ============================================================ */
function filterStructures() {
  const searchInput = document.getElementById('searchInput');
  const levelFilter = document.getElementById('levelFilter');
  const bandFilter = document.getElementById('bandFilter');

  if (!searchInput || !levelFilter || !bandFilter) return;
  if (typeof structures === 'undefined' || !Array.isArray(structures)) return;
  if (typeof renderStructures !== 'function') return;

  const query = _norm(searchInput.value);
  const selectedLevel = levelFilter.value;
  const selectedBand = bandFilter.value;

  const filtered = structures.filter(s => {
    if (!s) return false;

    const name = s.name ?? '';
    const formula = s.formula ?? '';
    const level = String(s.level ?? '');
    const band = String(s.ieltsBand ?? '');

    const matchesSearch = _structMatch(name, formula, query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;
    const matchesBand = selectedBand === 'all' || band === selectedBand;

    return matchesSearch && matchesLevel && matchesBand;
  });

  renderStructures(filtered);
}

/* ============================================================
2. SO'ZLAR FILTRI — aniq yoki boshlanish
   ============================================================ */
function filterVocab() {
  const searchInput = document.getElementById('vocabSearch');
  const levelFilter = document.getElementById('vocabLevel');

  if (!searchInput || !levelFilter) return;
  if (typeof vocabulary === 'undefined' || !Array.isArray(vocabulary)) return;
  if (typeof renderVocab !== 'function') return;

  const query = _norm(searchInput.value);
  const selectedLevel = levelFilter.value;

  const filtered = vocabulary.filter(v => {
    if (!v) return false;

    const word = v.word ?? '';
    const level = String(v.level ?? '');

    const matchesSearch = _vocabMatch(word, query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;

    return matchesSearch && matchesLevel;
  });

  renderVocab(filtered);
}

/* ============================================================
3. ZAMONLAR FILTRI — name + uzName ichida
   ============================================================ */
function filterTenses() {
  const searchInput = document.getElementById('tenseSearch');
  const levelFilter = document.getElementById('tenseLevel');

  if (!searchInput || !levelFilter) return;
  if (typeof tenses === 'undefined' || !Array.isArray(tenses)) return;
  if (typeof renderTenses !== 'function') return;

  const query = _norm(searchInput.value);
  const selectedLevel = levelFilter.value;

  const filtered = tenses.filter(t => {
    if (!t) return false;

    const name = t.name ?? '';
    const uzName = t.uzName ?? '';
    const level = String(t.level ?? '');

    const matchesSearch = _tenseMatch(name, uzName, query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;

    return matchesSearch && matchesLevel;
  });

  renderTenses(filtered);
}

/* ============================================================
4. NOTO'G'RI FE'LLAR FILTRI — base/past/pp aniq yoki boshlanish
   ============================================================ */
function filterIrregular() {
  const searchInput = document.getElementById('irregularSearch');
  const levelFilter = document.getElementById('irregularLevel');

  if (!searchInput || !levelFilter) return;
  if (typeof irregularVerbs === 'undefined' || !Array.isArray(irregularVerbs)) return;
  if (typeof renderIrregular !== 'function') return;

  const query = _norm(searchInput.value);
  const selectedLevel = levelFilter.value;

  const filtered = irregularVerbs.filter(v => {
    if (!v) return false;

    const base = v.base ?? '';
    const past = v.past ?? '';
    const pp = v.pastParticiple ?? '';
    const level = String(v.level ?? '');

    const matchesSearch = _verbMatch(base, past, pp, query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;

    return matchesSearch && matchesLevel;
  });

  renderIrregular(filtered);
}

/* ============================================================
5. HAMMA FILTRLARNI TOZALASH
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
  const tLevel = document.getElementById('tenseLevel');
  if (tSearch) tSearch.value = '';
  if (tLevel) tLevel.value = 'all';

  const iSearch = document.getElementById('irregularSearch');
  const iLevel = document.getElementById('irregularLevel');
  if (iSearch) iSearch.value = '';
  if (iLevel) iLevel.value = 'all';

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
}

/* Global eksport */
window.filterStructures = filterStructures;
window.filterVocab = filterVocab;
window.filterTenses = filterTenses;
window.filterIrregular = filterIrregular;
window.resetAllFilters = resetAllFilters;