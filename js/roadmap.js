/**
 * EKONOMIKA — Media Pembelajaran Interaktif Ekonomi SMA
 * roadmap.js — Interactive Learning Roadmap Visuals
 * Pure Native JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initRoadmap();
});

function initRoadmap() {
  const roadmapContainer = document.getElementById('roadmap-container');
  if (!roadmapContainer) return;

  const progress = StorageManager.getProgress();
  const completedSet = new Set(progress.completedChapters);

  // Update visual state of step cards on the roadmap
  const stepCards = roadmapContainer.querySelectorAll('.roadmap-step-card');
  stepCards.forEach(card => {
    const chapterId = card.getAttribute('data-chapter');
    const statusIcon = card.querySelector('.step-status-icon');

    if (chapterId && completedSet.has(chapterId)) {
      card.classList.add('completed');
      if (statusIcon) {
        statusIcon.innerHTML = '✓';
        statusIcon.title = 'Bab telah selesai dibaca';
      }
    } else {
      card.classList.remove('completed');
      if (statusIcon) {
        statusIcon.innerHTML = '○';
        statusIcon.title = 'Belum selesai';
      }
    }

    // Klik kartu roadmap langsung menuju bab di materi.html
    card.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = `materi.html#${chapterId}`;
    });
  });
}
