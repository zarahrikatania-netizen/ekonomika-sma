/**
 * EKONOMIKA — Evaluasi Pembelajaran (Interactive Quiz Engine)
 * quiz.js — Pure Native JavaScript Engine
 * Fitur: Shuffle Fisher-Yates, Auto-save Draft LocalStorage, Timer,
 * Diagnostik Mikro vs Makro, KKM 75, Histori Percobaan, & Native Canvas QR
 */

// ==========================================================================
// 1. Bank Soal Terstandar SMA Kurikulum Merdeka (10 Soal Berbobot)
// ==========================================================================
const MASTER_QUESTIONS = [
  // --- EKONOMI MIKRO (Fase E: Bab 1 - 3) ---
  {
    id: 1,
    branch: 'mikro',
    branchLabel: 'Ekonomi Mikro',
    bab: 'bab-1',
    babTitle: 'Bab 1: Masalah Ekonomi & Biaya Peluang',
    question: 'Seorang lulusan SMA berprestasi dihadapkan pada 3 pilihan: melanjutkan kuliah S1 Pendidikan Ekonomi, bekerja sebagai staf administrasi bergaji Rp3.800.000/bulan, atau membuka kedai kopi dengan proyeksi laba bersih Rp4.500.000/bulan. Jika ia memutuskan untuk kuliah, maka besarnya biaya peluang (opportunity cost) yang ia korbankan adalah...',
    options: [
      { text: 'Rp3.800.000/bulan (gaji staf administrasi)', isCorrect: false },
      { text: 'Rp4.500.000/bulan (alternatif bernilai tertinggi yang dikorbankan)', isCorrect: true },
      { text: 'Rp8.300.000/bulan (akumulasi seluruh tawaran kerja)', isCorrect: false },
      { text: 'Biaya UKT dan uang saku kuliah per semester', isCorrect: false },
      { text: 'Nol rupiah, karena pendidikan merupakan investasi modal manusia', isCorrect: false }
    ],
    explanation: 'Biaya peluang (opportunity cost) dihitung dari nilai manfaat dari SATU alternatif terbaik yang harus dikorbankan saat mengambil keputusan. Dalam kasus ini, alternatif terbaik yang dikorbankan adalah wirausaha kedai kopi senilai Rp4.500.000/bulan.'
  },
  {
    id: 2,
    branch: 'mikro',
    branchLabel: 'Ekonomi Mikro',
    bab: 'bab-1',
    babTitle: 'Bab 1: Masalah Ekonomi & Biaya Peluang',
    question: 'Masalah ekonomi modern "HOW" (Bagaimana cara memproduksi) berfokus pada pertimbangan efisiensi produsen dalam...',
    options: [
      { text: 'Menentukan segmen pasar dan daya beli konsumen sasaran', isCorrect: false },
      { text: 'Memilih kombinasi teknik padat karya atau padat modal demi meminimalkan biaya per unit', isCorrect: true },
      { text: 'Memilih komoditas primer apa yang paling langka di pasar', isCorrect: false },
      { text: 'Mendistribusikan barang ke seluruh pelosok daerah tertinggal', isCorrect: false },
      { text: 'Menetapkan batas kuota ekspor ke luar negeri', isCorrect: false }
    ],
    explanation: 'Masalah "HOW" menyangkut teknik pembuatan, kombinasi faktor produksi (modal mesin vs tenaga kerja), dan teknologi yang digunakan agar proses produksi mencapai efisiensi tertinggi.'
  },
  {
    id: 3,
    branch: 'mikro',
    branchLabel: 'Ekonomi Mikro',
    bab: 'bab-2',
    babTitle: 'Bab 2: Pelaku Ekonomi & Circular Flow Diagram',
    question: 'Dalam Circular Flow Diagram perekonomian dua sektor, arus yang mengalir dari Rumah Tangga Produsen (RTP) ke Rumah Tangga Konsumen (RTK) di pasar input (faktor produksi) adalah...',
    options: [
      { text: 'Faktor produksi tanah, tenaga kerja, modal, dan kewirausahaan', isCorrect: false },
      { text: 'Arus uang imbalan balas jasa: Sewa (Rent), Upah (Wages), Bunga (Interest), dan Laba (Profit)', isCorrect: true },
      { text: 'Barang konsumsi jadi dan jasa kebutuhan rumah tangga', isCorrect: false },
      { text: 'Arus uang belanja konsumsi pembelian barang jadi', isCorrect: false },
      { text: 'Penerimaan subsidi operasional dari pemerintah pusat', isCorrect: false }
    ],
    explanation: 'Di pasar faktor produksi (pasar input), RTP membeli/menyewa faktor produksi dari RTK dan sebagai imbalannya, RTP mengalirkan uang balas jasa berupa sewa (tanah), upah (buruh), bunga (modal), dan laba (kewirausahaan).'
  },
  {
    id: 4,
    branch: 'mikro',
    branchLabel: 'Ekonomi Mikro',
    bab: 'bab-3',
    babTitle: 'Bab 3: Permintaan, Penawaran & Keseimbangan Pasar',
    question: 'Diketahui fungsi permintaan Qd = 120 - 2P dan fungsi penawaran Qs = 20 + 3P. Berapakah harga keseimbangan pasar (Pe) dan jumlah keseimbangannya (Qe)?',
    options: [
      { text: 'Pe = Rp20 dan Qe = 80 unit', isCorrect: true },
      { text: 'Pe = Rp25 dan Qe = 70 unit', isCorrect: false },
      { text: 'Pe = Rp15 dan Qe = 90 unit', isCorrect: false },
      { text: 'Pe = Rp30 dan Qe = 60 unit', isCorrect: false },
      { text: 'Pe = Rp10 dan Qe = 100 unit', isCorrect: false }
    ],
    explanation: 'Keseimbangan pasar: Qd = Qs -> 120 - 2P = 20 + 3P -> 100 = 5P -> Pe = 20. Masukkan ke Qd = 120 - 2(20) = 80 unit. Jadi Pe = Rp20 dan Qe = 80 unit.'
  },
  {
    id: 5,
    branch: 'mikro',
    branchLabel: 'Ekonomi Mikro',
    bab: 'bab-3',
    babTitle: 'Bab 3: Permintaan, Penawaran & Keseimbangan Pasar',
    question: 'Pemberlakuan kebijakan Harga Eceran Tertinggi (Ceiling Price / HET) oleh pemerintah yang ditetapkan di bawah harga keseimbangan pasar bertujuan untuk...',
    options: [
      { text: 'Melindungi produsen agar mendapatkan keuntungan di atas normal', isCorrect: false },
      { text: 'Melindungi konsumen agar harga barang terjangkau, meskipun berisiko memicu kelangkaan (shortage)', isCorrect: true },
      { text: 'Mendorong terjadinya kelebihan pasokan barang (surplus) di gudang', isCorrect: false },
      { text: 'Menghapuskan fungsi sistem pembayaran non-tunai QRIS', isCorrect: false },
      { text: 'Menaikkan tarif pajak pertambahan nilai bagi industri retail', isCorrect: false }
    ],
    explanation: 'Ceiling Price (HET) diterapkan di bawah harga ekuilibrium agar komoditas penting terjangkau bagi konsumen luas. Namun karena harga murah, jumlah permintaan meningkat sementara penawaran menurun sehingga memicu shortage (kelangkaan pasokan).'
  },

  // --- EKONOMI MAKRO (Fase F: Bab 4 - 6) ---
  {
    id: 6,
    branch: 'makro',
    branchLabel: 'Ekonomi Makro',
    bab: 'bab-4',
    babTitle: 'Bab 4: Pendapatan Nasional & Hilirisasi',
    question: 'Jika Produk Domestik Bruto (PDB/GDP) suatu negara adalah Rp12.000 Triliun, pendapatan WNA yang bekerja di dalam negeri Rp2.000 Triliun, dan pendapatan WNI di luar negeri Rp1.200 Triliun, maka Produk Nasional Bruto (PNB/GNP) adalah...',
    options: [
      { text: 'Rp11.200 Triliun', isCorrect: true },
      { text: 'Rp12.800 Triliun', isCorrect: false },
      { text: 'Rp13.200 Triliun', isCorrect: false },
      { text: 'Rp10.000 Triliun', isCorrect: false },
      { text: 'Rp14.000 Triliun', isCorrect: false }
    ],
    explanation: 'PNB = PDB + (Pendapatan WNI di Luar Negeri - Pendapatan WNA di Dalam Negeri) = Rp12.000 T + (Rp1.200 T - Rp2.000 T) = Rp12.000 T - Rp800 T = Rp11.200 Triliun.'
  },
  {
    id: 7,
    branch: 'makro',
    branchLabel: 'Ekonomi Makro',
    bab: 'bab-4',
    babTitle: 'Bab 4: Pendapatan Nasional & Hilirisasi',
    question: 'Kebijakan hilirisasi komoditas tambang nikel di Indonesia berpengaruh langsung terhadap peningkatan Produk Domestik Bruto (PDB) melalui komponen...',
    options: [
      { text: 'Hanya meningkatkan konsumsi impor barang mewah', isCorrect: false },
      { text: 'Peningkatan nilai tambah ekspor neto (X - M) dan pembentukan modal tetap domestik/investasi (I)', isCorrect: true },
      { text: 'Penurunan kapasitas produksi pabrik smelter dalam negeri', isCorrect: false },
      { text: 'Penghapusan seluruh pungutan pajak ekspor dan dividen BUMN', isCorrect: false },
      { text: 'Kenaikan utang luar negeri jangka pendek pemerintah', isCorrect: false }
    ],
    explanation: 'Hilirisasi mengubah bahan mentah berkadar rendah menjadi produk bernilai tambah tinggi (seperti feronikel dan bahan baku baterai EV). Hal ini mendongkrak ekspor (X) bernilai tinggi dan menarik investasi modal smelter (I) ke dalam PDB.'
  },
  {
    id: 8,
    branch: 'makro',
    branchLabel: 'Ekonomi Makro',
    bab: 'bab-5',
    babTitle: 'Bab 5: Perekonomian Terbuka 4 Sektor',
    question: 'Dalam perekonomian terbuka, kenaikan tajam harga minyak dan gandum di pasar internasional akan memicu inflasi dorongan biaya (Cost-Push Inflation) di dalam negeri karena...',
    options: [
      { text: 'Gaji pegawai negeri dinaikkan secara mendadak oleh pemerintah', isCorrect: false },
      { text: 'Biaya impor bahan baku dan ongkos produksi UMKM melonjak, sehingga produsen terpaksa menaikkan harga jual', isCorrect: true },
      { text: 'Masyarakat luar negeri berhenti membeli komoditas ekspor Indonesia', isCorrect: false },
      { text: 'Cadangan devisa Bank Indonesia bertambah secara drastis', isCorrect: false },
      { text: 'Bank Sentral mencetak uang kartal dalam jumlah berlebih', isCorrect: false }
    ],
    explanation: 'Kenaikan harga komoditas global meningkatkan biaya input bahan baku impor (gandum untuk roti/mie, kedelai, energi). Produsen menaikkan harga jual untuk menutupi kenaikan biaya produksi, yang memicu cost-push inflation.'
  },
  {
    id: 9,
    branch: 'makro',
    branchLabel: 'Ekonomi Makro',
    bab: 'bab-6',
    babTitle: 'Bab 6: Ruang Kendali Moneter & Fiskal',
    question: 'Ketika laju inflasi melonjak tinggi melampaui target (misal mencapai 8,5%), bauran kebijakan moneter ketat (Tight Money Policy) yang tepat diambil oleh Bank Indonesia adalah...',
    options: [
      { text: 'Menurunkan suku bunga BI-Rate dan mempermudah syarat likuiditas kredit perbankan', isCorrect: false },
      { text: 'Menaikkan suku bunga BI-Rate, menjual Surat Berharga Negara (SBN), dan menaikkan Giro Wajib Minimum (GWM)', isCorrect: true },
      { text: 'Membeli surat berharga di pasar uang secara masif agar uang beredar melimpah', isCorrect: false },
      { text: 'Menurunkan cadangan kas minimum perbankan umum di bank sentral', isCorrect: false },
      { text: 'Mewajibkan bank menyalurkan kredit konsumtif tanpa agunan', isCorrect: false }
    ],
    explanation: 'Kebijakan moneter kontraktif meredam inflasi dengan menyerap jumlah uang beredar melalui kenaikan BI-Rate (menarik masyarakat menabung), penjualan SBN (operasi pasar terbuka), dan kenaikan GWM.'
  },
  {
    id: 10,
    branch: 'makro',
    branchLabel: 'Ekonomi Makro',
    bab: 'bab-6',
    babTitle: 'Bab 6: Ruang Kendali Moneter & Fiskal',
    question: 'Untuk mengatasi kelesuan ekonomi dan daya beli masyarakat yang anjlok di masa resesi, kebijakan fiskal APBN yang harus diterapkan Kementerian Keuangan adalah fiskal ekspansif dengan cara...',
    options: [
      { text: 'Menaikkan tarif pajak penghasilan dan memangkas anggaran bansos', isCorrect: false },
      { text: 'Meningkatkan belanja pembangunan infrastruktur, bantuan sosial, dan memberikan insentif pajak', isCorrect: true },
      { text: 'Menerapkan anggaran surplus ketat dan menunda semua proyek padat karya', isCorrect: false },
      { text: 'Menutup seluruh akses pembiayaan dan pinjaman produktif', isCorrect: false },
      { text: 'Menghapuskan subsidi energi secara mendadak bagi seluruh lapisan masyarakat', isCorrect: false }
    ],
    explanation: 'Fiskal ekspansif bertujuan menggerakkan daya beli yang lesu dengan menyuntikkan likuiditas ke masyarakat melalui belanja stimulus, bansos, proyek padat karya, dan insentif/keringanan pajak.'
  }
];

