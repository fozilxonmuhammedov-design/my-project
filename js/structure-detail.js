/* ============================================================
   STRUCTURE DETAIL — MUKAMMAL RENDER
   Version: 6.0 "Perfect Edition"
   ============================================================ */

const DEFAULT_TITLE = '🎯 IELTS Structure Lab — Warm Academic';

function openStructure(id) {
  if (typeof structures === 'undefined' || !Array.isArray(structures)) {
    console.error('structures massivi topilmadi');
    return;
  }

  const structure = structures.find(s => s.id === id);
  if (!structure) {
    console.error('Structure topilmadi:', id);
    return;
  }

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  const page = document.getElementById('structureDetailPage');
  if (!page) {
    console.error('structureDetailPage topilmadi');
    return;
  }

  page.classList.add('active');
  page.style.setProperty('--structure-color', getLevelColor(structure.level));
  page.innerHTML = renderStructureDetail(structure);

  document.querySelectorAll('.site-nav .nav-btn').forEach(b => b.classList.remove('active'));

  document.title = `${structure.id} — ${structure.name} | IELTS Structure Lab`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeStructure() {
  const page = document.getElementById('structureDetailPage');
  const structuresSection = document.getElementById('structures');
  if (page) page.classList.remove('active');
  if (structuresSection) structuresSection.classList.add('active');

  const navBtns = document.querySelectorAll('.site-nav .nav-btn');
  if (navBtns[0]) navBtns[0].classList.add('active');

  document.title = DEFAULT_TITLE;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getLevelColor(level) {
  const colors = { B1: '#0d9488', B2: '#d97706', C1: '#b91c1c' };
  return colors[level] || '#d97706';
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================
   ASOSIY RENDER
   ============================================================ */
function renderStructureDetail(s) {
  const color = getLevelColor(s.level);

  return `
    <!-- BREADCRUMB -->
    <nav class="breadcrumb" aria-label="Navigatsiya">
      <button onclick="closeStructure()">Tuzilmalar</button>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-current">${escapeHtml(s.id)} — ${escapeHtml(s.name)}</span>
    </nav>

    <!-- HEADER -->
    ${renderHeader(s, color)}

    <div class="structure-detail-body">
      ${renderExplanation(s, color)}
      ${renderHowToUse(s, color)}
      ${renderWhenToUse(s, color)}
      ${renderInfo(s, color)}
      ${renderFormulaExplained(s, color)}
      ${renderExamples(s, color)}
      ${renderMistakes(s, color)}
      ${renderCompareWith(s, color)}
      ${renderVariations(s, color)}
      ${renderRelatedWords(s, color)}
      ${renderIeltsUsage(s, color)}
      ${renderTips(s, color)}
      ${renderMiniTest(s, color)}
      ${renderRelatedStructures(s, color)}
    </div>
  `;
}

/* ============================================================
   HEADER
   ============================================================ */
function renderHeader(s, color) {
  return `
    <div class="structure-detail-header" style="border-top-color: ${color};">
      <button class="back-btn" onclick="closeStructure()">
        <span>←</span> Orqaga
      </button>

      <div class="structure-header-content">
        <div class="structure-icon-large">📐</div>
        <div class="structure-header-text">
          <div class="structure-badge-row">
            <span class="badge level-${escapeHtml(s.level)}">${escapeHtml(s.level)}</span>
            <span class="badge band">IELTS ${escapeHtml(s.ieltsBand)}</span>
            <span class="badge idtag">${escapeHtml(s.id)}</span>
            ${s.category ? `<span class="badge category-tag">${escapeHtml(s.category)}</span>` : ''}
            ${s.difficulty ? `<span class="badge" style="background: var(--purple-bg); color: var(--purple-text);">${'★'.repeat(s.difficulty)}</span>` : ''}
          </div>
          <h1 class="structure-title">${escapeHtml(s.name)}</h1>
        </div>
      </div>

      <div class="structure-formula-hero" style="border-left-color: ${color};">
        <span class="formula-label-hero">📐 Formula</span>
        <code>${escapeHtml(s.formula)}</code>
      </div>
    </div>
  `;
}

/* ============================================================
   1. EXPLANATION + DEEP + WHY
   ============================================================ */
function renderExplanation(s, color) {
  if (!s.explanation && !s.deepExplanation) return '';

  return `
    <section class="detail-block">
      <h2>📖 Bu tuzilma nima?</h2>

      ${s.explanation ? `
        <div class="deep-explanation" style="border-left-color: ${color};">
          <p>${escapeHtml(s.explanation)}</p>
        </div>
      ` : ''}

      ${s.deepExplanation ? `
        <div class="deep-explanation" style="border-left-color: ${color}; margin-top: 1rem;">
          <p>${escapeHtml(s.deepExplanation)}</p>
        </div>
      ` : ''}

      ${s.whyItMatters ? `
        <div class="why-it-matters">
          <strong>Nega bu muhim?</strong> ${escapeHtml(s.whyItMatters)}
        </div>
      ` : ''}
    </section>
  `;
}

/* ============================================================
   2. HOW TO USE
   ============================================================ */
function renderHowToUse(s, color) {
  if (!s.howToUse || !Array.isArray(s.howToUse) || s.howToUse.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>🛠️ Qanday quriladi? (qadam-baqadam)</h2>
      <div class="how-to-use-list">
        ${s.howToUse.map((step, i) => {
          const stepNum = step.step || (i + 1);
          const title = step.title || step.text || '';
          const detail = step.detail || '';
          const example = step.example || '';

          return `
            <div class="how-to-step" style="border-left-color: ${color};">
              <span class="step-number" style="background: ${color};">${stepNum}</span>
              <div class="step-content">
                ${title ? `<div class="step-title">${escapeHtml(title)}</div>` : ''}
                ${detail ? `<div class="step-detail">${escapeHtml(detail)}</div>` : ''}
                ${example ? `<div class="step-example">${escapeHtml(example)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

/* ============================================================
   3. WHEN TO USE
   ============================================================ */
function renderWhenToUse(s, color) {
  if (!s.whenToUse) return '';

  const positive = s.whenToUse.positive || [];
  const negative = s.whenToUse.negative || [];

  if (positive.length === 0 && negative.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>🎯 Qachon ishlatiladi?</h2>
      <div class="when-to-use-section">
        ${positive.length > 0 ? `
          <div class="when-to-use-group positive">
            <div class="when-group-header">
              <span class="when-group-icon">✅</span>
              <span class="when-group-title">To'g'ri ishlatiladi (${positive.length})</span>
            </div>
            <div class="when-group-list">
              ${positive.map(item => `
                <div class="when-item-card">
                  <div class="when-item-situation">
                    ${escapeHtml(item.situation)}
                    ${item.band ? `<span class="when-item-band">IELTS ${escapeHtml(item.band)}</span>` : ''}
                  </div>
                  ${item.example ? `<div class="when-item-example">"${escapeHtml(item.example)}"</div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${negative.length > 0 ? `
          <div class="when-to-use-group negative">
            <div class="when-group-header">
              <span class="when-group-icon">❌</span>
              <span class="when-group-title">Noto'g'ri ishlatiladi (${negative.length})</span>
            </div>
            <div class="when-group-list">
              ${negative.map(item => `
                <div class="when-item-card">
                  <div class="when-item-situation">${escapeHtml(item.situation)}</div>
                  ${item.wrong ? `<div class="when-item-example">❌ ${escapeHtml(item.wrong)}</div>` : ''}
                  ${item.why ? `<div class="when-item-why">${escapeHtml(item.why)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

/* ============================================================
   4. INFO GRID
   ============================================================ */
function renderInfo(s, color) {
  return `
    <section class="detail-block">
      <h2>📋 Umumiy ma'lumot</h2>
      <div class="structure-info-grid">
        <div class="info-item" style="border-left-color: ${color};">
          <span class="info-label">Daraja</span>
          <span class="info-value">${escapeHtml(s.level)}</span>
        </div>
        <div class="info-item" style="border-left-color: ${color};">
          <span class="info-label">IELTS Ball</span>
          <span class="info-value">${escapeHtml(s.ieltsBand)}</span>
        </div>
        <div class="info-item" style="border-left-color: ${color};">
          <span class="info-label">Kategoriya</span>
          <span class="info-value" style="font-size: 0.9rem;">${escapeHtml(s.category || '—')}</span>
        </div>
        <div class="info-item" style="border-left-color: ${color};">
          <span class="info-label">Qiyinlik</span>
          <span class="info-value">${s.difficulty ? '★'.repeat(s.difficulty) : '—'}</span>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================
   5. FORMULA EXPLAINED
   ============================================================ */
function renderFormulaExplained(s, color) {
  if (!s.formula) return '';

  return `
    <section class="detail-block">
      <h2>📐 Formula tushuntirilishi</h2>
      <div class="formula-explained" style="border-left-color: ${color};">
        <p class="formula-main">${escapeHtml(s.formula)}</p>
        <div class="formula-breakdown">
          ${explainFormula(s.formula, color)}
        </div>
      </div>
    </section>
  `;
}

function explainFormula(formula, color) {
  if (!formula) return '';

  const parts = formula.split('+').map(p => p.trim()).filter(Boolean);

  const partMeanings = {
    'S': 'Subject — Ega (kim? nima?)',
    'V1': "Verb 1 — Fe'lning 1-shakli (go, eat, work)",
    'V2': "Verb 2 — Fe'lning 2-shakli (went, ate, worked)",
    'V3': "Verb 3 — Fe'lning 3-shakli (gone, eaten, worked)",
    'V1-ing': "Verb + -ing — Fe'l + -ing (going, eating)",
    'V-ing': "Verb + -ing — Fe'l + -ing (going, eating)",
    'Adj': 'Adjective — Sifat (good, difficult)',
    'Adv': 'Adverb — Ravish (quickly, well)',
    'N': 'Noun — Ot (people, city)',
    'NP': 'Noun Phrase — Ot iborasi',
    'do/does': "Yordamchi fe'l (Present Simple)",
    'did': "Yordamchi fe'l (Past Simple)",
    'have/has': "Yordamchi fe'l (Present Perfect)",
    'had': "Yordamchi fe'l (Past Perfect)",
    'will': "Yordamchi fe'l (Future)",
    'be': "Yordamchi fe'l (am/is/are/was/were)",
    'not': "Inkor qo'shimchasi",
    'modal': "Modal fe'l (can, should, must)",
    'it': "Bo'sh ega (It is...)",
    'there': 'There is / There are',
    'if': "Shart bog'lovchisi",
    'that': "Bog'lovchi",
    'than': "Qiyoslash bog'lovchisi",
    'when': "Vaqt bog'lovchisi",
    'while': "Parallel vaqt bog'lovchisi",
    'whereas': "Qiyoslash bog'lovchisi",
    'clause': 'Clause — To\'liq gap',
    'place': "Joy (outside, here)"
  };

  const cleaned = [...new Set(parts.map(p => p.replace(/[?,.]/g, '').trim()))].filter(Boolean);

  const result = cleaned.map(part => {
    const meaning = partMeanings[part];
    if (!meaning) return '';
    return `
      <div class="formula-part" style="border-left-color: ${color};">
        <code>${escapeHtml(part)}</code>
        <span class="formula-part-meaning">${meaning}</span>
      </div>
    `;
  }).filter(Boolean).join('');

  if (!result) {
    return `<div class="formula-part" style="border-left-color: ${color};">
      <code>${escapeHtml(formula)}</code>
      <span class="formula-part-meaning">Formula tushuntirilishi mavjud emas</span>
    </div>`;
  }

  return result;
}

/* ============================================================
   6. EXAMPLES (MUKAMMAL)
   ============================================================ */
function renderExamples(s, color) {
  if (!s.examples || !Array.isArray(s.examples) || s.examples.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>📝 Misollar (${s.examples.length} ta)</h2>
      <div class="structure-examples-list">
        ${s.examples.map((ex, i) => {
          return `
            <div class="structure-example-card" style="border-left-color: ${color};">
              <div class="example-header">
                <span class="example-number" style="background: ${color};">${i + 1}</span>
                <span class="badge level-${escapeHtml(ex.level)}">${escapeHtml(ex.level)}</span>
                <span class="badge band">IELTS ${escapeHtml(ex.band)}</span>
                ${ex.common ? `<span class="badge" style="background: var(--success-bg); color: var(--success-text);">Ko'p ishlatiladi</span>` : ''}
              </div>

              <p class="structure-example-sentence">${highlightStructure(ex.sentence, color)}</p>
              <p class="structure-example-translation">🇺🇿 ${escapeHtml(ex.translation)}</p>

              ${ex.wordByWord && ex.wordByWord.length > 0 ? `
                <div class="word-by-word">
                  <div class="word-by-word-title">So'zma-so'z tahlil</div>
                  <div class="word-by-word-list">
                    ${ex.wordByWord.map(w => `
                      <div class="word-by-word-item">
                        <span class="wbw-word">${escapeHtml(w.word)}</span>
                        <span class="wbw-type">${escapeHtml(w.type)}</span>
                        <span class="wbw-meaning">${escapeHtml(w.meaning)}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${ex.grammar ? `
                <div class="grammar-analysis">
                  ${escapeHtml(ex.grammar)}
                </div>
              ` : ''}

              ${ex.note ? `<p class="structure-example-note">💡 ${escapeHtml(ex.note)}</p>` : ''}

              ${ex.alternative ? `
                <div class="alternative-sentence">
                  ${escapeHtml(ex.alternative)}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function highlightStructure(sentence, color) {
  if (!sentence) return '';

  const keywords = [
    'not only', 'but also', 'no sooner', 'even though', 'in spite of',
    'it is said', 'it is believed', 'it is widely', 'it is often',
    'there is', 'there are', 'there was', 'there were',
    'never', 'rarely', 'seldom', 'hardly', 'scarcely', 'only',
    'such', 'so', 'although', 'despite', 'whereas',
    'while', 'because', 'since', 'if', 'unless', 'whether',
    'what'
  ];

  let result = sentence;

  keywords.forEach(kw => {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|\\s)(${escaped})(?=\\s|$|[.,!?;:])`, 'gi');
    result = result.replace(regex, `$1<mark style="background: ${color}20; color: ${color}; padding: 2px 6px; border-radius: 4px; font-weight: 700;">$2</mark>`);
  });

  return result;
}

/* ============================================================
   7. MISTAKES (MUKAMMAL)
   ============================================================ */
function renderMistakes(s, color) {
  if (!s.commonMistakes || !Array.isArray(s.commonMistakes) || s.commonMistakes.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>⚠️ Ko'p uchraydigan xatolar (${s.commonMistakes.length} ta)</h2>
      <div class="mistakes-detailed">
        ${s.commonMistakes.map(m => {
          const freqClass = m.frequency === 'very common' ? 'very-common' : 
                           m.frequency === 'common' ? 'common' : 'rare';
          const freqText = m.frequency === 'very common' ? 'Juda ko\'p' :
                          m.frequency === 'common' ? 'Ko\'p' : 'Kam';

          return `
            <div class="mistake-card">
              <div class="mistake-header">
                ${m.frequency ? `<span class="mistake-frequency ${freqClass}">${freqText}</span>` : ''}
                ${m.level ? `<span class="badge level-${escapeHtml(m.level)}">${escapeHtml(m.level)}</span>` : ''}
              </div>

              <div class="mistake-wrong">${escapeHtml(m.wrong)}</div>
              <div class="mistake-correct">${escapeHtml(m.correct)}</div>

              ${m.why ? `<div class="mistake-why">${escapeHtml(m.why)}</div>` : ''}
              ${m.explanation ? `<div class="mistake-explanation">${escapeHtml(m.explanation)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

/* ============================================================
   8. COMPARE WITH
   ============================================================ */
function renderCompareWith(s, color) {
  if (!s.compareWith || !Array.isArray(s.compareWith) || s.compareWith.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>🔄 Boshqa tuzilmalar bilan taqqoslash</h2>
      <div class="compare-list">
        ${s.compareWith.map(c => `
          <div class="compare-box">
            <div class="compare-header">
              <strong>${escapeHtml(c.structure)}</strong>
            </div>
            <p class="compare-difference">${escapeHtml(c.difference)}</p>

            ${c.whenUseA || c.whenUseB ? `
              <div class="compare-when">
                ${c.whenUseA ? `<div class="compare-when-item a"><strong>Qachon A</strong>${escapeHtml(c.whenUseA)}</div>` : ''}
                ${c.whenUseB ? `<div class="compare-when-item b"><strong>Qachon B</strong>${escapeHtml(c.whenUseB)}</div>` : ''}
              </div>
            ` : ''}

            ${c.examples ? `
              <div class="compare-examples-grid">
                ${c.examples.a ? `<div class="compare-example-item a"><strong>A</strong>${escapeHtml(c.examples.a)}</div>` : ''}
                ${c.examples.b ? `<div class="compare-example-item b"><strong>B</strong>${escapeHtml(c.examples.b)}</div>` : ''}
              </div>
            ` : c.example ? `
              <p class="compare-example">📌 ${escapeHtml(c.example)}</p>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

/* ============================================================
   9. VARIATIONS
   ============================================================ */
function renderVariations(s, color) {
  if (!s.variations || !Array.isArray(s.variations) || s.variations.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>🔀 Boshqa shakllari (${s.variations.length} ta)</h2>
      <div class="variations-list">
        ${s.variations.map(v => `
          <div class="variation-card" style="border-left-color: ${color};">
            <div class="variation-header">
              <code class="variation-form">${escapeHtml(v.form)}</code>
              <span class="variation-meaning">${escapeHtml(v.meaning)}</span>
            </div>
            ${v.nuance ? `<div class="variation-nuance">${escapeHtml(v.nuance)}</div>` : ''}
            <p class="variation-example">📝 ${escapeHtml(v.example)}</p>
            ${v.translation ? `<p class="variation-translation">🇺🇿 ${escapeHtml(v.translation)}</p>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

/* ============================================================
   10. RELATED WORDS (BUJUQ!)
   ============================================================ */
function renderRelatedWords(s, color) {
  if (!s.relatedWords) return '';

  const categories = [
    { key: 'nouns', title: 'Otlar (Nouns)', icon: '📦' },
    { key: 'verbs', title: "Fe'llar (Verbs)", icon: '⚡' },
    { key: 'adjectives', title: 'Sifatlar (Adjectives)', icon: '✨' },
    { key: 'phrases', title: 'Iboralar (Phrases)', icon: '💬' }
  ];

  const hasAny = categories.some(cat => 
    Array.isArray(s.relatedWords[cat.key]) && s.relatedWords[cat.key].length > 0
  );

  if (!hasAny) return '';

  return `
    <section class="detail-block">
      <h2>🔗 Mos so'zlar (Related Words)</h2>
      <p class="detail-desc">Bu tuzilma bilan birga ishlatiladigan so'zlar va iboralar:</p>
      <div class="related-words-section">
        ${categories.map(cat => {
          const items = s.relatedWords[cat.key];
          if (!Array.isArray(items) || items.length === 0) return '';

          return `
            <div class="related-words-category" style="border-left-color: ${color};">
              <div class="related-words-category-header">
                <span class="related-words-category-icon">${cat.icon}</span>
                <span class="related-words-category-title">${cat.title}</span>
                <span class="related-words-category-count">${items.length}</span>
              </div>
              <div class="related-words-grid">
                ${items.map(item => {
                  const word = item.word || item.phrase || '';
                  const uz = item.uz || '';
                  const collocation = item.collocation || '';
                  const example = item.example || '';
                  const level = item.level || s.level;
                  const form = item.form || '';
                  const usage = item.usage || '';
                  const band = item.band || '';

                  return `
                    <div class="related-word-card">
                      <div class="rw-header">
                        <span class="rw-word">${escapeHtml(word)}</span>
                        <span class="badge level-${escapeHtml(level)}">${escapeHtml(level)}</span>
                      </div>
                      ${uz ? `<div class="rw-uz">🇺🇿 ${escapeHtml(uz)}</div>` : ''}
                      ${form ? `<span class="rw-form">${escapeHtml(form)}</span>` : ''}
                      ${collocation ? `<div class="rw-collocation">${escapeHtml(collocation)}</div>` : ''}
                      ${usage ? `<div class="rw-collocation" style="background: var(--info-bg); color: var(--info-text);">${escapeHtml(usage)}</div>` : ''}
                      ${band ? `<span class="badge band">IELTS ${escapeHtml(band)}</span>` : ''}
                      ${example ? `<div class="rw-example">"${escapeHtml(example)}"</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

/* ============================================================
   11. IELTS USAGE (MUKAMMAL)
   ============================================================ */
function renderIeltsUsage(s, color) {
  if (!s.ieltsUsage) return '';

  const usage = s.ieltsUsage;

  return `
    <section class="detail-block">
      <h2>🎯 IELTS'da qanday ishlatiladi?</h2>
      <div class="ielts-usage-container">
        ${usage.writingTask1 ? `
          <div class="ielts-usage-section" style="border-left-color: ${color};">
            <div class="ielts-usage-section-header">
              <span class="ielts-usage-section-icon">📝</span>
              <span class="ielts-usage-section-title">Writing Task 1</span>
            </div>
            ${usage.writingTask1.description ? `<div class="ielts-usage-description">${escapeHtml(usage.writingTask1.description)}</div>` : ''}
            ${Array.isArray(usage.writingTask1.examples) && usage.writingTask1.examples.length > 0 ? `
              <div class="ielts-examples-list">
                ${usage.writingTask1.examples.map(ex => `
                  <div class="ielts-example-card">
                    <div class="ielts-example-header">
                      <span class="badge band">IELTS ${escapeHtml(ex.band)}</span>
                    </div>
                    <div class="ielts-example-sentence">${escapeHtml(ex.sentence)}</div>
                    ${ex.note ? `<div class="ielts-example-note">💡 ${escapeHtml(ex.note)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            ${Array.isArray(usage.writingTask1.tips) && usage.writingTask1.tips.length > 0 ? `
              <div class="ielts-tips-list">
                ${usage.writingTask1.tips.map(tip => `<div class="ielts-tip">${escapeHtml(tip)}</div>`).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        ${usage.writingTask2 ? `
          <div class="ielts-usage-section" style="border-left-color: ${color};">
            <div class="ielts-usage-section-header">
              <span class="ielts-usage-section-icon">📝</span>
              <span class="ielts-usage-section-title">Writing Task 2</span>
            </div>
            ${usage.writingTask2.description ? `<div class="ielts-usage-description">${escapeHtml(usage.writingTask2.description)}</div>` : ''}
            ${Array.isArray(usage.writingTask2.examples) && usage.writingTask2.examples.length > 0 ? `
              <div class="ielts-examples-list">
                ${usage.writingTask2.examples.map(ex => `
                  <div class="ielts-example-card">
                    <div class="ielts-example-header">
                      <span class="badge band">IELTS ${escapeHtml(ex.band)}</span>
                    </div>
                    <div class="ielts-example-sentence">${escapeHtml(ex.sentence)}</div>
                    ${ex.note ? `<div class="ielts-example-note">💡 ${escapeHtml(ex.note)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            ${Array.isArray(usage.writingTask2.tips) && usage.writingTask2.tips.length > 0 ? `
              <div class="ielts-tips-list">
                ${usage.writingTask2.tips.map(tip => `<div class="ielts-tip">${escapeHtml(tip)}</div>`).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        ${usage.speaking ? `
          <div class="ielts-usage-section" style="border-left-color: ${color};">
            <div class="ielts-usage-section-header">
              <span class="ielts-usage-section-icon">🗣️</span>
              <span class="ielts-usage-section-title">Speaking</span>
            </div>

            ${usage.speaking.part1 ? `
              <div style="margin-bottom: 1rem;">
                <strong style="font-size: 0.85rem; color: var(--text-bright);">Part 1</strong>
                ${usage.speaking.part1.description ? `<p class="ielts-usage-description">${escapeHtml(usage.speaking.part1.description)}</p>` : ''}
                ${Array.isArray(usage.speaking.part1.examples) ? `
                  <div class="ielts-examples-list">
                    ${usage.speaking.part1.examples.map(ex => `
                      <div class="ielts-example-card">
                        <div class="ielts-example-sentence">"${escapeHtml(ex)}"</div>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}

            ${usage.speaking.part2 ? `
              <div style="margin-bottom: 1rem;">
                <strong style="font-size: 0.85rem; color: var(--text-bright);">Part 2</strong>
                ${usage.speaking.part2.description ? `<p class="ielts-usage-description">${escapeHtml(usage.speaking.part2.description)}</p>` : ''}
                ${Array.isArray(usage.speaking.part2.examples) ? `
                  <div class="ielts-examples-list">
                    ${usage.speaking.part2.examples.map(ex => `
                      <div class="ielts-example-card">
                        <div class="ielts-example-sentence">"${escapeHtml(ex)}"</div>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}

            ${usage.speaking.part3 ? `
              <div>
                <strong style="font-size: 0.85rem; color: var(--text-bright);">Part 3</strong>
                ${usage.speaking.part3.description ? `<p class="ielts-usage-description">${escapeHtml(usage.speaking.part3.description)}</p>` : ''}
                ${Array.isArray(usage.speaking.part3.examples) ? `
                  <div class="ielts-examples-list">
                    ${usage.speaking.part3.examples.map(ex => `
                      <div class="ielts-example-card">
                        <div class="ielts-example-sentence">"${escapeHtml(ex)}"</div>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

/* ============================================================
   12. TIPS (MUKAMMAL)
   ============================================================ */
function renderTips(s, color) {
  if (!s.tips) return '';

  const tipGroups = [
    { key: 'general', title: 'Umumiy maslahatlar', icon: '💡' },
    { key: 'advanced', title: "Ilg'or maslahatlar", icon: '🎯' },
    { key: 'band7plus', title: '7.0+ uchun maslahatlar', icon: '⭐', special: 'band7plus' },
    { key: 'mistakes', title: 'Xatolardan qochish', icon: '⚠️', special: 'mistakes' }
  ];

  const hasAny = tipGroups.some(g => 
    Array.isArray(s.tips[g.key]) && s.tips[g.key].length > 0
  );

  if (!hasAny) return '';

  return `
    <section class="detail-block">
      <h2>💡 Amaliy maslahatlar</h2>
      <div class="tips-container">
        ${tipGroups.map(group => {
          const items = s.tips[group.key];
          if (!Array.isArray(items) || items.length === 0) return '';

          return `
            <div class="tips-group ${group.special || ''}">
              <div class="tips-group-header">
                <span class="tips-group-icon">${group.icon}</span>
                <span class="tips-group-title">${group.title}</span>
              </div>
              <div class="tips-group-list">
                ${items.map(tip => `<div class="tip-item">${escapeHtml(tip)}</div>`).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

/* ============================================================
   13. MINI TEST
   ============================================================ */
function renderMiniTest(s, color) {
  if (!s.miniTest || !Array.isArray(s.miniTest) || s.miniTest.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>🧪 O'zingizni sinang (${s.miniTest.length} ta savol)</h2>
      <div class="mini-test" id="miniTest-${s.id}">
        ${s.miniTest.map((q, qi) => `
          <div class="test-question" data-q="${qi}">
            <p class="test-q-text">${qi + 1}. ${escapeHtml(q.question)}</p>
            <div class="test-options">
              ${q.options.map((opt, oi) => `
                <button class="test-option" onclick="checkStructureTest('${s.id}', ${qi}, ${oi}, ${q.correct})">
                  <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
                  <span class="option-text">${escapeHtml(opt)}</span>
                </button>
              `).join('')}
            </div>
            <div class="test-feedback" id="feedback-${s.id}-${qi}"></div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function checkStructureTest(structId, qIndex, selected, correct) {
  const feedback = document.getElementById(`feedback-${structId}-${qIndex}`);
  if (!feedback) return;

  const questionDiv = feedback.closest('.test-question');
  if (!questionDiv) return;

  const buttons = questionDiv.querySelectorAll('.test-option');
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add('correct');
    else if (i === selected && i !== correct) btn.classList.add('wrong');
  });

  const struct = structures.find(s => s.id === structId);
  if (!struct || !struct.miniTest || !struct.miniTest[qIndex]) return;

  const q = struct.miniTest[qIndex];

  if (selected === correct) {
    feedback.innerHTML = `<span style="color: var(--success);">✅ To'g'ri! ${escapeHtml(q.explanation)}</span>`;
  } else {
    feedback.innerHTML = `<span style="color: var(--danger);">❌ Noto'g'ri. To'g'ri javob: <strong>${escapeHtml(q.options[correct])}</strong><br>${escapeHtml(q.explanation)}</span>`;
  }
}

/* ============================================================
   14. RELATED STRUCTURES
   ============================================================ */
function renderRelatedStructures(s, color) {
  if (!s.relatedStructures || !Array.isArray(s.relatedStructures) || s.relatedStructures.length === 0) return '';
  if (typeof structures === 'undefined' || !Array.isArray(structures)) return '';

  const related = s.relatedStructures
    .map(id => structures.find(st => st.id === id))
    .filter(Boolean);

  if (related.length === 0) return '';

  return `
    <section class="detail-block">
      <h2>🔗 Bog'liq tuzilmalar</h2>
      <p class="detail-desc">Bu tuzilma bilan bog'liq boshqa tuzilmalar:</p>
      <div class="related-words-grid">
        ${related.map(r => {
          const rColor = getLevelColor(r.level);
          return `
            <div class="related-word-card" style="cursor: pointer;" onclick="openStructure('${escapeHtml(r.id)}')">
              <div class="rw-header">
                <span class="rw-word">${escapeHtml(r.id)}: ${escapeHtml(r.name)}</span>
                <span class="badge level-${escapeHtml(r.level)}">${escapeHtml(r.level)}</span>
              </div>
              <div class="rw-uz">${escapeHtml(r.shortName || r.formula || '')}</div>
              <div class="rw-collocation" style="background: var(--info-bg); color: var(--info-text);">IELTS ${escapeHtml(r.ieltsBand)}</div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}