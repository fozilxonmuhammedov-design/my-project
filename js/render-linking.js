/* ============================================================
   RENDER — LINKING WORDS v5.0
   3 qatlam: Kategoriya → So'zlar → Detail
   ============================================================ */

/* ---------- Yordamchi ---------- */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLevelClass(level) {
  const l = (level || '').toUpperCase();
  if (l.startsWith('C')) return 'level-C1';
  if (l.startsWith('B2')) return 'level-B2';
  if (l.startsWith('B1')) return 'level-B1';
  if (l.startsWith('A'))  return 'level-B1';
  return 'level-B1';
}

/* ---------- 1. KATEGORIYALAR RENDER ---------- */
function renderLinkingCategories() {
  const grid = document.getElementById('linkingGrid');
  const counter = document.getElementById('linkingCounter');

  if (!grid) { console.error('renderLinkingCategories: #linkingGrid topilmadi'); return; }
  if (typeof linkingData === 'undefined' || !linkingData.categories) {
    grid.innerHTML = '<p class="empty-state">Ma\'lumot topilmadi.</p>';
    return;
  }

  const totalWords = linkingData.categories.reduce((sum, cat) => sum + cat.words.length, 0);

  if (counter) {
    counter.textContent = `${linkingData.categories.length} ta kategoriya · ${totalWords} ta bog'lovchi`;
  }

  grid.innerHTML = linkingData.categories.map(cat => `
    <div class="linking-category-card" onclick="openLinkingCategory('${escapeHtml(cat.id)}')" role="button" tabindex="0" onkeypress="if(event.key==='Enter')openLinkingCategory('${escapeHtml(cat.id)}')">
      <div class="category-icon-wrap">
        <span class="category-icon">${cat.icon || '📚'}</span>
      </div>
      <div class="category-badge-row">
        <span class="badge band">${cat.words.length} ta so'z</span>
        <span class="badge idtag">${escapeHtml(cat.id)}</span>
      </div>
      <h3 class="category-title">${escapeHtml(cat.title)}</h3>
      <p class="category-title-uz">${escapeHtml(cat.titleUz)}</p>
      <p class="category-description">${escapeHtml(cat.description)}</p>
      <div class="category-preview">
        ${cat.words.slice(0, 4).map(w => `<span class="category-preview-tag">${escapeHtml(w.word)}</span>`).join('')}
        ${cat.words.length > 4 ? `<span class="category-preview-more">+${cat.words.length - 4}</span>` : ''}
      </div>
      <button class="btn-detail category-btn" onclick="event.stopPropagation(); openLinkingCategory('${escapeHtml(cat.id)}')">
        <span>Kategoriyani ochish</span>
        <span class="arrow">→</span>
      </button>
    </div>
  `).join('');
}

/* ---------- 2. KATEGORIYA ICHIDAGI SO'ZLAR ---------- */
function openLinkingCategory(catId) {
  let category = null;
  if (typeof linkingData !== 'undefined') {
    category = linkingData.categories.find(c => c.id === catId);
  }
  if (!category) { console.error('Kategoriya topilmadi:', catId); return; }

  const container = document.getElementById('linkingDetailPage');
  if (!container) return;

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  container.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  container.innerHTML = `
    <div class="linking-detail-wrapper">

      <button class="back-btn" onclick="showSection('linking', null)">Orqaga</button>

      <!-- Kategoriya hero -->
      <div class="linking-category-hero">
        <div class="category-hero-icon">${category.icon || '📚'}</div>
        <div class="category-hero-content">
          <h1>${escapeHtml(category.title)}</h1>
          <p class="category-hero-uz">${escapeHtml(category.titleUz)}</p>
          <p class="category-hero-desc">${escapeHtml(category.description)}</p>
          <div class="category-hero-stats">
            <span class="badge band">${category.words.length} ta so'z</span>
            <span class="badge idtag">${escapeHtml(category.id)}</span>
          </div>
        </div>
      </div>

      <!-- So'zlar grid -->
      <div class="grid" id="linkingWordsGrid">
        ${category.words.map(w => `
          <div class="linking-card" onclick="openLinkingDetail('${escapeHtml(w.id)}')" role="button" tabindex="0" onkeypress="if(event.key==='Enter')openLinkingDetail('${escapeHtml(w.id)}')">
            <div class="badge-row">
              <span class="badge ${getLevelClass(w.level)}">${escapeHtml(w.level)} · ${escapeHtml(w.levelLabel)}</span>
              <span class="badge idtag">${escapeHtml(w.id)}</span>
              <span class="badge band">${escapeHtml(w.pos)}</span>
            </div>
            <div class="linking-word">${escapeHtml(w.word)}</div>
            <div class="linking-ipa">${escapeHtml(w.ipa)}</div>
            <div class="linking-uz">${escapeHtml(w.uz)}</div>
            <div class="linking-example">"${escapeHtml(w.examples[0].sentence)}"</div>
            <button class="btn-detail" onclick="event.stopPropagation(); openLinkingDetail('${escapeHtml(w.id)}')">
              <span>Batafsil o'rganish</span>
              <span class="arrow">→</span>
            </button>
          </div>
        `).join('')}
      </div>

    </div>
  `;
}

