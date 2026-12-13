/* =========================================================
   IELTS Structure Lab — Image Description Detail View (Compact)
   ========================================================= */

let activeImageObj = null;
let activeBandIdx = 0;

function openImageDetail(imageId) {
  const item = IMAGE_DESCRIPTIONS.find(img => img.id === imageId);
  if (!item) return;

  activeImageObj = item;
  activeBandIdx = 0;

  document.querySelectorAll('.main-content > .section').forEach(sec => {
    sec.classList.remove('active');
  });

  const detailPage = document.getElementById('imageDetailPage');
  if (!detailPage) return;

  detailPage.classList.add('active');
  renderImageDetailShell();
  selectImageBand(0);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeImageDetail() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  document.querySelectorAll('.main-content > .section').forEach(sec => {
    sec.classList.remove('active');
  });
  const listSection = document.getElementById('imageDesc');
  if (listSection) listSection.classList.add('active');
}

function openImageLightbox(src, alt) {
  let modal = document.getElementById('imgLightboxModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'imgLightboxModal';
    modal.className = 'img-lightbox-overlay';
    modal.onclick = () => modal.classList.remove('open');
    document.body.appendChild(modal);
  }
  modal.innerHTML = `<img src="${src}" alt="${alt}">`;
  modal.classList.add('open');
}

function renderImageDetailShell() {
  const detailPage = document.getElementById('imageDetailPage');
  const item = activeImageObj;

  const bandButtonsHTML = item.levels.map((lvl, idx) => `
    <button class="band-pill-btn ${idx === 0 ? 'active' : ''}" onclick="selectImageBand(${idx})" id="imgBandBtn-${idx}">
      <span class="band-num">${lvl.band}</span>
      <span class="band-cefr">${lvl.cefr}</span>
    </button>
  `).join('');

  detailPage.innerHTML = `
    <div class="img-detail-container">
      <div class="img-detail-topbar">
        <button class="btn-back-warm" onclick="closeImageDetail()">
          <span>←</span>
          <span>Barcha rasmlarga qaytish</span>
        </button>
        <span class="badge band">${item.categoryLabel}</span>
      </div>

      <div class="img-detail-layout">
        <!-- Chap ustun: Aniq o'lchamdagi ixcham rasm -->
        <aside class="img-detail-aside">
          <div class="img-detail-frame" onclick="openImageLightbox('${item.image}', '${item.title}')" title="To'liq hajmda ko'rish">
            <img src="${item.image}" alt="${item.title}" onerror="this.src='${item.fallback}'">
            <span class="img-zoom-hint">🔍 Kattalashtirish</span>
          </div>
          <h2 class="img-detail-title">${item.title}</h2>
          <p class="img-detail-subtitle">${item.uzTitle}</p>

          <div class="img-key-elements">
            <h4>Asosiy elementlar</h4>
            <ul>
              ${item.keyElements.map(el => `<li>• ${el}</li>`).join('')}
            </ul>
          </div>
        </aside>

        <!-- O'ng ustun: Darajalar va Matn -->
        <div class="img-detail-main">
          <div class="band-selector-card">
            <span class="band-selector-label">IELTS Band darajasini tanlang (5.5 — 9.0):</span>
            <div class="band-grid-8">
              ${bandButtonsHTML}
            </div>
          </div>

          <div class="band-content-card" id="imgBandContentCard"></div>
        </div>
      </div>
    </div>
  `;
}

function selectImageBand(idx) {
  if (!activeImageObj) return;
  activeBandIdx = idx;

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  activeImageObj.levels.forEach((_, i) => {
    const btn = document.getElementById(`imgBandBtn-${i}`);
    if (btn) btn.classList.toggle('active', i === idx);
  });

  const data = activeImageObj.levels[idx];
  const wordCount = data.en.join(' ').trim().split(/\s+/).length;
  const card = document.getElementById('imgBandContentCard');

  card.innerHTML = `
    <div class="band-content-top">
      <div class="band-badges-group">
        <span class="pill-band-active">IELTS Band ${data.band}</span>
        <span class="pill-cefr-active">CEFR: ${data.cefr}</span>
        <span class="pill-word-count">${wordCount} so'z</span>
      </div>
      <div class="band-tools">
        <button class="tool-action-btn" onclick="speakImageDescription()" id="imgSpeakBtn">
          <span>🔊</span> <span>Tinglash</span>
        </button>
        <button class="tool-action-btn" onclick="copyImageDescription()" id="imgCopyBtn">
          <span>📋</span> <span>Nusxalash</span>
        </button>
      </div>
    </div>

    <div class="en-essay-block">
      ${data.en.map(p => `<p>${p}</p>`).join('')}
    </div>

    <div class="uz-translation-box">
      <div class="uz-translation-label">🇺🇿 O'zbekcha tarjimasi</div>
      <p>${data.uz}</p>
    </div>

    <div class="analysis-split">
      <div class="analysis-mini-card">
        <h5>💡 Grammatika va Uslub tahlili</h5>
        <p style="font-size: 13px; line-height: 1.55; color: var(--warm-text-secondary);">${data.grammar}</p>
      </div>
      <div class="analysis-mini-card">
        <h5>📚 Asosiy lug'at (Vocabulary)</h5>
        <div class="vocab-pair-list">
          ${data.vocab.map(v => `
            <div class="vocab-pair-row">
              <strong>${v.word}</strong>
              <span>${v.meaning}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function copyImageDescription() {
  if (!activeImageObj) return;
  const text = activeImageObj.levels[activeBandIdx].en.join('\n\n');
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('imgCopyBtn');
    if (btn) {
      btn.innerHTML = '<span>✅</span> <span>Nusxalandi</span>';
      setTimeout(() => {
        btn.innerHTML = '<span>📋</span> <span>Nusxalash</span>';
      }, 2000);
    }
  });
}

function speakImageDescription() {
  if (!activeImageObj || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const text = activeImageObj.levels[activeBandIdx].en.join(' ');
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}