/* ============================================================
   NAVIGATSIYA
   ============================================================ */
function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');

  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

/* ============================================================
   ISHGA TUSHIRISH
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  renderStructures(structures);
  renderVocab(vocabulary);
  newPractice();

  const firstNavBtn = document.querySelector('nav button');
  if (firstNavBtn) firstNavBtn.classList.add('active');
});