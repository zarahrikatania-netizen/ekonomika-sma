/**
 * EKONOMIKA — Media Pembelajaran Interaktif Ekonomi SMA
 * storage.js — LocalStorage Management Module
 * Pure Native JavaScript
 */

const STORAGE_KEYS = {
  PROGRESS: 'ekonomika_progress',
  QUIZ: 'ekonomika_quiz'
};

// Total 6 bab silabus Kurikulum Merdeka (Fase E & F)
const ALL_CHAPTERS = [
  { id: 'bab-1', fase: 'E', title: 'Bab 1: Masalah Ekonomi, Kelangkaan & Biaya Peluang', path: 'mikro' },
  { id: 'bab-2', fase: 'E', title: 'Bab 2: Pelaku Ekonomi & Arus Melingkar (Circular Flow)', path: 'mikro' },
  { id: 'bab-3', fase: 'E', title: 'Bab 3: Permintaan, Penawaran & Keseimbangan Pasar', path: 'mikro' },
  { id: 'bab-4', fase: 'F', title: 'Bab 4: Pendapatan Nasional, Pertumbuhan & Hilirisasi', path: 'makro' },
  { id: 'bab-5', fase: 'F', title: 'Bab 5: Perekonomian Terbuka 4 Sektor', path: 'makro' },
  { id: 'bab-6', fase: 'F', title: 'Bab 6: Kebijakan Moneter, Fiskal & Inflasi', path: 'makro' }
];

const StorageManager = {
  // Ambil progres membaca materi
  getProgress() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      return data ? JSON.parse(data) : { completedChapters: [], lastVisited: null };
    } catch (e) {
      console.error('Error reading localStorage progress:', e);
      return { completedChapters: [], lastVisited: null };
    }
  },

  // Simpan/toggle status penyelesaian bab materi
  toggleChapterCompleted(chapterId) {
    const progress = this.getProgress();
    const index = progress.completedChapters.indexOf(chapterId);
    let isCompleted = false;

    if (index > -1) {
      progress.completedChapters.splice(index, 1);
      isCompleted = false;
    } else {
      progress.completedChapters.push(chapterId);
      isCompleted = true;
    }

    progress.lastVisited = chapterId;
    progress.updatedAt = new Date().toISOString();

    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    } catch (e) {
      console.error('Error saving progress to localStorage:', e);
    }

    return { isCompleted, progress };
  },

  // Periksa apakah bab telah selesai
  isChapterCompleted(chapterId) {
    const progress = this.getProgress();
    return progress.completedChapters.includes(chapterId);
  },

  // Hitung persentase progres membaca
  getProgressPercentage() {
    const progress = this.getProgress();
    const total = ALL_CHAPTERS.length;
    if (total === 0) return 0;
    const completed = progress.completedChapters.length;
    return Math.min(100, Math.round((completed / total) * 100));
  },

  // Ambil data nilai kuis
  getQuizData() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.QUIZ);
      return data ? JSON.parse(data) : { highestScore: 0, attempts: 0, lastScore: 0, history: [] };
    } catch (e) {
      console.error('Error reading localStorage quiz data:', e);
      return { highestScore: 0, attempts: 0, lastScore: 0, history: [] };
    }
  },

  // Simpan hasil kuis baru
  saveQuizResult(score, totalQuestions, category = 'Semua') {
    const quizData = this.getQuizData();
    quizData.attempts += 1;
    quizData.lastScore = score;
    if (score > quizData.highestScore) {
      quizData.highestScore = score;
    }

    quizData.history.unshift({
      score: score,
      total: totalQuestions,
      category: category,
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    });

    // Batasi histori 10 data terakhir
    if (quizData.history.length > 10) {
      quizData.history = quizData.history.slice(0, 10);
    }

    try {
      localStorage.setItem(STORAGE_KEYS.QUIZ, JSON.stringify(quizData));
    } catch (e) {
      console.error('Error saving quiz to localStorage:', e);
    }

    return quizData;
  },

  // Reset semua progres siswa
  resetAll() {
    try {
      localStorage.removeItem(STORAGE_KEYS.PROGRESS);
      localStorage.removeItem(STORAGE_KEYS.QUIZ);
      return true;
    } catch (e) {
      console.error('Error resetting localStorage:', e);
      return false;
    }
  },

  // Tentukan lencana/level siswa berdasarkan progres membaca & skor kuis
  getStudentBadge() {
    const percentage = this.getProgressPercentage();
    const quizData = this.getQuizData();
    const highScore = quizData.highestScore;

    if (percentage === 100 && highScore >= 85) {
      return { label: 'Ahli Utama Ekonomi SMA', icon: '🏆', color: '#059669' };
    } else if (percentage >= 60 || highScore >= 75) {
      return { label: 'Analis Madya Ekonomi', icon: '📈', color: '#2563eb' };
    } else if (percentage >= 20 || highScore >= 50) {
      return { label: 'Penjelajah Ekonomi Muda', icon: '🧭', color: '#d97706' };
    }
    return { label: 'Siswa Pemula', icon: '🌱', color: '#64748b' };
  }
};
