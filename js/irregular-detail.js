/* ============================================================
   IRREGULAR VERB DETAIL — fe'l batafsil sahifasi
   Version: 4.0 "Ultimate Fix" — inline style olib tashlandi
   ============================================================ */

const DEFAULT_TITLE_IRREGULAR = '🎯 IELTS Structure Lab — Warm Academic';

/* ---------- Level rang ---------- */
function getIrregularLevelColor(level) {
  const colors = {
    B1: 'var(--level-b1, #0d9488)',
    B2: 'var(--level-b2, #d97706)',
    C1: 'var(--level-c1, #b91c1c)'
  };
  return colors[level] || 'var(--primary, #d97706)';
}

/* ---------- Freq class — TO'LIQ ---------- */
function getIrregularFreqClass(freq) {
  if (!freq) return 'freq-none';

  const n = String(freq)
    .trim()
    .toLowerCase()
    .replace(/[‘’ʻʼ`´]/g, "'");

  if (n === 'juda yuqori') return 'freq-very-high';
  if (n === 'yuqori') return 'freq-high';
  if (n === "o'rta") return 'freq-medium';
  if (n === 'past') return 'freq-low';
  if (n === 'juda past') return 'freq-very-low';

  return 'freq-none';
}

/* ---------- Sahifani ochish ---------- */
function openIrregular(id) {
  if (typeof irregularVerbs === 'undefined' || !Array.isArray(irregularVerbs)) {
    console.error('irregularVerbs massivi topilmadi');
    return;
  }

  const verb = irregularVerbs.find(v => v.id === id);
  if (!verb) {
    console.error('Fe\'l topilmadi:', id);
    return;
  }

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  const page = document.getElementById('irregularDetailPage');
  if (!page) {
    console.error('irregularDetailPage topilmadi');
    return;
  }

  page.classList.add('active');
  page.setAttribute('data-level', verb.level || 'B1');
  page.style.setProperty('--verb-color', getIrregularLevelColor(verb.level));

  page.innerHTML = renderIrregularDetail(verb);

  document.querySelectorAll('.site-nav .nav-btn').forEach(b => b.classList.remove('active'));

  document.title = `${verb.id} — ${verb.base} | IELTS Structure Lab`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Sahifani yopish ---------- */
function closeIrregular() {
  const page = document.getElementById('irregularDetailPage');
  const section = document.getElementById('irregular');

  if (page) page.classList.remove('active');
  if (section) section.classList.add('active');

  const navBtns = document.querySelectorAll('.site-nav .nav-btn');
  if (navBtns[3]) navBtns[3].classList.add('active');

  document.title = DEFAULT_TITLE_IRREGULAR;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Batafsil render ---------- */
function renderIrregularDetail(v) {
  if (!v) return '<p class="error-message">Fe\'l ma\'lumotlari topilmadi.</p>';

  const freqClass = getIrregularFreqClass(v.freq);
  const ex = v.ex || v.examples || {};
  const exBase = ex.b || ex.base || '';
  const exPast = ex.p || ex.past || '';
  const exPP   = ex.pp || ex.pastParticiple || '';
  const related = Array.isArray(v.related) ? v.related : [];
  const ipa = v.ipa || '';
  const level = v.level || 'B1';

  return `
    <!-- Breadcrumb -->
    <nav class="breadcrumb" aria-label="Navigatsiya">
      <button onclick="closeIrregular()">Noto'g'ri fe'llar</button>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-current">${escapeHtml(v.id)} — ${escapeHtml(v.base)}</span>
    </nav>

    <!-- Header -->
    <div class="structure-detail-header" data-level="${escapeHtml(level)}">
      <button class="back-btn" onclick="closeIrregular()">
        <span>←</span> Orqaga
      </button>

      <div class="structure-header-content">
        <div class="structure-icon-large">📚</div>
        <div class="structure-header-text">
          <div class="structure-badge-row">
            <span class="badge level-${escapeHtml(level)}">${escapeHtml(level)}</span>
            <span class="badge idtag">${escapeHtml(v.id)}</span>
            ${v.freq ? `<span class="badge verb-freq ${freqClass}">${escapeHtml(v.freq)}</span>` : ''}
          </div>
          <h1 class="structure-title">${escapeHtml(v.base)}</h1>
          <p class="structure-subtitle">🇺🇿 ${escapeHtml(v.uz)}</p>
        </div>
      </div>
    </div>

    <div class="structure-detail-body">

      <!-- Asosiy shakllar -->
      <section class="detail-block">
        <h2>📐 Uch shakl</h2>
        <div class="verb-detail-forms" data-level="${escapeHtml(level)}">
          <div class="verb-detail-form">
            <span class="verb-detail-label">V1 (Base)</span>
            <span class="verb-detail-value">${escapeHtml(v.base)}</span>
            <button class="verb-audio-btn" type="button"
              onclick="speakWord('${escapeHtml(v.base)}')"
              title="Eshitish">🔊</button>
          </div>
          <div class="verb-detail-arrow">→</div>
          <div class="verb-detail-form">
            <span class="verb-detail-label">V2 (Past)</span>
            <span class="verb-detail-value">${escapeHtml(v.past)}</span>
            <button class="verb-audio-btn" type="button"
              onclick="speakWord('${escapeHtml(v.past)}')"
              title="Eshitish">🔊</button>
          </div>
          <div class="verb-detail-arrow">→</div>
          <div class="verb-detail-form">
            <span class="verb-detail-label">V3 (Past Participle)</span>
            <span class="verb-detail-value">${escapeHtml(v.pastParticiple)}</span>
            <button class="verb-audio-btn" type="button"
              onclick="speakWord('${escapeHtml(v.pastParticiple)}')"
              title="Eshitish">🔊</button>
          </div>
        </div>
      </section>

      <!-- Talaffuz -->
      ${ipa ? `
        <section class="detail-block">
          <h2>🗣️ Talaffuz (IPA)</h2>
          <div class="verb-detail-ipa" data-level="${escapeHtml(level)}">${escapeHtml(ipa)}</div>
        </section>
      ` : ''}

      <!-- Misollar -->
      ${exBase || exPast || exPP ? `
        <section class="detail-block">
          <h2>📝 Misollar</h2>
          <div class="verb-detail-examples">
            ${exBase ? `
              <div class="verb-detail-example" data-level="${escapeHtml(level)}">
                <span class="verb-detail-example-label">V1</span>
                <p class="verb-detail-example-text">${escapeHtml(exBase)}</p>
                <button class="verb-example-audio" type="button"
                  onclick="speakWord('${escapeHtml(exBase)}')">🔊</button>
              </div>
            ` : ''}
            ${exPast ? `
              <div class="verb-detail-example" data-level="${escapeHtml(level)}">
                <span class="verb-detail-example-label">V2</span>
                <p class="verb-detail-example-text">${escapeHtml(exPast)}</p>
                <button class="verb-example-audio" type="button"
                  onclick="speakWord('${escapeHtml(exPast)}')">🔊</button>
              </div>
            ` : ''}
            ${exPP ? `
              <div class="verb-detail-example" data-level="${escapeHtml(level)}">
                <span class="verb-detail-example-label">V3</span>
                <p class="verb-detail-example-text">${escapeHtml(exPP)}</p>
                <button class="verb-example-audio" type="button"
                  onclick="speakWord('${escapeHtml(exPP)}')">🔊</button>
              </div>
            ` : ''}
          </div>
        </section>
      ` : ''}

      <!-- Eslatma -->
      ${v.note ? `
        <section class="detail-block">
          <h2>💡 Muhim eslatma</h2>
          <div class="verb-detail-note">
            ${escapeHtml(v.note)}
          </div>
        </section>
      ` : ''}

      <!-- Xato -->
      ${v.mistake ? `
        <section class="detail-block">
          <h2>⚠️ Ko'p uchraydigan xato</h2>
          <div class="verb-detail-mistake">
            ${escapeHtml(v.mistake)}
          </div>
        </section>
      ` : ''}

      <!-- Bog'liq so'zlar -->
      ${related.length > 0 ? `
        <section class="detail-block">
          <h2>🔗 Bog'liq so'zlar</h2>
          <div class="verb-detail-related">
            ${related.map(w => `<span class="verb-related-tag">${escapeHtml(w)}</span>`).join('')}
          </div>
        </section>
      ` : ''}

    </div>
  `;
}

/* ---------- Global export ---------- */
window.openIrregular = openIrregular;
window.closeIrregular = closeIrregular;
window.renderIrregularDetail = renderIrregularDetail;
window.getIrregularLevelColor = getIrregularLevelColor;
window.getIrregularFreqClass = getIrregularFreqClass;