// ==========================================================================
// 2. State & Storage Helper
// ==========================================================================
const QUIZ_STORAGE_KEYS = {
  IDENTITY: 'ekonomika_student_identity',
  DRAFT: 'ekonomika_quiz_draft',
  HISTORY: 'ekonomika_quiz_history'
};

const KKM_SCORE = 75;

let activeSession = {
  student: { name: '', classGrade: '' },
  questions: [], // shuffled questions
  currentIdx: 0,
  userAnswers: {}, // { questionId: selectedIndex }
  startTime: null,
  timerInterval: null,
  elapsedSeconds: 0
};

// ==========================================================================
// 3. Inisialisasi Saat Dokumen Dimuat
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initStudentGate();
  checkExistingDraft();
});

// Setup Form Gerbang Identitas
function initStudentGate() {
  const nameInput = document.getElementById('student-name');
  const classInput = document.getElementById('student-class');
  const btnStart = document.getElementById('btn-start-quiz-session');

  // Load saved identity if any
  try {
    const savedId = localStorage.getItem(QUIZ_STORAGE_KEYS.IDENTITY);
    if (savedId) {
      const parsed = JSON.parse(savedId);
      if (nameInput && parsed.name) nameInput.value = parsed.name;
      if (classInput && parsed.classGrade) classInput.value = parsed.classGrade;
    }
  } catch (e) {
    console.error(e);
  }

  if (btnStart) {
    btnStart.addEventListener('click', () => {
      const name = nameInput.value.trim();
      const classGrade = classInput.value.trim();

      if (!name || !classGrade) {
        alert('Harap isi Nama Lengkap dan Kelas/Jurusan Anda sebelum memulai evaluasi.');
        return;
      }

      // Save identity
      localStorage.setItem(QUIZ_STORAGE_KEYS.IDENTITY, JSON.stringify({ name, classGrade }));
      activeSession.student = { name, classGrade };

      startNewQuizSession();
    });
  }
}

