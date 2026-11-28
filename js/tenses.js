/* ============================================================
   ALOHIDA SAHIFA — ZAMON BATAFSIL (tense-detail.js)
   Version: 5.0 — To'liq, xavfsiz va testlar bilan mos
   ============================================================ */

const DEFAULT_TITLE_TENSE = '🎯 IELTS Structure Lab — Warm Academic';


/* ============================================================
   1. YORDAMCHI FUNKSIYALAR
   ============================================================ */

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return entities[char];
    });
}

function safeColor(value) {
    const color = String(value ?? '');
    const validColor =
        /^#[0-9a-f]{3,8}$/i.test(color) ||
        /^rgba?\([\d\s.,%]+\)$/i.test(color) ||
        /^hsla?\([\d\s.,%deg]+\)$/i.test(color);

    return validColor ? color : '#64748b';
}

function safeArray(value) {
    return Array.isArray(value) ? value : [];
}

function getArray(value) {
    return Array.isArray(value) ? value : [];
}

function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validateId(value) {
    const id = String(value ?? '').trim();
    return /^[a-zA-Z0-9_-]+$/.test(id) ? id : null;
}

function safeTenseId(value) {
    return validateId(value) || '';
}

function getTenses() {
    return (typeof tenses !== 'undefined' && Array.isArray(tenses)) ? tenses : [];
}

function validateTense(tense) {
    if (!isObject(tense)) {
        return { valid: false, message: 'Zamon obyekt emas.' };
    }
    if (!validateId(tense.id)) {
        return { valid: false, message: 'Zamon ID noto‘g‘ri.' };
    }
    if (typeof tense.name !== 'string' || !tense.name.trim()) {
        return { valid: false, message: 'Zamon nomi mavjud emas.' };
    }
    return { valid: true, message: 'OK' };
}


/* ============================================================
   2. ZAMON SAHIFASINI OCHISH VA YOPISH
   ============================================================ */

