/* ============================================================
   TENSE DETAIL — TEST SUITE
   Version: 1.1 — To'liq tuzatilgan
   ============================================================ */

const TENSE_TEST_CONFIG = {
    expectedTenseCount: 12,
    requiredFunctions: [
        'openTense',
        'closeTense',
        'renderTenseDetail',
        'renderFormula',
        'renderUseCases',
        'renderMiniTest',
        'checkTestAnswer',
        'resetTenseTest',
        'highlightWord',
        'escapeHTML',
        'validateTense'
    ],
    requiredFormulaFields: ['positive', 'negative', 'question']
};

const TenseTestReport = {
    results: [],
    passed: 0,
    failed: 0,
    warnings: 0,
    startTime: null,
    endTime: null,

    start() {
        this.results = [];
        this.passed = 0;
        this.failed = 0;
        this.warnings = 0;
        this.startTime = performance.now();
        console.clear();
        console.log('%c IELTS STRUCTURE LAB — TESTING STARTED ', 'background:#6366f1;color:white;padding:8px;font-weight:bold;');
    },

    add(name, status, message = '') {
        this.results.push({ test: name, status, message });
        if (status === 'PASS') this.passed++;
        if (status === 'FAIL') this.failed++;
        if (status === 'WARN') this.warnings++;

        const styles = {
            PASS: 'color:#16a34a;font-weight:bold;',
            FAIL: 'color:#dc2626;font-weight:bold;',
            WARN: 'color:#d97706;font-weight:bold;'
        };
        console.log(`%c[${status}] ${name}`, styles[status] || '', message);
    },

    finish() {
        this.endTime = performance.now();
        const duration = (this.endTime - this.startTime).toFixed(2);
        const total = this.passed + this.failed + this.warnings;
        const score = total ? Math.round((this.passed / total) * 100) : 0;

        console.log('\n');
        console.table(this.results);
        console.log('%c TEST SUMMARY ', 'background:#0f172a;color:white;padding:8px;font-weight:bold;');
        console.log('Passed:', this.passed);
        console.log('Failed:', this.failed);
        console.log('Warnings:', this.warnings);
        console.log('Duration:', `${duration} ms`);
        console.log('Test score:', `${score}%`);

        if (this.failed === 0) {
            console.log('%c ALL CRITICAL TESTS PASSED ', 'background:#16a34a;color:white;padding:8px;font-weight:bold;');
        } else {
            console.log('%c SOME TESTS FAILED ', 'background:#dc2626;color:white;padding:8px;font-weight:bold;');
        }

        return { passed: this.passed, failed: this.failed, warnings: this.warnings, score, duration: Number(duration), results: [...this.results] };
    }
};

function testAssert(condition, message) {
    if (!condition) throw new Error(message);
}

function runTest(name, callback) {
    try {
        const result = callback();
        if (result === false) throw new Error('Test natijasi false qaytardi.');
        TenseTestReport.add(name, 'PASS', 'Test muvaffaqiyatli.');
    } catch (error) {
        TenseTestReport.add(name, 'FAIL', error.message);
    }
}

function runWarning(name, callback) {
    try {
        const result = callback();
        if (result === false) throw new Error('Tekshiruv shartiga javob bermadi.');
        TenseTestReport.add(name, 'PASS', 'Tekshiruv muvaffaqiyatli.');
    } catch (error) {
        TenseTestReport.add(name, 'WARN', error.message);
    }
}

/* ---------- TESTLAR ---------- */

function testTenseDataAvailability() {
    const data = getTenses();
    testAssert(Array.isArray(data), 'Tenses massiv emas.');
    testAssert(data.length > 0, 'Tenses massivi bo‘sh.');
    return true;
}

function testTenseCount() {
    const data = getTenses();
    testAssert(data.length > 0, 'Zamonlar topilmadi.');
    if (data.length !== TENSE_TEST_CONFIG.expectedTenseCount) {
        throw new Error(`Kutilgan: ${TENSE_TEST_CONFIG.expectedTenseCount}, topilgan: ${data.length}`);
    }
    return true;
}

function testUniqueTenseIds() {
    const data = getTenses();
    const ids = data.map(t => String(t.id));
    const uniqueIds = new Set(ids);
    testAssert(ids.every(id => validateId(id)), 'Noto‘g‘ri formatdagi ID mavjud.');
    testAssert(uniqueIds.size === ids.length, 'Takrorlangan tense ID mavjud.');
    return true;
}

function testTenseValidation() {
    const data = getTenses();
    data.forEach((tense, index) => {
        const result = validateTense(tense);
        testAssert(result.valid, `${index + 1}-zamon noto‘g‘ri: ${result.message}`);
    });
    return true;
}

function testTenseFormulas() {
    const data = getTenses();
    data.forEach(tense => {
        const formula = tense.formula;
        testAssert(isObject(formula), `${tense.name}: formula obyekt emas.`);
        TENSE_TEST_CONFIG.requiredFormulaFields.forEach(field => {
            testAssert(
                typeof formula[field] === 'string' && formula[field].trim().length > 0,
                `${tense.name}: ${field} formulasi mavjud emas.`
            );
        });
    });
    return true;
}

function testUseCases() {
    const data = getTenses();
    data.forEach(tense => {
        const cases = tense.useCases;
        testAssert(Array.isArray(cases), `${tense.name}: useCases massiv emas.`);
        cases.forEach((useCase, index) => {
            testAssert(isObject(useCase), `${tense.name}: ${index + 1}-holat obyekt emas.`);
            testAssert(
                typeof useCase.title === 'string' && useCase.title.trim().length > 0,
                `${tense.name}: ${index + 1}-holat nomi yo‘q.`
            );
        });
    });
    return true;
}