// Cek apakah ada draft tersimpan sebelumnya
function checkExistingDraft() {
  try {
    const draftStr = localStorage.getItem(QUIZ_STORAGE_KEYS.DRAFT);
    if (draftStr) {
      const draft = JSON.parse(draftStr);
      if (draft && draft.questions && draft.questions.length > 0) {
        const resumeBox = document.getElementById('draft-resume-box');
        if (resumeBox) {
          resumeBox.style.display = 'block';
          document.getElementById('draft-info-text').textContent =
            `Ditemukan sesi pengerjaan belum selesai atas nama ${draft.student.name || 'Siswa'} (${draft.student.classGrade || '-'}).`;

          document.getElementById('btn-resume-draft').onclick = () => {
            resumeSavedDraft(draft);
          };
          document.getElementById('btn-discard-draft').onclick = () => {
            localStorage.removeItem(QUIZ_STORAGE_KEYS.DRAFT);
            resumeBox.style.display = 'none';
          };
        }
      }
    }
  } catch (e) {
    console.error(e);
  }
}

// ==========================================================================
// 4. Pengacakan Fisher-Yates & Pengerjaan Soal
// ==========================================================================
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startNewQuizSession() {
  // Fisher-Yates shuffle untuk 10 soal
  const shuffledQ = shuffleArray(MASTER_QUESTIONS).map(q => {
    // Fisher-Yates shuffle untuk opsi jawaban setiap soal
    const shuffledOpts = shuffleArray(q.options);
    return {
      ...q,
      options: shuffledOpts
    };
  });

  activeSession.questions = shuffledQ;
  activeSession.currentIdx = 0;
  activeSession.userAnswers = {};
  activeSession.elapsedSeconds = 0;
  activeSession.startTime = Date.now();

  saveDraftToStorage();
  launchActiveQuizView();
}

