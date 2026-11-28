/* ============================================================
   RENDER — TUZILMALAR, SO'ZLAR, ZAMONLAR, FE'LLAR
   Version: 9.0 "Ultimate Fix" — inline style olib tashlandi
   ============================================================ */

/* ---------- XSS himoyasi ---------- */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------- Level rang — CSS o'zgaruvchilar orqali ---------- */
function getLevelColor(level) {
  const colors = {
    B1: 'var(--level-b1, #0d9488)',
    B2: 'var(--level-b2, #d97706)',
    C1: 'var(--level-c1, #b91c1c)'
  };
  return colors[level] || 'var(--primary, #d97706)';
}

/* ============================================================
   CHASTOTA CLASS — TO'LIQ MAPPING
   B1: juda yuqori / yuqori
   B2: o'rta / past
   C1: past / juda past
   ============================================================ */
function getFreqClass(freq) {
  if (!freq) return 'freq-none';

  // Normalizatsiya: apostroflar, bo'shliqlar, katta-kichik harflar
  const n = String(freq)
    .trim()
    .toLowerCase()
    .replace(/[‘’ʻʼ`´]/g, "'");  // barcha apostroflarni ASCII ' ga aylantirish

  // B1 — eng ko'p ishlatiladigan
  if (n === 'juda yuqori') return 'freq-very-high';
  if (n === 'yuqori') return 'freq-high';

  // B2 — akademik
  if (n === "o'rta") return 'freq-medium';
  if (n === 'past') return 'freq-low';

  // C1 — noyob
  if (n === 'juda past') return 'freq-very-low';

  return 'freq-none';
}

/* ============================================================
   1. TUZILMALAR
   ============================================================ */
function renderStructures(list) {
  const grid = document.getElementById('structureGrid');
  const counter = document.getElementById('structCounter');

  if (!grid) { console.error('renderStructures: #structureGrid topilmadi'); return; }
  if (!Array.isArray(list)) { console.error('renderStructures: list massiv emas'); return; }

  if (counter && typeof structures !== 'undefined') {
    counter.textContent = `${list.length} ta tuzilma ko'rsatilmoqda (jami ${structures.length})`;
  }

  if (list.length === 0) {
    grid.innerHTML = '<p class="no-results">Hech narsa topilmadi. Filtrlarni o\'zgartirib ko\'ring.</p>';
    return;
  }

  grid.innerHTML = list.map(s => {
    const examples = Array.isArray(s?.examples) ? s.examples : [];
    const firstExample = examples[0] || null;

    return `
    <div class="card" id="card-${escapeHtml(s?.id)}" onclick="openStructure('${escapeHtml(s?.id)}')" style="cursor: pointer;">
      <div class="badge-row">
        <span class="badge level-${escapeHtml(s?.level)}">${escapeHtml(s?.level)}</span>
        <span class="badge band">IELTS ${escapeHtml(s?.ieltsBand)}</span>
        <span class="badge idtag">${escapeHtml(s?.id)}</span>
      </div>
      <h3>${escapeHtml(s?.name)}</h3>
      <div class="formula">${escapeHtml(s?.formula)}</div>
      ${firstExample ? `
        <div class="example">
          <span class="tag">${escapeHtml(firstExample?.level)} · IELTS ${escapeHtml(firstExample?.band)}</span><br>
          ${escapeHtml(firstExample?.sentence)}<br>
          <span class="tr">${escapeHtml(firstExample?.translation)}</span>
        </div>
      ` : ''}
      <button class="btn-detail" onclick="event.stopPropagation(); openStructure('${escapeHtml(s?.id)}')">
        <span class="arrow">→</span> Batafsil o'rganish
      </button>
    </div>
    `;
  }).join('');
}

/* ============================================================
   2. SO'ZLAR
   ============================================================ */
function renderVocab(list) {
  const grid = document.getElementById('vocabGrid');
  const counter = document.getElementById('vocabCounter');

  if (!grid) { console.error('renderVocab: #vocabGrid topilmadi'); return; }
  if (!Array.isArray(list)) { console.error('renderVocab: list massiv emas'); return; }

  if (counter && typeof vocabulary !== 'undefined') {
    const counts = { B1: 0, B2: 0, C1: 0 };
    vocabulary.forEach(v => {
      if (v && counts[v.level] !== undefined) counts[v.level]++;
    });
    counter.textContent =
      `${list.length} ta so'z ko'rsatilmoqda (jami ${vocabulary.length} ta — B1: ${counts.B1}, B2: ${counts.B2}, C1: ${counts.C1})`;
  }

  if (list.length === 0) {
    grid.innerHTML = '<p class="no-results">Hech narsa topilmadi.</p>';
    return;
  }

  grid.innerHTML = list.map(v => {
    const id = v?.id || '';
    const word = v?.word || '';
    const pos = v?.pos || '';
    const uz = v?.uz || '';
    const en = v?.en || '';
    const level = v?.level || 'B1';
    const firstEx = (Array.isArray(v?.examples) && v.examples[0]) ? v.examples[0] : null;

    return `
    <div class="word-card" style="cursor: pointer;" onclick="openVocab('${escapeHtml(id)}')">
      <div class="badge-row">
        <span class="badge level-${escapeHtml(level)}">${escapeHtml(level)}</span>
        <span class="badge idtag">${escapeHtml(id)}</span>
        ${pos ? `<span class="badge badge-pos">${escapeHtml(pos)}</span>` : ''}
      </div>
      <div class="word">${escapeHtml(word)}</div>
      <div class="def">🇺🇿 ${escapeHtml(uz)}</div>
      ${en ? `<div class="ex" style="font-style: normal;">${escapeHtml(en)}</div>` : ''}
      ${firstEx ? `<div class="ex">"${escapeHtml(firstEx?.sentence)}"</div>` : ''}
    </div>
    `;
  }).join('');
}

/* ============================================================
   3. ZAMONLAR
   ============================================================ */
function renderTenses(list) {
  const grid = document.getElementById('tensesGrid');
  const counter = document.getElementById('tensesCounter');

  if (!grid) { console.error('renderTenses: #tensesGrid topilmadi'); return; }
  if (!Array.isArray(list)) { console.error('renderTenses: list massiv emas'); return; }

  if (counter && typeof tenses !== 'undefined') {
    counter.textContent = `${list.length} ta zamon ko'rsatilmoqda (jami ${tenses.length})`;
  }

  if (list.length === 0) {
    grid.innerHTML = '<p class="no-results">Hech narsa topilmadi.</p>';
    return;
  }

  grid.innerHTML = list.map(t => {
    const color = t?.color || '#6366f1';
    const formula = t?.formula?.positive || '—';

    return `
    <div class="card tense-card" style="--tense-color: ${escapeHtml(color)}; border-top-color: ${escapeHtml(color)}; cursor: pointer;" onclick="openTense('${escapeHtml(t?.id)}')">
      <div class="badge-row">
        <span class="badge level-${escapeHtml(t?.level)}">${escapeHtml(t?.level)}</span>
        <span class="badge idtag">${escapeHtml(t?.id)}</span>
        <span class="badge tense-icon-badge" style="--badge-color: ${escapeHtml(color)};">${escapeHtml(t?.icon)}</span>
      </div>
      <h3>${escapeHtml(t?.name)}</h3>
      <p class="tense-uz-name">${escapeHtml(t?.uzName)}</p>
      <p class="tense-short-desc">${escapeHtml(t?.shortDesc)}</p>
      <div class="formula" style="border-left-color:${escapeHtml(color)};">${escapeHtml(formula)}</div>
      <button class="btn-detail" style="pointer-events: none;">
        <span class="arrow">→</span> Batafsil o'rganish
      </button>
    </div>
    `;
  }).join('');
}

/* ============================================================
   4. NOTO'G'RI FE'LLAR — 150 ta
   ============================================================ */
function renderIrregular(list) {
  const grid = document.getElementById('irregularGrid');
  const counter = document.getElementById('irregularCounter');

  if (!grid) { console.error('renderIrregular: #irregularGrid topilmadi'); return; }
  if (!Array.isArray(list)) { console.error('renderIrregular: list massiv emas'); return; }

  if (counter && typeof irregularVerbs !== 'undefined') {
    const counts = { B1: 0, B2: 0, C1: 0 };
    irregularVerbs.forEach(v => {
      if (v && counts[v.level] !== undefined) counts[v.level]++;
    });
    counter.textContent =
      `${list.length} ta fe'l ko'rsatilmoqda (jami ${irregularVerbs.length} ta — B1: ${counts.B1}, B2: ${counts.B2}, C1: ${counts.C1})`;
  }

  if (list.length === 0) {
    grid.innerHTML = '<p class="no-results">Hech narsa topilmadi. Filtrlarni o\'zgartirib ko\'ring.</p>';
    return;
  }

  grid.innerHTML = list.map(v => renderIrregularCard(v)).join('');
}

/* ============================================================
   FE'L KARTASI — to'liq
   ASOSIY TUZATISH: inline border-left-color OLIB TASHLANDI
   data-level CSS orqali boshqariladi
   ============================================================ */
function renderIrregularCard(v) {
  if (!v) return '';

  const level = v.level || 'B1';

  const ex = v.ex || v.examples || {};
  const exBase = ex.b || ex.base || '';
  const exPast = ex.p || ex.past || '';
  const exPP   = ex.pp || ex.pastParticiple || '';

  const related = Array.isArray(v.related) ? v.related : [];
  const ipa = v.ipa || '';

  const freq = v.freq || '';
  const freqClass = getFreqClass(freq);

  return `
    <div class="verb-card"
         id="verb-${escapeHtml(v.id)}"
         data-level="${escapeHtml(level)}"
         onclick="openIrregular('${escapeHtml(v.id)}')">

      <div class="badge-row">
        <span class="badge level-${escapeHtml(level)}">${escapeHtml(level)}</span>
        <span class="badge idtag">${escapeHtml(v.id)}</span>
        ${freq ? `<span class="badge verb-freq ${freqClass}">${escapeHtml(freq)}</span>` : ''}
      </div>

      <div class="verb-forms">
        <div class="verb-form">
          <span class="verb-form-label">V1</span>
          <span class="verb-form-value">${escapeHtml(v.base)}</span>
        </div>
        <span class="verb-arrow">→</span>
        <div class="verb-form">
          <span class="verb-form-label">V2</span>
          <span class="verb-form-value">${escapeHtml(v.past)}</span>
        </div>
        <span class="verb-arrow">→</span>
        <div class="verb-form">
          <span class="verb-form-label">V3</span>
          <span class="verb-form-value">${escapeHtml(v.pastParticiple)}</span>
        </div>

        <button
          class="verb-audio-btn"
          type="button"
          onclick="event.stopPropagation(); speakThreeForms('${escapeHtml(v.base)}','${escapeHtml(v.past)}','${escapeHtml(v.pastParticiple)}')"
          title="Uch shaklni eshitish"
          aria-label="Uch shaklni eshitish">
          🔊
        </button>
      </div>

      ${ipa ? `<div class="verb-ipa">🗣️ ${escapeHtml(ipa)}</div>` : ''}

      <div class="verb-uz">🇺🇿 ${escapeHtml(v.uz)}</div>

      <div class="verb-examples">
        ${exBase ? `
          <div class="verb-example">
            <span class="verb-example-label">V1</span>
            <span class="verb-example-text">${escapeHtml(exBase)}</span>
            <button class="verb-example-audio" type="button"
              onclick="event.stopPropagation(); speakWord('${escapeHtml(exBase)}')"
              title="Eshitish" aria-label="Eshitish">🔊</button>
          </div>
        ` : ''}
        ${exPast ? `
          <div class="verb-example">
            <span class="verb-example-label">V2</span>
            <span class="verb-example-text">${escapeHtml(exPast)}</span>
            <button class="verb-example-audio" type="button"
              onclick="event.stopPropagation(); speakWord('${escapeHtml(exPast)}')"
              title="Eshitish" aria-label="Eshitish">🔊</button>
          </div>
        ` : ''}
        ${exPP ? `
          <div class="verb-example">
            <span class="verb-example-label">V3</span>
            <span class="verb-example-text">${escapeHtml(exPP)}</span>
            <button class="verb-example-audio" type="button"
              onclick="event.stopPropagation(); speakWord('${escapeHtml(exPP)}')"
              title="Eshitish" aria-label="Eshitish">🔊</button>
          </div>
        ` : ''}
      </div>

      ${v.note ? `
        <div class="verb-note">
          <span class="verb-note-icon">💡</span>
          <span>${escapeHtml(v.note)}</span>
        </div>
      ` : ''}

      ${v.mistake ? `
        <div class="verb-mistake">
          <span class="verb-mistake-icon">⚠️</span>
          <span>${escapeHtml(v.mistake)}</span>
        </div>
      ` : ''}

      ${related.length > 0 ? `
        <div class="verb-related">
          <strong class="verb-related-title">🔗 Bog'liq:</strong>
          <div class="verb-related-list">
            ${related.map(w => `<span class="verb-related-tag">${escapeHtml(w)}</span>`).join('')}
          </div>
        </div>
      ` : ''}

    </div>
  `;
}

/* ============================================================
   GLOBAL EXPORT
   ============================================================ */
window.renderStructures = renderStructures;
window.renderVocab = renderVocab;
window.renderTenses = renderTenses;
window.renderIrregular = renderIrregular;
window.renderIrregularCard = renderIrregularCard;
window.getFreqClass = getFreqClass;
window.getLevelColor = getLevelColor;
window.escapeHtml = escapeHtml;