function testTenseExamples() {
    const data = getTenses();
    data.forEach(tense => {
        getArray(tense.useCases).forEach((useCase, index) => {
            const examples = useCase.examples;
            testAssert(Array.isArray(examples), `${tense.name}: ${index + 1}-holat examples massiv emas.`);
            examples.forEach((example, exampleIndex) => {
                testAssert(isObject(example), `${tense.name}: ${exampleIndex + 1}-misol obyekt emas.`);
                testAssert(
                    typeof example.sentence === 'string' && example.sentence.trim().length > 0,
                    `${tense.name}: misol gap mavjud emas.`
                );
                testAssert(
                    typeof example.translation === 'string' && example.translation.trim().length > 0,
                    `${tense.name}: misol tarjimasi mavjud emas.`
                );
            });
        });
    });
    return true;
}

function testMiniTestData() {
    const data = getTenses();
    data.forEach(tense => {
        const questions = tense.miniTest;
        testAssert(Array.isArray(questions), `${tense.name}: miniTest massiv emas.`);
        questions.forEach((question, index) => {
            testAssert(isObject(question), `${tense.name}: ${index + 1}-savol obyekt emas.`);
            testAssert(
                typeof question.question === 'string' && question.question.trim().length > 0,
                `${tense.name}: savol matni mavjud emas.`
            );
            testAssert(
                Array.isArray(question.options) && question.options.length >= 2,
                `${tense.name}: javob variantlari yetarli emas.`
            );
            testAssert(
                Number.isInteger(question.correct) &&
                question.correct >= 0 &&
                question.correct < question.options.length,
                `${tense.name}: to‘g‘ri javob indeksi noto‘g‘ri.`
            );
            testAssert(
                typeof question.explanation === 'string' && question.explanation.trim().length > 0,
                `${tense.name}: javob izohi mavjud emas.`
            );
        });
    });
    return true;
}

function testRequiredFunctions() {
    TENSE_TEST_CONFIG.requiredFunctions.forEach(name => {
        testAssert(
            typeof window[name] === 'function' || typeof globalThis[name] === 'function',
            `${name} funksiyasi topilmadi.`
        );
    });
    return true;
}

function testTenseRendering() {
    const data = getTenses();
    data.forEach(tense => {
        const html = renderTenseDetail(tense);
        testAssert(typeof html === 'string' && html.length > 0, `${tense.name}: HTML render qilinmadi.`);
        testAssert(html.includes('tense-detail-body'), `${tense.name}: detail body topilmadi.`);
        testAssert(html.includes('formula-grid'), `${tense.name}: formula bo‘limi topilmadi.`);
        testAssert(html.includes('miniTest-'), `${tense.name}: mini-test bo‘limi topilmadi.`);

        const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
        testAssert(new Set(ids).size === ids.length, `${tense.name}: HTML ichida takroriy ID mavjud.`);
    });
    return true;
}

function testHTMLEscaping() {
    const input = '<script>alert("test")</script>';
    const output = escapeHTML(input);
    testAssert(!output.includes('<script>'), 'Script HTML sifatida chiqarilmoqda.');
    testAssert(output.includes('&lt;script&gt;'), 'HTML belgilar to‘g‘ri escape qilinmadi.');
    return true;
}

function testHighlight() {
    const result = highlightWord('I have studied English.', 'studied', '#6366f1');
    testAssert(result.includes('<mark'), 'Highlight elementi yaratilmagan.');
    testAssert(result.includes('studied'), 'Belgilangan so‘z topilmadi.');

    const unsafe = highlightWord('<img src=x onerror=alert(1)>', 'missing', '#6366f1');
    testAssert(!unsafe.includes('<img'), 'Highlight ichida xavfli HTML mavjud.');
    return true;
}

function testInvalidDataHandling() {
    const invalid = { id: 'INVALID_TEST', name: 'Invalid Tense', formula: {} };
    const validation = validateTense(invalid);
    testAssert(validation.valid === true, 'Asosiy validatsiya talablariga javob berishi kerak.');

    const invalidId = validateId('<script>');
    testAssert(invalidId === null, 'Noto‘g‘ri ID qabul qilindi.');
    return true;
}

function runTenseSystemTests() {
    TenseTestReport.start();

    runTest('01. Tenses data availability', testTenseDataAvailability);
    runTest('02. Tense count', testTenseCount);
    runTest('03. Unique tense IDs', testUniqueTenseIds);
    runTest('04. Tense data validation', testTenseValidation);
    runTest('05. Formula validation', testTenseFormulas);
    runTest('06. Use cases validation', testUseCases);
    runTest('07. Examples validation', testTenseExamples);
    runTest('08. Mini-test validation', testMiniTestData);
    runTest('09. Required functions', testRequiredFunctions);
    runTest('10. Tense rendering', testTenseRendering);
    runTest('11. HTML escaping', testHTMLEscaping);
    runTest('12. Highlight function', testHighlight);
    runTest('13. Invalid data handling', testInvalidDataHandling);

    return TenseTestReport.finish();
}

function quickTenseTest() {
    console.log('Quick test started...');
    const data = getTenses();
    if (!data.length) {
        console.error('Tenses topilmadi.');
        return false;
    }
    const first = data[0];
    console.log('First tense:', first.name);
    console.log('Validation:', validateTense(first));
    console.log('Rendered HTML:', renderTenseDetail(first));
    console.log('Quick test completed.');
    return true;
}

window.runTenseSystemTests = runTenseSystemTests;
window.quickTenseTest = quickTenseTest;