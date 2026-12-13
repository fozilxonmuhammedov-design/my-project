/* ============================================================
   QUIZZES-LIST — Index sahifasidagi Quiz ro'yxati
   Set 1 dan Set 100 gacha
   Har biri quizzes/quiz_N.html ga havola qiladi
   ============================================================ */

const quizList = [];

// Set 1 dan Set 100 gacha avtomatik yaratish
for (let i = 1; i <= 100; i++) {
  quizList.push({
    id: i,
    title: `Set ${i}`,
    category: "mixed",
    level: "B1",
    desc: `Set ${i} — testni ishlang va so'zlarni yodlang.`
  });
}

/* ---------- Kartochkalarni yaratish ---------- */
function renderQuizList(list) {
  const grid = document.getElementById('quizGrid');
  const counter = document.getElementById('quizCounter');
  if (!grid) return;

  if (!list || list.length === 0) {
    grid.innerHTML = `<p class="empty-msg" style="grid-column:1/-1;text-align:center;padding:40px;color:#6b6357;">Hech narsa topilmadi.</p>`;
    if (counter) counter.textContent = '';
    return;
  }

  grid.innerHTML = list.map(q => `
    <a href="quizzes/quiz_${q.id}.html" class="card quiz-card">
      <span class="quiz-number">#${q.id}</span>
      <h3>${q.title}</h3>
      <p class="quiz-desc">${q.desc}</p>
      <div class="btn-detail"><span>Boshlash</span><span class="arrow">→</span></div>
    </a>
  `).join('');

  if (counter) {
    counter.textContent = `${list.length} ta test topildi`;
  }
}

/* ---------- Filtrlash (faqat qidiruv) ---------- */
function filterQuizzes() {
  const search = (document.getElementById('quizSearch')?.value || '').toLowerCase().trim();

  const filtered = quizList.filter(q => {
    if (search) {
      const hay = q.title.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  renderQuizList(filtered);
}

/* ---------- Ishga tushirish ---------- */
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('quizGrid')) {
    renderQuizList(quizList);
  }
});

/* ---------- Global eksport ---------- */
window.filterQuizzes = filterQuizzes;