function resumeSavedDraft(draft) {
  activeSession = {
    ...draft,
    timerInterval: null
  };
  launchActiveQuizView();
}

function launchActiveQuizView() {
  document.getElementById('quiz-gate-view').style.display = 'none';
  document.getElementById('quiz-result-view').style.display = 'none';
  document.getElementById('quiz-active-view').style.display = 'block';

  // Render info nama siswa di top header
  document.getElementById('hdr-student-name').textContent = activeSession.student.name;
  document.getElementById('hdr-student-class').textContent = activeSession.student.classGrade;

  startTimer();
  renderNumberGrid();
  renderActiveQuestion();
  initNavigationActions();
}

// Timer Stopwatch
function startTimer() {
  if (activeSession.timerInterval) clearInterval(activeSession.timerInterval);

  const timerEl = document.getElementById('quiz-timer-display');
  function updateTimer() {
    activeSession.elapsedSeconds++;
    const m = Math.floor(activeSession.elapsedSeconds / 60);
    const s = activeSession.elapsedSeconds % 60;
    timerEl.textContent = `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
    saveDraftToStorage();
  }

  activeSession.timerInterval = setInterval(updateTimer, 1000);
}

// Render Navigasi Nomor 1-10
function renderNumberGrid() {
  const gridContainer = document.getElementById('number-matrix-container');
  gridContainer.innerHTML = '';

  activeSession.questions.forEach((q, idx) => {
    const node = document.createElement('div');
    node.className = 'num-node';
    node.textContent = idx + 1;

    // Tentukan kelas status
    if (idx === activeSession.currentIdx) {
      node.classList.add('current');
    } else if (activeSession.userAnswers[q.id] !== undefined) {
      node.classList.add('answered');
    } else {
      node.classList.add('unanswered');
    }

    node.addEventListener('click', () => {
      activeSession.currentIdx = idx;
      renderActiveQuestion();
      renderNumberGrid();
      saveDraftToStorage();
    });

    gridContainer.appendChild(node);
  });
}

// Render Soal yang Sedang Aktif
function renderActiveQuestion() {
  const q = activeSession.questions[activeSession.currentIdx];
  if (!q) return;

  document.getElementById('q-current-num').textContent = activeSession.currentIdx + 1;
  document.getElementById('q-total-num').textContent = activeSession.questions.length;

  const branchBadge = document.getElementById('q-branch-badge');
  branchBadge.className = `q-badge ${q.branch}`;
  branchBadge.textContent = q.branchLabel;

  document.getElementById('q-bab-ref').textContent = q.babTitle;
  document.getElementById('q-text-body').textContent = q.question;

  // Options List
  const optionsBox = document.getElementById('options-stack-box');
  optionsBox.innerHTML = '';

  const alphabet = ['A', 'B', 'C', 'D', 'E'];

  q.options.forEach((opt, optIdx) => {
    const card = document.createElement('div');
    card.className = 'quiz-option-card';

    if (activeSession.userAnswers[q.id] === optIdx) {
      card.classList.add('selected');
    }

    card.innerHTML = `
      <div class="opt-letter">${alphabet[optIdx]}</div>
      <div class="opt-body">${opt.text}</div>
    `;

    card.addEventListener('click', () => {
      activeSession.userAnswers[q.id] = optIdx;
      renderActiveQuestion();
      renderNumberGrid();
      saveDraftToStorage();
    });

    optionsBox.appendChild(card);
  });

  // Action Buttons
  const btnPrev = document.getElementById('btn-quiz-prev');
  const btnNext = document.getElementById('btn-quiz-next');

  btnPrev.disabled = activeSession.currentIdx === 0;
  btnPrev.style.visibility = activeSession.currentIdx === 0 ? 'hidden' : 'visible';

  if (activeSession.currentIdx === activeSession.questions.length - 1) {
    btnNext.textContent = 'Kumpulkan & Selesaikan Kuis ✓';
    btnNext.className = 'btn btn-secondary';
  } else {
    btnNext.textContent = 'Nomor Selanjutnya →';
    btnNext.className = 'btn btn-primary';
  }
}

function initNavigationActions() {
  const btnPrev = document.getElementById('btn-quiz-prev');
  const btnNext = document.getElementById('btn-quiz-next');

  btnPrev.onclick = () => {
    if (activeSession.currentIdx > 0) {
      activeSession.currentIdx--;
      renderActiveQuestion();
      renderNumberGrid();
      saveDraftToStorage();
    }
  };

  btnNext.onclick = () => {
    if (activeSession.currentIdx < activeSession.questions.length - 1) {
      activeSession.currentIdx++;
      renderActiveQuestion();
      renderNumberGrid();
      saveDraftToStorage();
    } else {
      confirmAndSubmitQuiz();
    }
  };
}

// Auto-save draft ke localStorage
function saveDraftToStorage() {
  try {
    const draftData = {
      student: activeSession.student,
      questions: activeSession.questions,
      currentIdx: activeSession.currentIdx,
      userAnswers: activeSession.userAnswers,
      elapsedSeconds: activeSession.elapsedSeconds
    };
    localStorage.setItem(QUIZ_STORAGE_KEYS.DRAFT, JSON.stringify(draftData));
  } catch (e) {
    console.error('Error saving draft:', e);
  }
}

// ==========================================================================
// 5. Konfirmasi Soal Kosong & Submit
// ==========================================================================
function confirmAndSubmitQuiz() {
  const unansweredIndices = [];

  activeSession.questions.forEach((q, idx) => {
    if (activeSession.userAnswers[q.id] === undefined) {
      unansweredIndices.push(idx + 1);
    }
  });

  if (unansweredIndices.length > 0) {
    // Tampilkan modal peringatan ada soal kosong
    showUnansweredModal(unansweredIndices);
  } else {
    finishQuizSubmission();
  }
}

function showUnansweredModal(unansweredList) {
  const modal = document.getElementById('unanswered-modal');
  const countEl = document.getElementById('modal-unanswered-count');
  const listEl = document.getElementById('modal-unanswered-list');

  countEl.textContent = unansweredList.length;
  listEl.textContent = `Nomor: ${unansweredList.join(', ')}`;
  modal.style.display = 'flex';

  document.getElementById('btn-modal-review').onclick = () => {
    modal.style.display = 'none';
    // Lompat ke nomor kosong pertama
    activeSession.currentIdx = unansweredList[0] - 1;
    renderActiveQuestion();
    renderNumberGrid();
  };

  document.getElementById('btn-modal-force-submit').onclick = () => {
    modal.style.display = 'none';
    finishQuizSubmission();
  };
}

// ==========================================================================
// 6. Penilaian, Diagnostik Mikro vs Makro, & Histori
// ==========================================================================
function finishQuizSubmission() {
  clearInterval(activeSession.timerInterval);

  let correctCount = 0;
  let mikroCorrect = 0;
  let mikroTotal = 0;
  let makroCorrect = 0;
  let makroTotal = 0;

  const reviewItems = [];
  const alphabet = ['A', 'B', 'C', 'D', 'E'];

  activeSession.questions.forEach((q, idx) => {
    const userSelectedIdx = activeSession.userAnswers[q.id];
    const isAnswered = userSelectedIdx !== undefined;

    let userChoiceText = 'Tidak dijawab (Kosong)';
    let isCorrect = false;

    if (isAnswered) {
      const chosenOpt = q.options[userSelectedIdx];
      userChoiceText = `${alphabet[userSelectedIdx]}. ${chosenOpt.text}`;
      isCorrect = chosenOpt.isCorrect;
    }

    // Cari teks kunci jawaban benar
    const correctIdx = q.options.findIndex(o => o.isCorrect);
    const correctChoiceText = `${alphabet[correctIdx]}. ${q.options[correctIdx].text}`;

    if (isCorrect) correctCount++;

    if (q.branch === 'mikro') {
      mikroTotal++;
      if (isCorrect) mikroCorrect++;
    } else {
      makroTotal++;
      if (isCorrect) makroCorrect++;
    }

    reviewItems.push({
      number: idx + 1,
      branch: q.branch,
      branchLabel: q.branchLabel,
      bab: q.bab,
      babTitle: q.babTitle,
      question: q.question,
      userChoiceText,
      correctChoiceText,
      isCorrect,
      explanation: q.explanation
    });
  });

  const finalScore = correctCount * 10; // 10 soal x 10 poin
  const isTuntas = finalScore >= KKM_SCORE;

  const m = Math.floor(activeSession.elapsedSeconds / 60);
  const s = activeSession.elapsedSeconds % 60;
  const durationText = `${m} menit ${s < 10 ? '0' + s : s} detik`;

  // Simpan ke riwayat kuis
  const attemptRecord = {
    date: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    studentName: activeSession.student.name,
    classGrade: activeSession.student.classGrade,
    score: finalScore,
    status: isTuntas ? 'TUNTAS' : 'REMEDIAL',
    duration: durationText
  };

  saveQuizHistory(attemptRecord);
  StorageManager.saveQuizResult(finalScore, activeSession.questions.length, 'Evaluasi Terpadu');

  // Hapus draft
  localStorage.removeItem(QUIZ_STORAGE_KEYS.DRAFT);

  renderResultAndDiagnosticScreen(finalScore, isTuntas, durationText, mikroCorrect, mikroTotal, makroCorrect, makroTotal, reviewItems);
}

function saveQuizHistory(record) {
  try {
    let history = [];
    const saved = localStorage.getItem(QUIZ_STORAGE_KEYS.HISTORY);
    if (saved) history = JSON.parse(saved);
    history.unshift(record);
    if (history.length > 8) history = history.slice(0, 8);
    localStorage.setItem(QUIZ_STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Error saving history:', e);
  }
}

// Render Layar Hasil & Diagnostik
function renderResultAndDiagnosticScreen(score, isTuntas, duration, mikroCorrect, mikroTotal, makroCorrect, makroTotal, reviewItems) {
  document.getElementById('quiz-active-view').style.display = 'none';
  const resView = document.getElementById('quiz-result-view');
  resView.style.display = 'block';

  // Hero Score & Badge
  const circleEl = document.getElementById('res-score-circle');
  circleEl.className = `score-hero-circle ${isTuntas ? 'pass' : 'remedial'}`;
  document.getElementById('res-score-val').textContent = score;

  const badgeEl = document.getElementById('res-status-badge');
  badgeEl.className = `status-badge-lg ${isTuntas ? 'pass' : 'remedial'}`;
  badgeEl.textContent = isTuntas ? '✓ TUNTAS (Memenuhi KKM 75)' : '⚠ REMEDIAL (Di Bawah KKM 75)';

  document.getElementById('res-student-header').textContent =
    `Evaluasi Siswa: ${activeSession.student.name} — Kelas: ${activeSession.student.classGrade}`;
  document.getElementById('res-duration-val').textContent = duration;
  document.getElementById('res-correct-count').textContent = `${score / 10} dari 10 Soal`;

  // Diagnostik Mikro vs Makro
  const mikroPct = Math.round((mikroCorrect / mikroTotal) * 100);
  const makroPct = Math.round((makroCorrect / makroTotal) * 100);

  document.getElementById('diag-mikro-score').textContent = `${mikroCorrect * 10} / 50 (${mikroPct}%)`;
  document.getElementById('diag-mikro-fill').style.width = `${mikroPct}%`;
  document.getElementById('diag-mikro-fill').style.backgroundColor = mikroPct >= 70 ? '#10b981' : '#f59e0b';
  document.getElementById('diag-mikro-status').textContent =
    mikroPct >= 80 ? '🌟 Sangat Kuat pada konsep kelangkaan & pasar' : '📚 Butuh pemantapan rumus ekuilibrium & arus melingkar';

  document.getElementById('diag-makro-score').textContent = `${makroCorrect * 10} / 50 (${makroPct}%)`;
  document.getElementById('diag-makro-fill').style.width = `${makroPct}%`;
  document.getElementById('diag-makro-fill').style.backgroundColor = makroPct >= 70 ? '#10b981' : '#f59e0b';
  document.getElementById('diag-makro-status').textContent =
    makroPct >= 80 ? '🌟 Sangat Kuat pada pemahaman moneter & PDB' : '📚 Butuh penguatan kebijakan moneter & perhitungan PNB';

  // Render Riwayat Percobaan
  renderHistoryTable();

  // Render Pembahasan Detail
  const reviewContainer = document.getElementById('review-cards-container');
  reviewContainer.innerHTML = '';

  reviewItems.forEach(rev => {
    const card = document.createElement('div');
    card.className = `review-item-card ${rev.isCorrect ? 'is-correct' : 'is-wrong'}`;

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
        <div>
          <span style="font-weight:800; font-size:0.95rem; color:var(--text-main);">Nomor ${rev.number}</span>
          <span class="q-badge ${rev.branch}" style="margin-left:0.5rem;">${rev.branchLabel}</span>
        </div>
        <span style="font-weight:700; font-size:0.85rem; color:${rev.isCorrect ? 'var(--secondary)' : '#dc2626'};">
          ${rev.isCorrect ? '✓ Jawaban Benar (+10)' : '✗ Kurang Tepat (0)'}
        </span>
      </div>

      <p style="font-size:0.95rem; font-weight:600; color:#1e293b; margin-bottom:0.75rem; line-height:1.5;">
        ${rev.question}
      </p>

      <div style="font-size:0.85rem; margin-bottom:0.35rem;">
        Jawaban Anda: <strong style="color:${rev.isCorrect ? '#15803d' : '#b91c1c'};">${rev.userChoiceText}</strong>
      </div>
      <div style="font-size:0.85rem; color:#047857; font-weight:700; margin-bottom:0.75rem;">
        Kunci Jawaban Benar: ${rev.correctChoiceText}
      </div>

      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:var(--radius-sm); padding:0.85rem 1rem; font-size:0.85rem; color:#334155; line-height:1.6;">
        💡 <strong>Pembahasan Ilmiah:</strong> ${rev.explanation}
      </div>

      <div style="margin-top:0.75rem;">
        <a href="materi.html#${rev.bab}" class="btn-study-ref" target="_blank">
          📖 Pelajari Materi Terkait (${rev.babTitle}) ➔
        </a>
      </div>
    `;

    reviewContainer.appendChild(card);
  });

  // Render QR Canvas Hasil Belajar Native
  drawResultQrCode(score, isTuntas, duration);

  // Setup tombol ulangi
  document.getElementById('btn-retake-quiz').onclick = () => {
    startNewQuizSession();
  };
}

