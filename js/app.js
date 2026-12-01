/**
 * EKONOMIKA — Media Pembelajaran Interaktif Ekonomi SMA
 * app.js — Global Controllers, Mobile Nav & Dashboard Updates
 * Pure Native JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  updateDashboardUI();
  initResetButton();
});

// Mobile Navbar Drawer Toggle
function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('open');
      if (isOpen) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      } else {
        navLinks.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    // Close menu when clicking outside or clicking any nav link
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

// Update Student Progress Dashboard on index.html
function updateDashboardUI() {
  // Elements
  const percentEl = document.getElementById('dash-percent');
  const fillBarEl = document.getElementById('dash-bar-fill');
  const completedCountEl = document.getElementById('dash-completed-count');
  const totalCountEl = document.getElementById('dash-total-count');
  const quizHighEl = document.getElementById('dash-quiz-high');
  const badgeLabelEl = document.getElementById('dash-badge-label');
  const badgeIconEl = document.getElementById('dash-badge-icon');

  if (!percentEl && !fillBarEl) return; // Not on page with dashboard

  const percentage = StorageManager.getProgressPercentage();
  const progress = StorageManager.getProgress();
  const quizData = StorageManager.getQuizData();
  const badge = StorageManager.getStudentBadge();

  if (percentEl) percentEl.textContent = `${percentage}%`;
  if (fillBarEl) fillBarEl.style.width = `${percentage}%`;
  if (completedCountEl) completedCountEl.textContent = progress.completedChapters.length;
  if (totalCountEl) totalCountEl.textContent = ALL_CHAPTERS.length;
  if (quizHighEl) quizHighEl.textContent = `${quizData.highestScore} / 100`;

  if (badgeLabelEl) {
    badgeLabelEl.textContent = badge.label;
    badgeLabelEl.style.color = badge.color;
  }
  if (badgeIconEl) badgeIconEl.textContent = badge.icon;
}

// Reset Progress Button
function initResetButton() {
  const resetBtn = document.getElementById('btn-reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const confirmReset = confirm(
        'Apakah Anda yakin ingin mengatur ulang (reset) semua progres membaca dan nilai kuis Anda di perangkat ini?'
      );
      if (confirmReset) {
        StorageManager.resetAll();
        showToast('Progres belajar dan kuis berhasil direset!');
        setTimeout(() => {
          window.location.reload();
        }, 800);
      }
    });
  }
}

// Toast notification helper
function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}