function openTense(id) {
    const data = getTenses();
    if (!data.length) {
        console.error('Tenses massivi topilmadi.');
        return;
    }

    const tense = data.find(t => t.id === id);
    if (!tense) {
        console.error('Tense topilmadi:', id);
        return;
    }

    const page = document.getElementById('tenseDetailPage');
    if (!page) {
        console.error('tenseDetailPage elementi topilmadi.');
        return;
    }

    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    page.style.setProperty('--tense-color', safeColor(tense.color));
    page.innerHTML = renderTenseDetail(tense);
    page.classList.add('active');

    document.querySelectorAll('.site-nav .nav-btn').forEach(button => {
        button.classList.remove('active');
    });

    document.title = `${tense.id} — ${tense.name} | IELTS Structure Lab`;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function closeTense() {
    const page = document.getElementById('tenseDetailPage');
    const tensesSection = document.getElementById('tenses');

    if (page) page.classList.remove('active');
    if (tensesSection) tensesSection.classList.add('active');

    const navButtons = document.querySelectorAll('.site-nav .nav-btn');
    if (navButtons[2]) {
        navButtons[2].classList.add('active');
    }

    document.title = DEFAULT_TITLE_TENSE;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


/* ============================================================
   3. BO'LIMLARNI RENDER QILISH
   ============================================================ */

function renderFormula(formula) {
    const f = isObject(formula) ? formula : {};
    return `
        <div class="formula-grid">
            <div class="formula-item positive">
                <span class="formula-label">✅ Bo'lishli</span>
                <code>${escapeHTML(f.positive)}</code>
            </div>
            <div class="formula-item negative">
                <span class="formula-label">❌ Bo'lishsiz</span>
                <code>${escapeHTML(f.negative)}</code>
            </div>
            <div class="formula-item question">
                <span class="formula-label">❓ Savol</span>
                <code>${escapeHTML(f.question)}</code>
            </div>
        </div>
    `;
}

function renderUseCases(useCases) {
    const cases = safeArray(useCases);
    return `
        <div class="use-cases-grid">
            ${cases.map(uc => {
                const useColor = safeColor(uc.color);
                const keywords = safeArray(uc.keyWords);
                const examples = safeArray(uc.examples);

                return `
                <div class="use-case-card" style="border-left-color:${useColor};">
                    <div class="use-case-header">
                        <span class="use-case-number" style="background:${useColor};">
                            ${escapeHTML(uc.number)}
                        </span>
                        <span class="use-case-icon">${escapeHTML(uc.icon)}</span>
                        <h3>${escapeHTML(uc.title)}</h3>
                    </div>

                    <p class="use-case-subtitle">${escapeHTML(uc.subtitle)}</p>
                    <p class="use-case-description">${escapeHTML(uc.description)}</p>

                    <div class="use-case-keywords">
                        <strong>🔑 Kalit so'zlar:</strong>
                        ${keywords.map(keyword => `
                            <span class="keyword-tag" style="background:${useColor}15; color:${useColor};">
                                ${escapeHTML(keyword)}
                            </span>
                        `).join('')}
                    </div>

                    <div class="use-case-examples">
                        <h4>📝 Misollar:</h4>
                        ${examples.map(ex => `
                            <div class="example-detailed" style="border-left-color:${useColor};">
                                <div class="example-header">
                                    <span class="badge level-${escapeHTML(ex.level)}">
                                        ${escapeHTML(ex.level)}
                                    </span>
                                    <span class="example-note">💡 ${escapeHTML(ex.note)}</span>
                                </div>
                                <p class="example-sentence">
                                    ${highlightWord(ex.sentence, ex.highlight, useColor)}
                                </p>
                                <p class="example-translation">${escapeHTML(ex.translation)}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                `;
            }).join('')}
        </div>
    `;
}

function renderMiniTest(miniTest, tenseId) {
    const questions = safeArray(miniTest);
    const safeId = safeTenseId(tenseId);

    return `
        <div class="mini-test" id="miniTest-${safeId}">
            ${questions.map((q, qi) => {
                const options = safeArray(q.options);
                return `
                <div class="test-question" data-q="${qi}">
                    <p class="test-q-text">${qi + 1}. ${escapeHTML(q.question)}</p>
                    <div class="test-options">
                        ${options.map((opt, oi) => `
                            <button
                                class="test-option"
                                type="button"
                                onclick="checkTestAnswer('${safeId}', ${qi}, ${oi})">
                                ${escapeHTML(opt)}
                            </button>
                        `).join('')}
                    </div>
                    <div class="test-feedback" id="feedback-${safeId}-${qi}" aria-live="polite"></div>
                </div>
                `;
            }).join('')}

            ${questions.length > 0 ? `
                <div style="margin-top: 1rem;">
                    <button type="button" class="back-btn" onclick="resetTenseTest('${safeId}')">
                        🔄 Testni qayta boshlash
                    </button>
                </div>
            ` : ''}
        </div>
    `;
}


/* ============================================================
   4. ZAMON BATAFSIL SAHIFASI (ASOSIY RENDER)
   ============================================================ */

function renderTenseDetail(t) {
    if (!isObject(t)) {
        return '<p class="error-message">Zamon ma’lumotlari topilmadi.</p>';
    }

    const useCases = safeArray(t.useCases);
    const mistakes = safeArray(t.commonMistakes);
    const miniTest = safeArray(t.miniTest);

    const color = safeColor(t.color);
    const tenseId = safeTenseId(t.id);

    if (!tenseId) {
        return '<p class="error-message">Zamon ID qiymati noto‘g‘ri.</p>';
    }

    return `
    <!-- BREADCRUMB -->
    <nav class="breadcrumb" aria-label="Navigatsiya">
        <button onclick="closeTense()">Zamonlar</button>
        <span class="breadcrumb-sep">›</span>
        <span class="breadcrumb-current">
            ${escapeHTML(t.id)} — ${escapeHTML(t.name)}
        </span>
    </nav>

    <!-- HEADER -->
    <div class="tense-detail-header" style="border-top-color:${color};">
        <button class="back-btn" onclick="closeTense()">← Orqaga</button>

        <div class="header-content">
            <div class="tense-icon-large">${escapeHTML(t.icon)}</div>
            <div>
                <h1>${escapeHTML(t.name)}</h1>
                <p class="uz-name">${escapeHTML(t.uzName)}</p>
                <div class="badge-row" style="margin-top:.5rem;">
                    <span class="badge level-${escapeHTML(t.level)}">${escapeHTML(t.level)}</span>
                    <span class="badge idtag">${escapeHTML(t.id)}</span>
                </div>
            </div>
        </div>

        <p class="short-desc">${escapeHTML(t.shortDesc)}</p>
    </div>

    <div class="tense-detail-body">

        <!-- FORMULA -->
        <section class="detail-block">
            <h2>📐 Formula</h2>
            ${renderFormula(t.formula)}
        </section>

        <!-- USE CASES -->
        <section class="detail-block">
            <h2>🎯 Qachon ishlatiladi? (${useCases.length} ta asosiy holat)</h2>
            ${renderUseCases(useCases)}
        </section>

        <!-- EXPLANATION -->
        <section class="detail-block">
            <h2>💡 Umumiy tushuntirish</h2>
            <p class="explanation-text">${escapeHTML(t.explanation)}</p>
        </section>

        <!-- COMMON MISTAKES -->
        <section class="detail-block">
            <h2>⚠️ Ko'p uchraydigan xatolar</h2>
            <div class="mistakes-detailed">
                ${mistakes.map(m => `
                    <div class="mistake-card">
                        <div class="mistake-wrong">❌ ${escapeHTML(m.wrong)}</div>
                        <div class="mistake-correct">✅ ${escapeHTML(m.correct)}</div>
                        <div class="mistake-reason">📌 ${escapeHTML(m.reason)}</div>
                    </div>
                `).join('')}
            </div>
        </section>

        <!-- COMPARISON -->
        ${t.compareWith ? `
            <section class="detail-block">
                <h2>🔄 Boshqa zamon bilan taqqoslash</h2>
                <div class="compare-box">
                    <div class="compare-header">
                        <strong>${escapeHTML(t.name)}</strong> vs <strong>${escapeHTML(t.compareWith.tense)}</strong>
                    </div>
                    <p class="compare-difference">${escapeHTML(t.compareWith.difference)}</p>
                    <p class="compare-example">📌 ${escapeHTML(t.compareWith.example)}</p>
                </div>
            </section>
        ` : ''}

        <!-- MINI TEST -->
        <section class="detail-block">
            <h2>🧪 Mini-test (o'zingizni sinang)</h2>
            ${renderMiniTest(miniTest, tenseId)}
        </section>

    </div>
    `;
}


/* ============================================================
   5. HIGHLIGHT WORD
   ============================================================ */

function highlightWord(sentence, word, color) {
    if (!sentence) return '';
    if (!word) return escapeHTML(sentence);

    const safeSentence = String(sentence);
    const safeHighlightColor = safeColor(color);

    const words = String(word)
        .split(' / ')
        .map(w => w.trim())
        .filter(Boolean);

    if (words.length === 0) {
        return escapeHTML(safeSentence);
    }

    words.sort((a, b) => b.length - a.length);

    const escapedWords = words.map(w =>
        w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );

    const regex = new RegExp(`(${escapedWords.join('|')})`, 'gi');
    const safeText = escapeHTML(safeSentence);

    return safeText.replace(regex, match => `
        <mark style="background:${safeHighlightColor}20; color:${safeHighlightColor}; padding:2px 4px; border-radius:3px; font-weight:700;">${match}</mark>
    `);
}


/* ============================================================
   6. MINI-TEST — JAVOBNI TEKSHIRISH VA QAYTA BOSHLASH
   ============================================================ */

function checkTestAnswer(tenseId, qIndex, selected) {
    const data = getTenses();
    if (!data.length) {
        console.error('Tenses massivi topilmadi.');
        return;
    }

    const tense = data.find(t => t.id === tenseId);
    if (!tense) {
        console.error('Tense topilmadi:', tenseId);
        return;
    }

    const questions = safeArray(tense.miniTest);
    const question = questions[qIndex];
    if (!question) {
        console.error('Test savoli topilmadi:', qIndex);
        return;
    }

    const options = safeArray(question.options);
    const correct = Number(question.correct);

    if (
        !Number.isInteger(selected) ||
        selected < 0 ||
        selected >= options.length ||
        !Number.isInteger(correct) ||
        correct < 0 ||
        correct >= options.length
    ) {
        console.error('Test javoblari noto‘g‘ri sozlangan.');
        return;
    }

    const feedback = document.getElementById(`feedback-${tenseId}-${qIndex}`);
    if (!feedback) return;

    const questionDiv = feedback.closest('.test-question');
    if (!questionDiv) return;

    if (questionDiv.dataset.answered === 'true') return;
    questionDiv.dataset.answered = 'true';

    const buttons = questionDiv.querySelectorAll('.test-option');
    buttons.forEach((button, index) => {
        button.disabled = true;
        if (index === correct) {
            button.classList.add('correct');
        }
        if (index === selected && selected !== correct) {
            button.classList.add('wrong');
        }
    });

    const explanation = escapeHTML(question.explanation);
    const correctAnswer = escapeHTML(options[correct]);

    if (selected === correct) {
        feedback.innerHTML = `<span style="color:var(--success);">✅ To'g'ri! ${explanation}</span>`;
    } else {
        feedback.innerHTML = `<span style="color:var(--danger);">❌ Noto'g'ri. To'g'ri javob: <strong>${correctAnswer}</strong><br>${explanation}</span>`;
    }
}

function resetTenseTest(tenseId) {
    const safeId = safeTenseId(tenseId);
    const container = document.getElementById(`miniTest-${safeId}`);
    if (!container) return;

    container.querySelectorAll('.test-question').forEach(qDiv => {
        delete qDiv.dataset.answered;
        qDiv.querySelectorAll('.test-option').forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'wrong');
        });
        const feedback = qDiv.querySelector('.test-feedback');
        if (feedback) feedback.innerHTML = '';
    });
}