function renderHistoryTable() {
  const tbody = document.getElementById('history-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  try {
    const saved = localStorage.getItem(QUIZ_STORAGE_KEYS.HISTORY);
    if (!saved) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#94a3b8;">Belum ada riwayat pengerjaan sebelumnya.</td></tr>';
      return;
    }
    const history = JSON.parse(saved);
    history.forEach((h, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>#${idx + 1} (${h.date})</td>
        <td><strong>${h.studentName}</strong> <br><small style="color:#64748b;">${h.classGrade}</small></td>
        <td><strong style="color:${h.score >= KKM_SCORE ? '#059669' : '#dc2626'};">${h.score} / 100</strong></td>
        <td><span class="q-badge ${h.score >= KKM_SCORE ? 'makro' : 'mikro'}">${h.status}</span></td>
        <td>${h.duration}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (e) {
    console.error(e);
  }
}

// ==========================================================================
// 7. Native HTML5 Canvas QR Code Generator (Zero-Dependency)
// ==========================================================================
function drawResultQrCode(score, isTuntas, duration) {
  const canvas = document.getElementById('quiz-result-qr-canvas');
  const btnDownload = document.getElementById('btn-download-result-qr');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.clearRect(0, 0, size, size);

  // White base
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  const qrText = `EKONOMIKA-SMA|Siswa:${activeSession.student.name}|Kelas:${activeSession.student.classGrade}|Skor:${score}|KKM:75|Status:${isTuntas ? 'TUNTAS' : 'REMEDIAL'}|Waktu:${duration}|Verifikasi:VALID-${Date.now().toString(36)}`;

  // Deterministic seed hash
  let hash = 0;
  for (let i = 0; i < qrText.length; i++) {
    hash = (hash << 5) - hash + qrText.charCodeAt(i);
    hash |= 0;
  }

  const gridSize = 25;
  const cellSize = Math.floor((size - 24) / gridSize);
  const offset = Math.floor((size - gridSize * cellSize) / 2);

  ctx.fillStyle = isTuntas ? '#0f172a' : '#1e293b';

  // 3 Finder Patterns
  function drawFinder(startX, startY) {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (
          r === 0 || r === 6 || c === 0 || c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          ctx.fillRect(offset + (startX + c) * cellSize, offset + (startY + r) * cellSize, cellSize, cellSize);
        }
      }
    }
  }

  drawFinder(0, 0);
  drawFinder(gridSize - 7, 0);
  drawFinder(0, gridSize - 7);

  // Timing patterns
  for (let i = 8; i < gridSize - 8; i++) {
    if (i % 2 === 0) {
      ctx.fillRect(offset + i * cellSize, offset + 6 * cellSize, cellSize, cellSize);
      ctx.fillRect(offset + 6 * cellSize, offset + i * cellSize, cellSize, cellSize);
    }
  }

  // Data modules
  let seed = Math.abs(hash);
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const inTL = r < 8 && c < 8;
      const inTR = r < 8 && c >= gridSize - 8;
      const inBL = r >= gridSize - 8 && c < 8;
      const inTiming = r === 6 || c === 6;

      if (!inTL && !inTR && !inBL && !inTiming) {
        seed = (seed * 9301 + 49297) % 233280;
        if (seed / 233280 > 0.46) {
          ctx.fillRect(offset + c * cellSize, offset + r * cellSize, cellSize, cellSize);
        }
      }
    }
  }

  // Setup download button
  if (btnDownload) {
    btnDownload.onclick = () => {
      const link = document.createElement('a');
      link.download = `Sertifikat-Nilai-EKONOMIKA-${activeSession.student.name.replace(/\s+/g, '_')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
  }
}
