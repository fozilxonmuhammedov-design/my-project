/* ============================================================
   VOCABULARY DETAIL — SO'Z BATAFSIL SAHIFASI v3.0
   0 dan qayta yozilgan — Set 1 navigatsiyasi bilan
   ============================================================ */

const DEFAULT_TITLE_VOCAB = '🎯 IELTS Structure Lab — Warm Academic';

/* ============================================================
   1. SO'Z DETAIL SAHIFASINI OCHISH
   ============================================================ */
function openVocab(id) {
  if (typeof vocabulary === 'undefined' || !Array.isArray(vocabulary)) {
    console.error('vocabulary massivi topilmadi');
    return;
  }

  const word = vocabulary.find(v => v.id === id);
  if (!word) {
    console.error('So\'z topilmadi:', id);
    return;
  }

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  const page = document.getElementById('vocabDetailPage');
  if (!page) {
    console.error('vocabDetailPage topilmadi');
    return;
  }

  page.classList.add('active');
  page.style.setProperty('--vocab-color', getVocabLevelColor(word.level));
  page.innerHTML = renderVocabDetail(word);

  document.querySelectorAll('.site-nav .nav-btn').forEach(b => b.classList.remove('active'));

  document.title = `${word.word} — ${Array.isArray(word.uz) ? word.uz.join(', ') : word.uz} | IELTS Vocabulary`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   2. ORQAGA — SET 1 SAHIFASIGA QAYTISH
   ============================================================ */
function closeVocab() {
  if (typeof openVocabSet === 'function') {
    openVocabSet();
  } else {
    const page = document.getElementById('vocabDetailPage');
    const vocabSection = document.getElementById('vocab');
    if (page) page.classList.remove('active');
    if (vocabSection) vocabSection.classList.add('active');
  }

  document.title = DEFAULT_TITLE_VOCAB;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   3. DARAJA RANGI
   ============================================================ */
function getVocabLevelColor(level) {
  const colors = {
    A1: '#0891b2',
    A2: '#0d9488',
    B1: '#0d9488',
    B2: '#d97706',
    C1: '#b91c1c',
    C2: '#7c3aed'
  };
  return colors[level] || '#d97706';
}

/* ============================================================
   4. ESCAPE HTML
   ============================================================ */
function escapeVocabDetailHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================
   5. YORDAMCHI — ARRAYNI STRINGGA AYLANTIRISH
   ============================================================ */
function toText(val) {
  if (val === null || val === undefined) return '';
  if (Array.isArray(val)) return val.join(', ');
  return String(val);
}

/* ============================================================
   6. SO'Z DETAIL RENDER
   ============================================================ */
function renderVocabDetail(v) {
  const color = getVocabLevelColor(v.level);

  const examples = Array.isArray(v.examples) ? v.examples : [];
  const synonyms = Array.isArray(v.synonyms) ? v.synonyms : [];
  const antonyms = Array.isArray(v.antonyms) ? v.antonyms : [];
  const structures = Array.isArray(v.structures) ? v.structures : [];
  const collocations = Array.isArray(v.collocations) ? v.collocations : [];
  const idioms = Array.isArray(v.idioms) ? v.idioms : [];

  const uzText = toText(v.uz);
  const posText = toText(v.pos);

  return `
    <nav class="breadcrumb" aria-label="Navigatsiya">
      <button onclick="closeVocab()">So'zlar</button>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-current">${escapeVocabDetailHtml(v.word)} — ${escapeVocabDetailHtml(uzText)}</span>
    </nav>

    <div class="vocab-detail-header" style="border-top-color: ${color};">
      <button class="back-btn" onclick="closeVocab()"><span>←</span> Orqaga</button>

      <div class="vocab-header-content">
        <div class="vocab-icon-large">📚</div>
        <div class="vocab-header-text">
          <div class="vocab-badge-row">
            <span class="badge level-${escapeVocabDetailHtml(v.level)}">${escapeVocabDetailHtml(v.level)}</span>
            <span class="badge idtag">${escapeVocabDetailHtml(v.id)}</span>
            <span class="badge" style="background:${color}20;color:${color};">${escapeVocabDetailHtml(posText)}</span>
          </div>
          <h1 class="vocab-title">${escapeVocabDetailHtml(v.word)}</h1>
          <p class="vocab-ipa">${escapeVocabDetailHtml(v.ipa || '')}</p>
          <button class="vocab-speak-btn" onclick="speakWord('${escapeVocabDetailHtml(v.word)}')" title="Talaffuzni eshitish">🔊</button>
        </div>
      </div>

      <div class="vocab-meaning-hero">
        <p class="vocab-uz"><strong>🇺🇿 ${escapeVocabDetailHtml(uzText)}</strong></p>
        <p class="vocab-en">${escapeVocabDetailHtml(v.en || '')}</p>
      </div>
    </div>

    <div class="vocab-detail-body">

      ${examples.length > 0 ? `
      <section class="detail-block">
        <h2>📝 Misollar (${examples.length} ta)</h2>
        <div class="vocab-examples-list">
          ${examples.map((ex, i) => `
            <div class="vocab-example-card" style="border-left-color: ${color};">
              <div class="example-header">
                <span class="example-number" style="background: ${color};">${i + 1}</span>
                ${ex.note ? `<span class="example-note">💡 ${escapeVocabDetailHtml(ex.note)}</span>` : ''}
              </div>
              <p class="vocab-example-sentence">${escapeVocabDetailHtml(ex.sentence)}</p>
              <p class="vocab-example-translation">🇺🇿 ${escapeVocabDetailHtml(ex.translation)}</p>
              <button class="vocab-example-audio" onclick="speakWord(\`${escapeVocabDetailHtml(ex.sentence).replace(/`/g, '\\`')}\`)">🔊</button>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${synonyms.length > 0 ? `
      <section class="detail-block">
        <h2>🔗 O'xshash so'zlar (sinonimlar)</h2>
        <div class="vocab-synonyms-grid">
          ${synonyms.map(s => `
            <div class="vocab-synonym-card" style="border-left-color: ${color};">
              <span class="syn-word">${escapeVocabDetailHtml(s.word)}</span>
              ${s.note ? `<span class="syn-note">${escapeVocabDetailHtml(s.note)}</span>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${antonyms.length > 0 ? `
      <section class="detail-block">
        <h2>⚖️ Antonimlar (qarama-qarshi so'zlar)</h2>
        <div class="vocab-synonyms-grid">
          ${antonyms.map(s => `
            <div class="vocab-synonym-card" style="border-left-color: var(--danger);">
              <span class="syn-word">${escapeVocabDetailHtml(s.word)}</span>
              ${s.note ? `<span class="syn-note">${escapeVocabDetailHtml(s.note)}</span>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${structures.length > 0 ? `
      <section class="detail-block">
        <h2>📐 Qaysi structure bilan ishlatish mumkin?</h2>
        <div class="vocab-structures-list">
          ${structures.map(st => `
            <div class="vocab-structure-card" style="border-left-color: ${color};">
              <div class="vocab-structure-header">
                <span class="vocab-structure-id">${escapeVocabDetailHtml(st.id)}</span>
                <span class="vocab-structure-name">${escapeVocabDetailHtml(st.name)}</span>
              </div>
              <p class="vocab-structure-example">"${escapeVocabDetailHtml(st.example)}"</p>
              ${st.note ? `<p class="vocab-structure-note">💡 ${escapeVocabDetailHtml(st.note)}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${collocations.length > 0 ? `
      <section class="detail-block">
        <h2>🧩 Collocations (birga ishlatiladigan so'zlar)</h2>
        <div class="vocab-collocations-grid">
          ${collocations.map(c => `
            <span class="vocab-collocation" style="background:${color}10;color:${color};border-color:${color}30;">
              ${escapeVocabDetailHtml(c)}
            </span>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${v.ieltsUsage ? `
      <section class="detail-block">
        <h2>🎯 IELTS'da qanday ishlatiladi?</h2>
        <div class="vocab-ielts-grid">
          ${v.ieltsUsage.writingTask1 ? `
          <div class="vocab-ielts-item" style="border-left-color: ${color};">
            <span class="iu-label">📝 Writing Task 1</span>
            <span class="iu-value">${escapeVocabDetailHtml(v.ieltsUsage.writingTask1)}</span>
          </div>
          ` : ''}
          ${v.ieltsUsage.writingTask2 ? `
          <div class="vocab-ielts-item" style="border-left-color: ${color};">
            <span class="iu-label">📝 Writing Task 2</span>
            <span class="iu-value">${escapeVocabDetailHtml(v.ieltsUsage.writingTask2)}</span>
          </div>
          ` : ''}
          ${v.ieltsUsage.speaking ? `
          <div class="vocab-ielts-item" style="border-left-color: ${color};">
            <span class="iu-label">🗣️ Speaking</span>
            <span class="iu-value">${escapeVocabDetailHtml(v.ieltsUsage.speaking)}</span>
          </div>
          ` : ''}
        </div>
        ${v.ieltsUsage.example ? `
        <div class="vocab-ielts-example-box" style="border-left-color: ${color};">
          <span class="ielts-example-label">📌 Misol:</span>
          <p class="ielts-example-text">"${escapeVocabDetailHtml(v.ieltsUsage.example)}"</p>
        </div>
        ` : ''}
      </section>
      ` : ''}

      ${idioms.length > 0 ? `
      <section class="detail-block">
        <h2>💬 Idiomlar va iboralar</h2>
        <div class="vocab-idioms-list">
          ${idioms.map(id => `
            <div class="vocab-idiom-card" style="border-left-color: ${color};">
              <div class="vocab-idiom-header">
                <code class="vocab-idiom-phrase">${escapeVocabDetailHtml(id.phrase)}</code>
                <span class="vocab-idiom-meaning">${escapeVocabDetailHtml(id.meaning)}</span>
              </div>
              <p class="vocab-idiom-example">📝 ${escapeVocabDetailHtml(id.example)}</p>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <section class="detail-block">
        <h2>📊 Qo'shimcha ma'lumot</h2>
        <div class="vocab-info-grid">
          <div class="vocab-info-item" style="border-left-color: ${color};">
            <span class="info-label">Chastota</span>
            <span class="info-value">${escapeVocabDetailHtml(v.frequency || 'medium')}</span>
          </div>
          <div class="vocab-info-item" style="border-left-color: ${color};">
            <span class="info-label">Qiyinlik</span>
            <span class="info-value">${'⭐'.repeat(Number(v.difficulty) || 2)}</span>
          </div>
          <div class="vocab-info-item" style="border-left-color: ${color};">
            <span class="info-label">Turkum</span>
            <span class="info-value">${escapeVocabDetailHtml(posText)}</span>
          </div>
        </div>
        ${v.tags && v.tags.length > 0 ? `
        <div class="vocab-tags">
          ${v.tags.map(t => `<span class="vocab-tag" style="background:${color}15;color:${color};">#${escapeVocabDetailHtml(t)}</span>`).join('')}
        </div>
        ` : ''}
      </section>

    </div>
  `;
}

/* ============================================================
   7. GLOBAL EKSPORT
   ============================================================ */
window.openVocab = openVocab;
window.closeVocab = closeVocab;