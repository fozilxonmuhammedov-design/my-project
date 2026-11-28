/* ============================================================
   FILTER.JS — BARCHA BO'LIMLAR UCHUN QIDIRUV VA FILTRLAR
   Version: 6.1 — Xavfsiz va kengaytirilgan qidiruv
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

    const matchesSearch = !query || name.includes(query) || formula.includes(query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;
    const matchesBand = selectedBand === 'all' || band === selectedBand;

    return matchesSearch && matchesLevel && matchesBand;
  });

  renderStructures(filtered);
}

/* ============================================================
2. SO'ZLAR FILTRI (IPA, ta'rif va teglarni ham qidiradigan qilindi)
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
    const uz = String(v.uz ?? '').toLowerCase();
    const en = String(v.en ?? '').toLowerCase();
    const ipa = String(v.ipa ?? '').toLowerCase();
    const level = String(v.level ?? '');
    
    // Teglar yoki collocations massivi bo'lsa ularni ham qo'shib qidirish
    const tagsText = Array.isArray(v.tags) ? v.tags.join(' ').toLowerCase() : '';
    const collText = Array.isArray(v.collocations) ? v.collocations.join(' ').toLowerCase() : '';

    const matchesSearch = 
      !query || 
      word.includes(query) || 
      uz.includes(query) || 
      en.includes(query) || 
      ipa.includes(query) ||
      tagsText.includes(query) ||
      collText.includes(query);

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
  const levelFilter = document.getElementById('tenseLevel');

  if (!searchInput || !levelFilter) return;
  if (typeof tenses === 'undefined' || !Array.isArray(tenses)) return;
  if (typeof renderTenses !== 'function') return;

  const query = searchInput.value.toLowerCase().trim();
  const selectedLevel = levelFilter.value;

  const filtered = tenses.filter(t => {
    if (!t) return false;

    const name = String(t.name ?? '').toLowerCase();
    const uzName = String(t.uzName ?? '').toLowerCase();
    const shortDesc = String(t.shortDesc ?? '').toLowerCase();
    const level = String(t.level ?? '');

    const matchesSearch = !query || name.includes(query) || uzName.includes(query) || shortDesc.includes(query);
    const matchesLevel = selectedLevel === 'all' || level === selectedLevel;

    return matchesSearch && matchesLevel;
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
    const uz = String(v.uz ?? '').toLowerCase();
    const note = String(v.note ?? '').toLowerCase();
    const mistake = String(v.mistake ?? '').toLowerCase();
    const ipa = String(v.ipa ?? '').toLowerCase();
    const level = String(v.level ?? '');

    const relatedText = Array.isArray(v.related)
      ? v.related.map(r => String(r).toLowerCase()).join(' ')
      : '';

    const matchesSearch =
      !query ||
      base.includes(query) ||
      past.includes(query) ||
      pp.includes(query) ||
      uz.includes(query) ||
      note.includes(query) ||
      mistake.includes(query) ||
      ipa.includes(query) ||
      relatedText.includes(query);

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