/* ---------- 3. SO'Z DETAIL ---------- */
function openLinkingDetail(id) {
  let word = null;
  if (typeof linkingData !== 'undefined') {
    for (const cat of linkingData.categories) {
      const found = cat.words.find(w => w.id === id);
      if (found) { word = found; break; }
    }
  }
  if (!word) { console.error('So\'z topilmadi:', id); return; }

  const container = document.getElementById('linkingDetailPage');
  if (!container) return;

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  container.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  container.innerHTML = `
    <div class="linking-detail-wrapper">

      <button class="back-btn" onclick="openLinkingCategory('addition')">Orqaga</button>

      <!-- ===== HERO ===== -->
      <div class="linking-detail-header">
        <div class="linking-header-content">
          <div class="linking-badge-row">
            <span class="badge">${escapeHtml(word.level)} · ${escapeHtml(word.levelLabel)}</span>
            <span class="badge">${escapeHtml(word.id)}</span>
            <span class="badge">${escapeHtml(word.pos)}</span>
            <span class="badge">${escapeHtml(word.frequency)}</span>
          </div>
          <h1>${escapeHtml(word.word)}</h1>
          <div class="linking-ipa-large">${escapeHtml(word.ipa)}</div>
          <div class="linking-uz-large">${escapeHtml(word.uz)}</div>
        </div>
        <div class="linking-header-stats">
          <div class="header-stat">
            <span class="header-stat-value">${word.examples.length}</span>
            <span class="header-stat-label">Misollar</span>
          </div>
          <div class="header-stat-divider"></div>
          <div class="header-stat">
            <span class="header-stat-value">${(word.synonyms || []).length}</span>
            <span class="header-stat-label">Sinonimlar</span>
          </div>
          <div class="header-stat-divider"></div>
          <div class="header-stat">
            <span class="header-stat-value">${(word.whereUsed || []).length}</span>
            <span class="header-stat-label">Qo'llanish</span>
          </div>
        </div>
      </div>

      <!-- ===== QUICK NAV ===== -->
      <div class="linking-quick-nav">
        <a href="#detail-where" class="quick-nav-item" onclick="scrollToBlock('detail-where', event)">
          <span class="quick-nav-icon">📍</span>
          <span class="quick-nav-text">Qayerda</span>
        </a>
        <a href="#detail-explanation" class="quick-nav-item" onclick="scrollToBlock('detail-explanation', event)">
          <span class="quick-nav-icon">💡</span>
          <span class="quick-nav-text">Tushuntirish</span>
        </a>
        <a href="#detail-examples" class="quick-nav-item" onclick="scrollToBlock('detail-examples', event)">
          <span class="quick-nav-icon">📝</span>
          <span class="quick-nav-text">Misollar</span>
        </a>
        <a href="#detail-synonyms" class="quick-nav-item" onclick="scrollToBlock('detail-synonyms', event)">
          <span class="quick-nav-icon">🔄</span>
          <span class="quick-nav-text">Sinonimlar</span>
        </a>
        <a href="#detail-grammar" class="quick-nav-item" onclick="scrollToBlock('detail-grammar', event)">
          <span class="quick-nav-icon">📐</span>
          <span class="quick-nav-text">Grammatika</span>
        </a>
        <a href="#detail-mistakes" class="quick-nav-item" onclick="scrollToBlock('detail-mistakes', event)">
          <span class="quick-nav-icon">⚠️</span>
          <span class="quick-nav-text">Xatolar</span>
        </a>
        <a href="#detail-ielts" class="quick-nav-item" onclick="scrollToBlock('detail-ielts', event)">
          <span class="quick-nav-icon">🎯</span>
          <span class="quick-nav-text">IELTS</span>
        </a>
      </div>

      <!-- ===== BODY ===== -->
      <div class="linking-detail-body">

        <div class="detail-block" id="detail-where">
          <div class="detail-block-header">
            <div class="detail-block-icon">📍</div>
            <div>
              <h2>Qayerda ishlatiladi?</h2>
              <p class="detail-block-subtitle">Bu bog'lovchi qaysi kontekstlarda qo'llaniladi</p>
            </div>
          </div>
          <div class="linking-where-list">
            ${(word.whereUsed || []).map(item => `
              <div class="where-item">
                <span class="where-item-icon">✓</span>
                <span>${escapeHtml(item)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="detail-block" id="detail-explanation">
          <div class="detail-block-header">
            <div class="detail-block-icon">💡</div>
            <div>
              <h2>Batafsil tushuntirish</h2>
              <p class="detail-block-subtitle">Bu so'zning ma'nosi va ishlatilish qoidasi</p>
            </div>
          </div>
          <div class="explanation-card">
            <p>${escapeHtml(word.explanation)}</p>
          </div>
        </div>

        <div class="detail-block" id="detail-examples">
          <div class="detail-block-header">
            <div class="detail-block-icon">📝</div>
            <div>
              <h2>Misollar</h2>
              <p class="detail-block-subtitle">${word.examples.length} ta misol — tarjima bilan</p>
            </div>
          </div>
          <div class="examples-list">
            ${word.examples.map((ex, i) => `
              <div class="linking-example-card">
                <div class="example-card-number">${i + 1}</div>
                <div class="example-card-content">
                  <p class="linking-example-sentence">${escapeHtml(ex.sentence)}</p>
                  <p class="linking-example-translation">${escapeHtml(ex.translation)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="detail-block" id="detail-synonyms">
          <div class="detail-block-header">
            <div class="detail-block-icon">🔄</div>
            <div>
              <h2>Sinonimlari</h2>
              <p class="detail-block-subtitle">O'xshash ma'noli bog'lovchilar</p>
            </div>
          </div>
          <div class="linking-synonyms">
            ${(word.synonyms || []).map(s => `
              <span class="synonym-tag">
                <span class="synonym-icon">↔</span>
                ${escapeHtml(s)}
              </span>
            `).join('')}
          </div>
        </div>

        <div class="detail-block" id="detail-grammar">
          <div class="detail-block-header">
            <div class="detail-block-icon">📐</div>
            <div>
              <h2>Grammatika qoidasi</h2>
              <p class="detail-block-subtitle">Qanday qilib to'g'ri ishlatish kerak</p>
            </div>
          </div>
          <div class="grammar-card">
            <div class="grammar-card-icon">📖</div>
            <p>${escapeHtml(word.grammar)}</p>
          </div>
        </div>

        <div class="detail-block" id="detail-mistakes">
          <div class="detail-block-header">
            <div class="detail-block-icon">⚠️</div>
            <div>
              <h2>Keng tarqalgan xatolar</h2>
              <p class="detail-block-subtitle">Bu xatolardan saqlaning</p>
            </div>
          </div>
          <div class="linking-mistakes-list">
            ${(word.commonMistakes || []).map(m => {
              const isWrong = m.startsWith('❌');
              const isCorrect = m.startsWith('✅');
              const cls = isWrong ? 'mistake-wrong' : (isCorrect ? 'mistake-correct' : '');
              const icon = isWrong ? '✗' : (isCorrect ? '✓' : '•');
              const text = m.replace(/^[❌✅]\s*/, '');
              return `
                <div class="mistake-item ${cls}">
                  <span class="mistake-item-icon">${icon}</span>
                  <span class="mistake-item-text">${escapeHtml(text)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="detail-block ielts-tip-block" id="detail-ielts">
          <div class="detail-block-header">
            <div class="detail-block-icon">🎯</div>
            <div>
              <h2>IELTS uchun maslahat</h2>
              <p class="detail-block-subtitle">Bu so'z bilan qanday qilib yuqori ball olish mumkin</p>
            </div>
          </div>
          <div class="ielts-tip-card">
            <div class="ielts-tip-icon">🏆</div>
            <p>${escapeHtml(word.ieltsTip)}</p>
          </div>
        </div>

        <div class="detail-block" id="detail-tags">
          <div class="detail-block-header">
            <div class="detail-block-icon">🏷️</div>
            <div>
              <h2>Teglar</h2>
              <p class="detail-block-subtitle">Bu so'zning kategoriyalari</p>
            </div>
          </div>
          <div class="linking-tags">
            ${(word.tags || []).map(t => `
              <span class="tag-item">#${escapeHtml(t)}</span>
            `).join('')}
          </div>
        </div>

      </div>
    </div>
  `;
}

/* ---------- Scroll ---------- */
function scrollToBlock(id, event) {
  if (event) event.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }
}

/* ---------- Global ---------- */
window.renderLinking = renderLinkingCategories;
window.renderLinkingCategories = renderLinkingCategories;
window.openLinkingCategory = openLinkingCategory;
window.openLinkingDetail = openLinkingDetail;
window.scrollToBlock = scrollToBlock;