/**
 * EKONOMIKA — Media Pembelajaran Interaktif Ekonomi SMA
 * materi.js — Full Interactive Modules, Calculations, Canvas Charts & State Sync
 * Pure Native JavaScript
 */

/**
 * ==========================================================================
 * KONFIGURASI VIDEO_MATERI (Bab 1 s.d. Bab 6)
 * Menggunakan pemetaan resmi Video YouTube per bab dengan URL embed standar:
 * https://www.youtube.com/embed/[VIDEO_ID]?rel=0&playsinline=1
 * Anda dapat mengganti videoId, watchUrl, judul, durasi, atau deskripsi kapan saja.
 * ==========================================================================
 */
const VIDEO_MATERI = {
  'bab-1': {
    id: 'bab-1',
    videoId: 'vxXW8xLjXTw',
    judul: 'Bab 1: Konsep Kelangkaan & Biaya Peluang (Opportunity Cost)',
    durasi: '08:45',
    sumberEmbed: 'https://www.youtube.com/embed/vxXW8xLjXTw?rel=0&playsinline=1',
    watchUrl: 'https://youtu.be/vxXW8xLjXTw?si=RMmkWWPhYLxrhGbl',
    deskripsiSingkat: 'Penjelasan mendalam mengenai hakikat kelangkaan (scarcity), 4 faktor produksi, cara menghitung biaya peluang, dan skala prioritas.'
  },
  'bab-2': {
    id: 'bab-2',
    videoId: 'o0kBjCXM1W0',
    judul: 'Bab 2: Pelaku Kegiatan Ekonomi & Circular Flow Diagram',
    durasi: '10:15',
    sumberEmbed: 'https://www.youtube.com/embed/o0kBjCXM1W0?rel=0&playsinline=1',
    watchUrl: 'https://youtu.be/o0kBjCXM1W0?si=rVd9j78ylmPdFHtU',
    deskripsiSingkat: 'Visualisasi interaksi arus barang dan uang antara RTK dan RTP di pasar input dan pasar output, serta transisi menuju circular economy.'
  },
  'bab-3': {
    id: 'bab-3',
    videoId: 'GWBuIeXzmRw',
    judul: 'Bab 3: Hukum Permintaan, Penawaran & Keseimbangan Pasar',
    durasi: '12:30',
    sumberEmbed: 'https://www.youtube.com/embed/GWBuIeXzmRw?rel=0&playsinline=1',
    watchUrl: 'https://youtu.be/GWBuIeXzmRw?si=B8l-8mDZNCIETkwR',
    deskripsiSingkat: 'Pembahasan kurva permintaan-penawaran, perhitungan titik ekuilibrium (Pe, Qe), kebijakan ceiling/floor price, dan integrasi pembayaran QRIS.'
  },
  'bab-4': {
    id: 'bab-4',
    videoId: '6siz7jSeJIw',
    judul: 'Bab 4: Pendapatan Nasional, Pertumbuhan & Hilirisasi Nikel',
    durasi: '11:20',
    sumberEmbed: 'https://www.youtube.com/embed/6siz7jSeJIw?rel=0&playsinline=1',
    watchUrl: 'https://youtu.be/6siz7jSeJIw?si=kr72JfmTtdFPHvUn',
    deskripsiSingkat: 'Menelusuri hierarki perhitungan PDB hingga Disposable Income, 3 metode perhitungan, dan studi kasus hilirisasi mineral bernilai tambah.'
  },
  'bab-5': {
    id: 'bab-5',
    videoId: '6Im-EpVSVAQ',
    judul: 'Bab 5: Perekonomian Terbuka 4 Sektor & Circular Flow',
    durasi: '09:40',
    sumberEmbed: 'https://www.youtube.com/embed/6Im-EpVSVAQ?rel=0&playsinline=1',
    watchUrl: 'https://youtu.be/6Im-EpVSVAQ?si=eXWvAA78dTcgbepT',
    deskripsiSingkat: 'Peran pemerintah (RTN) dan masyarakat luar negeri (RTLN), tabel balas jasa 4 pelaku, serta transmisi gejolak harga komoditas global ke UMKM.'
  },
  'bab-6': {
    id: 'bab-6',
    videoId: 'Z1Wp-SgYXws',
    judul: 'Bab 6: Bauran Kebijakan Moneter, Fiskal APBN & Stabilitas Inflasi',
    durasi: '13:15',
    sumberEmbed: 'https://www.youtube.com/embed/Z1Wp-SgYXws?rel=0&playsinline=1',
    watchUrl: 'https://youtu.be/Z1Wp-SgYXws?si=OMEDytV0lJqnusTr',
    deskripsiSingkat: 'Instrumen moneter Bank Indonesia (BI-Rate, GWM, OPT) vs instrumen fiskal APBN Kemenkeu dalam menjaga stabilitas makro ekonomi nasional.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Navigasi & state checklist LocalStorage
  initChapterState();
  initFaseFilter();
  initCompletionButtons();
  initScrollSpy();

  // Bab 1: Biaya Peluang & Kalkulator 50/30/20
  initOpportunityCostSim();
  initBudgetCalculator();

  // Bab 2: Circular Flow Diagram Interaktif
  initCircularFlowDiagram();

  // Bab 3: Kalkulator Keseimbangan Pasar & Grafik Koordinat Canvas
  initMarketEquilibrium();

  // Bab 4: Kalkulator Komponen PDB & Canvas Pie Chart
  initGdpCalculator();

  // Bab 5: Studi Kasus Domino Impor Global ke UMKM
  initDominoCaseStudy();

  // Bab 6: Simulator Ruang Kendali Ekonomi (Economic Control Room)
  initControlRoomSimulator();

  // Fitur 1: Pemutar Video Tersemat (Bab 1 s.d. Bab 6 & Top Showcase)
  renderChapterVideoPlayers();
  initTopInteractiveVideoPlayer();

  // Fitur 2: QR Code Ganda (Generator/Download & Pemindai Cepat)
  initNativeQrModule();
});

/* ==========================================================================
   1. Navigasi & LocalStorage Checklist
   ========================================================================== */
function initChapterState() {
  const progress = StorageManager.getProgress();
  const completedSet = new Set(progress.completedChapters);

  const navItems = document.querySelectorAll('.chapter-nav-item');
  navItems.forEach(item => {
    const chapterId = item.getAttribute('data-chapter');
    const badge = item.querySelector('.nav-check-badge');
    if (completedSet.has(chapterId)) {
      item.classList.add('completed');
      if (badge) badge.textContent = '✓';
    } else {
      item.classList.remove('completed');
      if (badge) badge.textContent = '○';
    }
  });

  const completeButtons = document.querySelectorAll('.btn-complete');
  completeButtons.forEach(btn => {
    const chapterId = btn.getAttribute('data-chapter');
    if (completedSet.has(chapterId)) {
      btn.classList.add('active');
      btn.innerHTML = '<span>✓</span> Telah Dipahami (Selesai)';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '<span>○</span> Tandai Telah Selesai Dibaca';
    }
  });
}

function initFaseFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const navItems = document.querySelectorAll('.chapter-nav-item');
  const chapterArticles = document.querySelectorAll('.chapter-article');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      navItems.forEach(item => {
        const itemFase = item.getAttribute('data-fase');
        if (filterValue === 'all' || itemFase === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });

      chapterArticles.forEach(article => {
        const artFase = article.getAttribute('data-fase');
        if (filterValue === 'all' || artFase === filterValue) {
          article.style.display = 'block';
        } else {
          article.style.display = 'none';
        }
      });
    });
  });
}

function initCompletionButtons() {
  const completeButtons = document.querySelectorAll('.btn-complete');
  completeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const chapterId = btn.getAttribute('data-chapter');
      const { isCompleted } = StorageManager.toggleChapterCompleted(chapterId);
      initChapterState();

      if (typeof showToast === 'function') {
        if (isCompleted) {
          showToast('Hebat! Bab ini ditandai selesai. Progres Anda bertambah!');
        } else {
          showToast('Tanda selesai pada bab ini telah dicabut.');
        }
      }
    });
  });
}

function initScrollSpy() {
  const articles = document.querySelectorAll('.chapter-article');
  const navItems = document.querySelectorAll('.chapter-nav-item');
  let lastSyncedChapter = '';

  // Sinkronkan juga saat tautan bab di sidebar diklik langsung
  navItems.forEach(item => {
    const link = item.querySelector('a');
    if (link) {
      link.addEventListener('click', () => {
        const chapterId = item.getAttribute('data-chapter');
        if (chapterId && typeof window.syncActiveQrChapter === 'function') {
          window.syncActiveQrChapter(chapterId);
        }
      });
    }
  });

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 140;

    articles.forEach(article => {
      const top = article.offsetTop;
      const height = article.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = article.id;
      }
    });

    if (currentId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-chapter') === currentId) {
          item.classList.add('active');
        }
      });

      if (currentId !== lastSyncedChapter) {
        lastSyncedChapter = currentId;
        if (typeof window.syncActiveQrChapter === 'function') {
          window.syncActiveQrChapter(currentId);
        }
      }
    }
  });
}

/* ==========================================================================
   2. Bab 1: Biaya Peluang & Kalkulator 50/30/20
   ========================================================================== */
function initOpportunityCostSim() {
  const choiceRadios = document.querySelectorAll('input[name="opp-choice"]');
  const resultBox = document.getElementById('opp-cost-result');
  const calcBtn = document.getElementById('btn-calc-opp');

  if (!calcBtn) return;

  const scenarios = {
    kuliah: {
      name: 'Melanjutkan Kuliah di PTN',
      val: 0,
      oppValText: 'Rp4.500.000 / bulan',
      oppChoiceText: 'Membuka Usaha Kedai Kopi (Pilihan alternatif bernilai tertinggi yang dikorbankan)',
      analysis: 'Dengan memilih kuliah, Anda mengorbankan potensi penghasilan bersih tertinggi dari wirausaha kedai kopi (Rp4,5 jt/bln). Namun secara jangka panjang, Anda berinvestasi pada pembentukan modal manusia (Human Capital) yang meningkatkan potensi produktivitas di masa depan.'
    },
    kerja: {
      name: 'Bekerja sebagai Staf Pabrik Manufaktur',
      val: 3800000,
      oppValText: 'Rp4.500.000 / bulan',
      oppChoiceText: 'Membuka Usaha Kedai Kopi',
      analysis: 'Dengan memilih bekerja di pabrik dengan gaji Rp3,8 jt, alternatif terbaik yang Anda korbankan adalah potensi wirausaha Rp4,5 jt, sekaligus kesempatan menempuh pendidikan tinggi secara penuh.'
    },
    usaha: {
      name: 'Membuka Usaha Kedai Kopi Mandiri',
      val: 4500000,
      oppValText: 'Rp3.800.000 / bulan + Kepastian Finansial',
      oppChoiceText: 'Gaji tetap sebagai Staf Pabrik Manufaktur',
      analysis: 'Dengan memilih wirausaha, Anda mengorbankan gaji stabil dan jaminan sosial dari pabrik (Rp3,8 jt/bln). Keuntungan potensial lebih tinggi, tetapi mengandung risiko ketidakpastian pasar.'
    }
  };

  calcBtn.addEventListener('click', () => {
    let selected = 'kuliah';
    choiceRadios.forEach(r => {
      if (r.checked) selected = r.value;
    });

    const data = scenarios[selected];
    resultBox.innerHTML = `
      <div style="background: #ffffff; border: 1.5px solid var(--primary-light); border-radius: var(--radius-sm); padding: 1.25rem;">
        <div style="font-weight: 700; color: var(--primary); font-size: 1.05rem; margin-bottom: 0.5rem;">
          Pilihan Anda: ${data.name}
        </div>
        <div style="font-size: 0.9rem; margin-bottom: 0.35rem;">
          🔴 <strong>Biaya Peluang Finansial Terbesar:</strong> <span style="color: #dc2626; font-weight: 800;">${data.oppValText}</span>
        </div>
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;">
          (Alternatif terbaik yang harus dikorbankan: <em>${data.oppChoiceText}</em>)
        </div>
        <p style="font-size: 0.9rem; color: #334155; line-height: 1.6; margin-bottom: 0;">
          💡 <strong>Analisis Ekonomi:</strong> ${data.analysis}
        </p>
      </div>
    `;
  });
}

function initBudgetCalculator() {
  const incomeInput = document.getElementById('budget-income');
  const needsInput = document.getElementById('budget-needs');
  const wantsInput = document.getElementById('budget-wants');
  const savingsInput = document.getElementById('budget-savings');
  const barNeeds = document.getElementById('bar-needs');
  const barWants = document.getElementById('bar-wants');
  const barSavings = document.getElementById('bar-savings');
  const alertBox = document.getElementById('budget-alert-box');

  if (!incomeInput) return;

  function updateBudgetUI() {
    const income = parseFloat(incomeInput.value) || 0;
    const needs = parseFloat(needsInput.value) || 0;
    const wants = parseFloat(wantsInput.value) || 0;
    const savings = parseFloat(savingsInput.value) || 0;

    const totalExpense = needs + wants + savings;
    const base = income > 0 ? income : (totalExpense > 0 ? totalExpense : 100);

    const pNeeds = Math.round((needs / base) * 100);
    const pWants = Math.round((wants / base) * 100);
    const pSavings = Math.round((savings / base) * 100);

    barNeeds.style.width = `${Math.min(100, pNeeds)}%`;
    barWants.style.width = `${Math.min(100, pWants)}%`;
    barSavings.style.width = `${Math.min(100, pSavings)}%`;

    document.getElementById('lbl-p-needs').textContent = `${pNeeds}% (Ideal: 50%)`;
    document.getElementById('lbl-p-wants').textContent = `${pWants}% (Ideal: 30%)`;
    document.getElementById('lbl-p-savings').textContent = `${pSavings}% (Ideal: 20%)`;

    // Evaluasi Status Keuangan
    if (totalExpense > income && income > 0) {
      alertBox.className = 'budget-alert danger';
      alertBox.innerHTML = `⚠️ <strong>Peringatan Defisit!</strong> Total pengeluaran (Rp${totalExpense.toLocaleString('id-ID')}) melebihi pendapatan bulanan Anda (Rp${income.toLocaleString('id-ID')}). Segera pangkas pos keinginan!`;
    } else if (pWants > 35) {
      alertBox.className = 'budget-alert warn';
      alertBox.innerHTML = `⚡ <strong>Peringatan Keinginan Berlebih!</strong> Pos keinginan Anda mencapai ${pWants}%, melebihi batas anjuran 30%. Batasi pos belanja impulsif atau nongkrong demi alokasi masa depan.`;
    } else if (pSavings < 15 && income > 0) {
      alertBox.className = 'budget-alert warn';
      alertBox.innerHTML = `📈 <strong>Tabungan Masih Minim!</strong> Alokasi tabungan/investasi hanya ${pSavings}%. Usahakan minimal 20% agar Anda memiliki dana darurat (emergency fund) yang tangguh.`;
    } else {
      alertBox.className = 'budget-alert safe';
      alertBox.innerHTML = `✅ <strong>Anggaran Sangat Sehat!</strong> Proporsi pengeluaran Anda selaras dengan prinsip 50/30/20. Kebutuhan pokok terpenuhi dan tabungan terjaga dengan aman.`;
    }
  }

  [incomeInput, needsInput, wantsInput, savingsInput].forEach(el => {
    el.addEventListener('input', updateBudgetUI);
  });
  updateBudgetUI();
}

/* ==========================================================================
   3. Bab 2: Circular Flow Diagram Interaktif
   ========================================================================== */
function initCircularFlowDiagram() {
  const pills = document.querySelectorAll('.cf-flow-pill, .cf-entity-card');
  const modalBox = document.getElementById('cf-detail-box');
  if (!modalBox) return;

  const flowDetails = {
    'rtk': {
      title: 'Rumah Tangga Konsumen (RTK)',
      subtitle: 'Pemilik Faktor Produksi & Konsumen Akhir',
      desc: 'RTK berperan ganda dalam sistem ekonomi: sebagai penyedia faktor produksi (tanah, tenaga kerja, modal, dan kewirausahaan) kepada RTP di Pasar Input, dan sebagai konsumen barang/jasa hasil olahan RTP di Pasar Output dengan menggunakan pendapatan balas jasanya.',
      realExample: 'Contoh: Anda atau orang tua Anda bekerja di kantor (menyediakan tenaga kerja), menerima upah bulanan, lalu membelanjakannya untuk makanan dan pakaian.'
    },
    'rtp': {
      title: 'Rumah Tangga Produsen (RTP)',
      subtitle: 'Pengolah Faktor Produksi & Pencipta Nilai Tambah',
      desc: 'RTP menyewa/membeli faktor produksi dari RTK, mengombinasikannya secara efisien untuk menghasilkan barang konsumsi maupun barang modal, kemudian membayarkan balas jasa (sewa, upah, bunga, laba) kembali ke RTK.',
      realExample: 'Contoh: Pabrik tekstil membeli benang, mempekerjakan buruh, lalu menjual pakaian jadi ke masyarakat melalui distributor.'
    },
    'flow-input': {
      title: 'Arus Faktor Produksi (Pasar Input)',
      subtitle: 'Aliran Riil dari RTK menuju RTP',
      desc: 'Aliran fisik faktor produksi: tanah untuk lokasi pabrik, tenaga kerja untuk operasional harian, modal mesin, dan inovasi manajerial kewirausahaan yang diserahkan RTK kepada RTP.',
      realExample: 'Contoh: Pelamar kerja menandatangani kontrak kerja dengan perusahaan teknologi.'
    },
    'flow-money-input': {
      title: 'Arus Balas Jasa Pendapatan (Pasar Input)',
      subtitle: 'Aliran Moneter dari RTP menuju RTK',
      desc: 'Imbalan moneter yang diberikan RTP atas penggunaan faktor produksi: Sewa (Rent) untuk tanah, Upah/Gaji (Wages) untuk tenaga kerja, Bunga (Interest) untuk modal, dan Laba (Profit) untuk kewirausahaan.',
      realExample: 'Contoh: Karyawan menerima transfer gaji bulanan ke rekening bank pada akhir bulan.'
    },
    'flow-output': {
      title: 'Arus Barang & Jasa (Pasar Output)',
      subtitle: 'Aliran Riil dari RTP menuju RTK',
      desc: 'Aliran fisik komoditas siap pakai yang telah selesai diproduksi dan didistribusikan ke supermarket, pasar tradisional, atau e-commerce untuk memenuhi hajat hidup konsumen.',
      realExample: 'Contoh: Beras, susu, laptop, dan jasa transportasi online yang dibeli oleh masyarakat.'
    },
    'flow-money-output': {
      title: 'Arus Pengeluaran Konsumsi (Pasar Output)',
      subtitle: 'Aliran Moneter dari RTK menuju RTP',
      desc: 'Uang yang dibayarkan konsumen saat membeli barang dan jasa. Aliran uang ini menjadi omzet/penerimaan (revenue) bagi produsen untuk membiayai siklus produksi berikutnya.',
      realExample: 'Contoh: Konsumen memindai QRIS di kasir untuk membayar belanjaan mingguan.'
    },
    'circular-economy': {
      title: 'Transisi Menuju Circular Economy Modern',
      subtitle: 'Dari Model Linear (Take-Make-Waste) Menuju Sirkular Tertutup',
      desc: 'Dalam circular economy, limbah dari RTP maupun RTK tidak dibuang ke lingkungan, melainkan diolah kembali melalui konsep 3R (Reduce, Reuse, Recycle) dan regenerasi material agar sumber daya alam tidak lekas punah.',
      realExample: 'Contoh: Kemasan plastik bekas pakai konsumen didaur ulang menjadi biji plastik baru untuk casing peralatan elektronik.'
    }
  };

  pills.forEach(p => {
    p.addEventListener('click', () => {
      pills.forEach(item => item.classList.remove('active'));
      p.classList.add('active');

      const key = p.getAttribute('data-cf-target');
      const info = flowDetails[key];
      if (info) {
        modalBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 0.5rem;">
            <div>
              <h4 style="color: var(--primary); font-size: 1.1rem; margin:0;">${info.title}</h4>
              <span style="font-size: 0.8rem; color: var(--secondary); font-weight:700;">${info.subtitle}</span>
            </div>
          </div>
          <p style="font-size: 0.9rem; color: #334155; line-height: 1.6; margin-bottom: 0.5rem;">${info.desc}</p>
          <div style="background: #ffffff; padding: 0.6rem 0.85rem; border-radius: var(--radius-sm); border: 1px dashed var(--border-color); font-size: 0.85rem; color: #0f172a;">
            🔍 <strong>Penerapan Nyata:</strong> ${info.realExample}
          </div>
        `;
      }
    });
  });
}

/* ==========================================================================
   4. Bab 3: Kalkulator Keseimbangan Pasar & Grafik Koordinat Canvas Murni
   ========================================================================== */
function initMarketEquilibrium() {
  const inA = document.getElementById('eq-a');
  const inB = document.getElementById('eq-b');
  const inC = document.getElementById('eq-c');
  const inD = document.getElementById('eq-d');
  const btnCalculate = document.getElementById('btn-calc-eq');
  const canvas = document.getElementById('equilibrium-canvas');
  const resPe = document.getElementById('res-pe');
  const resQe = document.getElementById('res-qe');
  const eqDesc = document.getElementById('eq-analysis-desc');

  if (!canvas || !btnCalculate) return;

  function calculateAndDraw() {
    const a = parseFloat(inA.value) || 100;
    const b = parseFloat(inB.value) || 2;
    const c = parseFloat(inC.value) || 20;
    const d = parseFloat(inD.value) || 2;

    // Qd = a - bP
    // Qs = -c + dP (atau Qs = c + dP depending on form; here let Qd = a - bP and Qs = c + dP)
    // a - bP = c + dP  => (b + d)P = a - c => Pe = (a - c) / (b + d)
    let Pe = (a - c) / (b + d);
    let Qe = a - (b * Pe);

    if (Pe <= 0 || Qe <= 0 || isNaN(Pe) || isNaN(Qe)) {
      resPe.textContent = 'Tidak Ditemukan';
      resQe.textContent = 'Tidak Ditemukan';
      eqDesc.textContent = 'Kombinasi angka tidak menghasilkan titik potong keseimbangan positif di kuadran 1. Sesuaikan nilai konstanta fungsi.';
      return;
    }

    Pe = Math.round(Pe * 100) / 100;
    Qe = Math.round(Qe * 100) / 100;

    resPe.textContent = `Rp${Pe.toLocaleString('id-ID')}`;
    resQe.textContent = `${Qe} Unit`;
    eqDesc.innerHTML = `Pada tingkat harga <strong>Rp${Pe.toLocaleString('id-ID')}</strong>, produsen bersedia menawarkan ${Qe} unit dan konsumen tepat menyerap seluruh ${Qe} unit tanpa terjadi kelebihan pasokan (surplus) maupun kelangkaan barang (shortage). Transaksi modern via <strong>QRIS</strong> semakin mempercepat kliring transaksi di titik ekuilibrium ini tanpa friksi uang kembalian.`;

    drawEquilibriumGraph(canvas, a, b, c, d, Pe, Qe);
  }

  btnCalculate.addEventListener('click', calculateAndDraw);
  calculateAndDraw();
}

function drawEquilibriumGraph(canvas, a, b, c, d, Pe, Qe) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Clear canvas
  ctx.clearRect(0, 0, w, h);

  // Padding
  const padLeft = 60;
  const padBottom = 40;
  const padTop = 30;
  const padRight = 30;

  const graphW = w - padLeft - padRight;
  const graphH = h - padTop - padBottom;

  // Scale ranges
  const maxP = Math.max(Pe * 1.8, (a / b) * 1.1);
  const maxQ = Math.max(Qe * 1.8, a * 1.1);

  function toX(q) {
    return padLeft + (q / maxQ) * graphW;
  }
  function toY(p) {
    return padTop + graphH - (p / maxP) * graphH;
  }

  // Draw Grid & Axes
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= 4; i++) {
    const yVal = (maxP / 4) * i;
    const yPx = toY(yVal);
    ctx.moveTo(padLeft, yPx);
    ctx.lineTo(padLeft + graphW, yPx);

    const xVal = (maxQ / 4) * i;
    const xPx = toX(xVal);
    ctx.moveTo(xPx, padTop);
    ctx.lineTo(xPx, padTop + graphH);
  }
  ctx.stroke();

  // Axis lines
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop);
  ctx.lineTo(padLeft, padTop + graphH);
  ctx.lineTo(padLeft + graphW, padTop + graphH);
  ctx.stroke();

  // Axis Labels
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('P (Harga)', padLeft - 45, padTop + 15);
  ctx.fillText('Q (Kuantitas)', padLeft + graphW - 50, padTop + graphH + 32);

  // Draw Demand Curve (D): Qd = a - bP => When P = 0, Q = a; When Q = 0, P = a / b
  const dP0 = 0;
  const dQ0 = a;
  const dPmax = a / b;
  const dQmax = 0;

  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(toX(dQmax), toY(dPmax));
  ctx.lineTo(toX(dQ0), toY(dP0));
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('Kurva D', toX(dQ0) - 45, toY(dP0) - 10);

  // Draw Supply Curve (S): Qs = c + dP => When P = 0, Q = c; When P = Pe*1.6, Q = c + d*P
  const sP0 = 0;
  const sQ0 = c;
  const sPtop = Pe * 1.6;
  const sQtop = c + d * sPtop;

  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(toX(sQ0), toY(sP0));
  ctx.lineTo(toX(sQtop), toY(sPtop));
  ctx.stroke();

  ctx.fillStyle = '#2563eb';
  ctx.fillText('Kurva S', toX(sQtop) - 15, toY(sPtop) - 10);

  // Dashed lines to equilibrium
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  // from (0, Pe) to (Qe, Pe)
  ctx.moveTo(padLeft, toY(Pe));
  ctx.lineTo(toX(Qe), toY(Pe));
  // from (Qe, 0) to (Qe, Pe)
  ctx.lineTo(toX(Qe), padTop + graphH);
  ctx.stroke();
  ctx.setLineDash([]); // reset dash

  // Equilibrium Point E
  ctx.fillStyle = '#059669';
  ctx.beginPath();
  ctx.arc(toX(Qe), toY(Pe), 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(`E (${Qe}, ${Pe})`, toX(Qe) + 10, toY(Pe) - 10);

  // Axis values marker
  ctx.fillStyle = '#059669';
  ctx.font = '11px sans-serif';
  ctx.fillText(`Pe = ${Pe}`, padLeft - 50, toY(Pe) + 4);
  ctx.fillText(`Qe = ${Qe}`, toX(Qe) - 15, padTop + graphH + 18);
}

/* ==========================================================================
   5. Bab 4: Kalkulator PDB & HTML5 Canvas Pie Chart Murni
   ========================================================================== */
function initGdpCalculator() {
  const inC = document.getElementById('gdp-c');
  const inI = document.getElementById('gdp-i');
  const inG = document.getElementById('gdp-g');
  const inX = document.getElementById('gdp-x');
  const inM = document.getElementById('gdp-m');
  const btnCalculate = document.getElementById('btn-calc-gdp');
  const canvas = document.getElementById('gdp-pie-canvas');
  const resTotal = document.getElementById('res-gdp-total');
  const resNx = document.getElementById('res-gdp-nx');

  if (!canvas || !btnCalculate) return;

  function updateGdpAndChart() {
    const C = parseFloat(inC.value) || 0;
    const I = parseFloat(inI.value) || 0;
    const G = parseFloat(inG.value) || 0;
    const X = parseFloat(inX.value) || 0;
    const M = parseFloat(inM.value) || 0;

    const NX = X - M;
    const totalGdp = C + I + G + NX;

    resTotal.textContent = `Rp${totalGdp.toLocaleString('id-ID')} Triliun`;
    resNx.textContent = `Rp${NX.toLocaleString('id-ID')} Triliun ${NX >= 0 ? '(Surplus Perdagangan)' : '(Defisit Perdagangan)'}`;

    drawGdpPieChart(canvas, C, I, G, Math.max(0, NX));
  }

  btnCalculate.addEventListener('click', updateGdpAndChart);
  updateGdpAndChart();
}

function drawGdpPieChart(canvas, C, I, G, NX) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  const total = C + I + G + NX;
  if (total <= 0) return;

  const slices = [
    { label: 'Konsumsi (C)', val: C, color: '#3b82f6' },
    { label: 'Investasi (I)', val: I, color: '#10b981' },
    { label: 'Pemerintah (G)', val: G, color: '#f59e0b' },
    { label: 'Ekspor Bersih (NX)', val: NX, color: '#8b5cf6' }
  ];

  const centerX = w / 2;
  const centerY = h / 2 - 15;
  const radius = Math.min(centerX, centerY) - 20;

  let startAngle = -0.5 * Math.PI;

  slices.forEach(slice => {
    if (slice.val <= 0) return;
    const sliceAngle = (slice.val / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();

    // Border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    startAngle += sliceAngle;
  });

  // Center hole for modern donut appearance
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.45, 0, 2 * Math.PI);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PDB', centerX, centerY - 2);
  ctx.font = '10px sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('100%', centerX, centerY + 14);
}

/* ==========================================================================
   6. Bab 5: Studi Kasus Domino Impor Global ke UMKM
   ========================================================================== */
function initDominoCaseStudy() {
  const slider = document.getElementById('slider-global-price');
  const valDisplay = document.getElementById('global-price-val');
  const d1 = document.getElementById('domino-step-1');
  const d2 = document.getElementById('domino-step-2');
  const d3 = document.getElementById('domino-step-3');
  const d4 = document.getElementById('domino-step-4');

  if (!slider) return;

  slider.addEventListener('input', () => {
    const hike = parseInt(slider.value, 10);
    valDisplay.textContent = `+${hike}%`;

    const costUmkm = Math.round(hike * 0.75);
    const inflationImpact = (hike * 0.08).toFixed(1);
    const purchasingLoss = (hike * 0.06).toFixed(1);

    d1.innerHTML = `Harga komoditas impor global (kedelai, gandum, minyak) melonjak <strong>+${hike}%</strong> di pelabuhan internasional.`;
    d2.innerHTML = `Biaya bahan baku UMKM tahu-tempe & kuliner melonjak <strong>+${costUmkm}%</strong>. Produsen menghadapi dilema menaikkan harga atau mengurangi ukuran.`;
    d3.innerHTML = `Terjadi lonjakan inflasi dorongan biaya (Cost-Push Inflation) nasional sebesar <strong>+${inflationImpact}%</strong>.`;
    d4.innerHTML = `Daya beli riil masyarakat tergerus <strong>-${purchasingLoss}%</strong>, memaksa rumah tangga memprioritaskan makanan pokok saja.`;
  });
}

/* ==========================================================================
   7. Bab 6: Simulator Ruang Kendali Ekonomi (Economic Control Room)
   ========================================================================== */
function initControlRoomSimulator() {
  const scenarioSelect = document.getElementById('control-scenario');
  const biRateSelect = document.getElementById('control-bi-rate');
  const fiscalSelect = document.getElementById('control-fiscal');
  const subsidySelect = document.getElementById('control-subsidy');
  const runBtn = document.getElementById('btn-run-control');

  const resScore = document.getElementById('ctrl-res-score');
  const resInflasi = document.getElementById('ctrl-res-inflasi');
  const resGrowth = document.getElementById('ctrl-res-growth');
  const resFeedback = document.getElementById('ctrl-res-feedback');

  if (!runBtn) return;

  runBtn.addEventListener('click', () => {
    const scn = scenarioSelect.value;
    const rate = biRateSelect.value;
    const fiscal = fiscalSelect.value;
    const subsidy = subsidySelect.value;

    let score = 50;
    let inflasi = '3.5%';
    let growth = '5.0%';
    let analysis = '';

    if (scn === 'inflasi') {
      // Skenario 1: Inflasi melonjak tinggi 8.5%
      if (rate === 'naik_drastis' || rate === 'naik_moderat') {
        score += 25;
      } else {
        score -= 20;
      }

      if (fiscal === 'kontraktif') {
        score += 20;
      } else if (fiscal === 'ekspansif') {
        score -= 25; // memperparah inflasi
      }

      if (subsidy === 'sasaran') {
        score += 15;
      } else if (subsidy === 'luas') {
        score -= 10;
      }

      score = Math.min(98, Math.max(25, score));
      if (score >= 80) {
        inflasi = 'Mereda ke 3.8%';
        growth = '4.8% (Terkendali)';
        analysis = 'Langkah moneter kontraktif dan fiskal disiplin sukses mendinginkan laju inflasi tanpa memicu resesi berkepanjangan.';
      } else {
        inflasi = 'Tetap Panas 7.9%';
        growth = '3.9% (Terguncang)';
        analysis = 'Kombinasi kebijakan kurang sinkron. Melonggarkan likuiditas saat inflasi tinggi justru memicu depresiasi mata uang.';
      }
    } else if (scn === 'resesi') {
      // Skenario 2: Resesi & Daya Beli Lemah
      if (rate === 'turun') {
        score += 25;
      } else {
        score -= 15;
      }

      if (fiscal === 'ekspansif') {
        score += 25;
      } else {
        score -= 20;
      }

      if (subsidy === 'sasaran' || subsidy === 'luas') {
        score += 15;
      }

      score = Math.min(95, Math.max(30, score));
      if (score >= 80) {
        inflasi = '2.5% (Sehat)';
        growth = 'Bangkit ke 5.2%';
        analysis = 'Stimulus fiskal APBN dan pemangkasan suku bunga acuan sukses mendongkrak kembali perputaran konsumsi dan kredit UMKM!';
      } else {
        inflasi = '1.2% (Deflasi Bahaya)';
        growth = 'Stagnan 2.1%';
        analysis = 'Pengetatan anggaran di masa lesu justru menekan perekonomian ke jurang resesi lebih dalam.';
      }
    } else {
      // Normal
      score = 85;
      inflasi = '2.8%';
      growth = '5.1%';
      analysis = 'Koordinasi bauran kebijakan moneter Bank Indonesia dan fiskal APBN berjalan seimbang dan menjaga stabilitas makro.';
    }

    resScore.textContent = `${score} / 100`;
    resInflasi.textContent = inflasi;
    resGrowth.textContent = growth;
    resFeedback.innerHTML = `<strong>Ulasan Evaluasi:</strong> ${analysis}`;
  });
}

/* ==========================================================================
   8. Fitur Pemutar Video YouTube Tersemat (Bab 1 s.d. Bab 6 & Top Showcase)
   ========================================================================== */

// Helper untuk menormalisasi tautan YouTube ke URL embed standar & URL tonton
function parseVideoSource(videoObj) {
  if (!videoObj || typeof videoObj.sumberEmbed !== 'string') {
    return { type: 'fallback', embedUrl: '', directUrl: '' };
  }

  const rawUrl = videoObj.sumberEmbed.trim();
  if (rawUrl === '') {
    return { type: 'fallback', embedUrl: '', directUrl: '' };
  }

  let videoId = videoObj.videoId || '';

  if (!videoId && rawUrl.includes('youtube.com/embed/')) {
    videoId = rawUrl.split('youtube.com/embed/')[1].split(/[?&/]/)[0];
  } else if (!videoId && rawUrl.includes('youtube.com/watch?v=')) {
    videoId = rawUrl.split('watch?v=')[1].split('&')[0];
  } else if (!videoId && rawUrl.includes('youtu.be/')) {
    videoId = rawUrl.split('youtu.be/')[1].split(/[?&/]/)[0];
  }

  if (videoId) {
    const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1`;
    const directUrl = videoObj.watchUrl || `https://www.youtube.com/watch?v=${videoId}`;
    return { type: 'youtube', embedUrl, directUrl };
  }

  return { type: 'iframe', embedUrl: rawUrl, directUrl: videoObj.watchUrl || rawUrl };
}

function createVideoIframeHtml(video, parsed, isLazy) {
  const lazyAttr = isLazy ? 'loading="lazy"' : '';
  return `
    <div class="video-responsive-16-9">
      <iframe
        src="${parsed.embedUrl}"
        title="${video.judul}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
        ${lazyAttr}>
      </iframe>
    </div>
  `;
}

function buildVideoPlayerMarkup(video, parsed, isLazy = true) {
  let playerHtml = '';
  let btnHtml = '';

  if (parsed.type === 'youtube' || parsed.type === 'iframe') {
    playerHtml = createVideoIframeHtml(video, parsed, isLazy);
    btnHtml = `
      <a href="${parsed.directUrl}" target="_blank" rel="noopener noreferrer" class="btn-open-video-tab">
        ↗ Buka Video di Tab Baru
      </a>
    `;
  } else {
    playerHtml = `
      <div class="video-responsive-16-9">
        <div class="video-fallback-card">
          <div class="fallback-icon">🎬</div>
          <h4>Video Pembelajaran Sedang Disiapkan</h4>
          <p>Tautan video YouTube untuk ${video.judul} belum disematkan pada konfigurasi <code>VIDEO_MATERI</code>.</p>
        </div>
      </div>
    `;
    btnHtml = `
      <span class="btn-open-video-tab" style="opacity:0.6; cursor:not-allowed; background:#f1f5f9; border-color:#cbd5e1;">
        ↗ Tautan Video Belum Tersedia
      </span>
    `;
  }

  return { playerHtml, btnHtml };
}

// Render pemutar video responsif (16:9) di bagian bawah setiap bab (Bab 1 - Bab 6)
function renderChapterVideoPlayers() {
  Object.keys(VIDEO_MATERI).forEach(babId => {
    const video = VIDEO_MATERI[babId];
    const container = document.getElementById(`video-box-${babId}`);
    if (!container) return;

    const parsed = parseVideoSource(video);
    const { playerHtml, btnHtml } = buildVideoPlayerMarkup(video, parsed, true);

    container.innerHTML = `
      <div class="chapter-video-header">
        <div class="chapter-video-title">
          <span>🎬 Pemutar Video Tersemat: ${video.judul}</span>
        </div>
        <span class="widget-tag" style="background:#e0f2fe; color:#0369a1;">
          ⏱️ Durasi: ${video.durasi}
        </span>
      </div>
      <p class="chapter-video-desc">${video.deskripsiSingkat}</p>
      ${playerHtml}
      <div class="chapter-video-footer">
        <span style="font-size:0.8rem; color:var(--text-muted);">
          YouTube Embed Responsif (Rasio 16:9)
        </span>
        <div class="qr-action-group">
          <button type="button" class="btn btn-outline btn-sm btn-gen-chapter-qr" data-bab-qr="${babId}">
            📱 Generate QR Bab Ini
          </button>
          ${btnHtml}
        </div>
      </div>
    `;
  });

  // Pintasan dari setiap bab ke modul QR Code Ganda
  document.querySelectorAll('.btn-gen-chapter-qr').forEach(btn => {
    btn.addEventListener('click', () => {
      const babId = btn.getAttribute('data-bab-qr');
      const targetSelect = document.getElementById('qr-target-select');
      if (targetSelect) {
        targetSelect.value = babId;
        targetSelect.dispatchEvent(new Event('change'));
      }
      const qrSection = document.getElementById('modul-qr');
      if (qrSection) {
        qrSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Inisialisasi Pojok Video Terpadu (Top Section)
function initTopInteractiveVideoPlayer() {
  const container = document.getElementById('top-video-player-frame');
  const tabs = document.querySelectorAll('.video-tab-btn');
  const descEl = document.getElementById('top-video-desc-text');
  const btnExternal = document.getElementById('top-video-btn-external');

  if (!container || tabs.length === 0) return;

  function setTopVideo(babId) {
    const video = VIDEO_MATERI[babId];
    if (!video) return;

    const parsed = parseVideoSource(video);

    if (parsed.type === 'youtube' || parsed.type === 'iframe') {
      container.innerHTML = `
        <iframe
          src="${parsed.embedUrl}"
          title="${video.judul}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      `;
      if (btnExternal) {
        btnExternal.style.display = 'inline-flex';
        btnExternal.href = parsed.directUrl;
      }
    } else {
      container.innerHTML = `
        <div class="video-fallback-card">
          <div class="fallback-icon">🎬</div>
          <h4>Video Pembelajaran Sedang Disiapkan</h4>
          <p>Tautan video YouTube untuk ${video.judul} belum disematkan pada konfigurasi <code>VIDEO_MATERI</code>.</p>
        </div>
      `;
      if (btnExternal) {
        btnExternal.style.display = 'none';
      }
    }

    if (descEl) {
      descEl.innerHTML = `<strong>${video.judul} (${video.durasi}):</strong> ${video.deskripsiSingkat}`;
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const babKey = tab.getAttribute('data-video-id');
      setTopVideo(babKey);
      if (typeof window.syncActiveQrChapter === 'function') {
        window.syncActiveQrChapter(babKey);
      }
    });
  });

  setTopVideo('bab-1');
}

/* ==========================================================================
   9. Fitur Lintas Bab: QR Code Ganda (Aset Gambar QR Per Bab & Pemindai Cepat)
   ========================================================================== */

const PUBLIC_MATERI_BASE_URL = 'https://ekonomika-sma.github.io/materi.html';

const QR_CHAPTER_ASSETS = {
  'bab-1': {
    babId: 'bab-1',
    label: 'Bab 1: Masalah Ekonomi, Kelangkaan & Biaya Peluang',
    imagePath: 'IMG-QR/Bab 1.png',
    downloadName: 'QR-Bab-1-EKONOMIKA.png'
  },
  'bab-2': {
    babId: 'bab-2',
    label: 'Bab 2: Pelaku Ekonomi & Arus Melingkar (Circular Flow)',
    imagePath: 'IMG-QR/Bab 2.png',
    downloadName: 'QR-Bab-2-EKONOMIKA.png'
  },
  'bab-3': {
    babId: 'bab-3',
    label: 'Bab 3: Permintaan, Penawaran & Keseimbangan Pasar',
    imagePath: 'IMG-QR/Bab 3.png',
    downloadName: 'QR-Bab-3-EKONOMIKA.png'
  },
  'bab-4': {
    babId: 'bab-4',
    label: 'Bab 4: Pendapatan Nasional, Pertumbuhan & Hilirisasi',
    imagePath: 'IMG-QR/Bab 4.png',
    downloadName: 'QR-Bab-4-EKONOMIKA.png'
  },
  'bab-5': {
    babId: 'bab-5',
    label: 'Bab 5: Perekonomian Terbuka 4 Sektor',
    imagePath: 'IMG-QR/Bab 5.png',
    downloadName: 'QR-Bab-5-EKONOMIKA.png'
  },
  'bab-6': {
    babId: 'bab-6',
    label: 'Bab 6: Kebijakan Moneter, Fiskal & Ruang Kendali',
    imagePath: 'IMG-QR/Bab 6.png',
    downloadName: 'QR-Bab-6-EKONOMIKA.png'
  }
};

function getPublicMateriBaseUrl() {
  const proto = window.location.protocol;
  const host = window.location.hostname || '';
  const isLocalHost =
    host === '' ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]' ||
    /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(host);

  if (proto === 'https:' && !isLocalHost) {
    return `${window.location.origin}${window.location.pathname}`;
  }
  return PUBLIC_MATERI_BASE_URL;
}

function downloadQrImageAsset(imagePath, filename) {
  if (!imagePath) return;
  const link = document.createElement('a');
  link.href = imagePath;
  link.download = filename || 'QR-EKONOMIKA.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function initNativeQrModule() {
  const qrImg = document.getElementById('qr-code-img');
  const qrFallback = document.getElementById('qr-img-fallback');
  const qrFallbackMsg = document.getElementById('qr-fallback-msg');
  const qrActiveLabel = document.getElementById('qr-active-label');
  const btnDownload = document.getElementById('btn-download-qr');
  const btnCopyUrl = document.getElementById('btn-copy-qr-url');
  const urlInput = document.getElementById('qr-share-url');
  const targetSelect = document.getElementById('qr-target-select');
  const scanPresetButtons = document.querySelectorAll('.btn-qr-preset');
  const quickInput = document.getElementById('qr-scan-input');
  const btnProcessScan = document.getElementById('btn-process-scan');
  const scanFeedback = document.getElementById('qr-scan-feedback');

  if (!qrImg) return;

  let currentAsset = QR_CHAPTER_ASSETS['bab-1'];
  let isFallbackActive = false;

  qrImg.addEventListener('load', () => {
    isFallbackActive = false;
    qrImg.style.display = 'block';
    if (qrFallback) qrFallback.style.display = 'none';
  });

  qrImg.addEventListener('error', () => {
    isFallbackActive = true;
    qrImg.style.display = 'none';
    if (qrFallback) qrFallback.style.display = 'flex';
    if (qrFallbackMsg && currentAsset) {
      qrFallbackMsg.textContent = `File ${currentAsset.imagePath} belum ditemukan.`;
    }
  });

  function updateQrDisplay(targetKey) {
    const cleanKey = (targetKey || 'bab-1').toLowerCase().trim();
    const isVideoTarget = cleanKey.startsWith('video-');
    const babKey = isVideoTarget ? cleanKey.replace('video-', '') : cleanKey;
    const asset = QR_CHAPTER_ASSETS[babKey];

    if (!asset) {
      isFallbackActive = true;
      currentAsset = null;
      qrImg.style.display = 'none';
      if (qrFallback) qrFallback.style.display = 'flex';
      if (qrFallbackMsg) qrFallbackMsg.textContent = 'Pilih bab 1 s.d. bab 6 untuk menampilkan gambar QR.';
      if (qrActiveLabel) qrActiveLabel.textContent = 'Bab Belum Dipilih';
      if (urlInput) urlInput.value = getPublicMateriBaseUrl();
      return;
    }

    currentAsset = asset;

    if (targetSelect && targetSelect.value !== cleanKey) {
      const optionExists = Array.from(targetSelect.options).some(opt => opt.value === cleanKey);
      if (optionExists) {
        targetSelect.value = cleanKey;
      }
    }

    if (qrImg.getAttribute('src') !== asset.imagePath) {
      qrImg.setAttribute('src', asset.imagePath);
    }
    qrImg.setAttribute('alt', `QR Code ${asset.label}`);

    if (qrActiveLabel) {
      qrActiveLabel.textContent = isVideoTarget ? `${asset.label} (Video)` : asset.label;
    }

    let publicTargetUrl = `${getPublicMateriBaseUrl()}#${babKey}`;
    if (isVideoTarget && VIDEO_MATERI[babKey] && VIDEO_MATERI[babKey].watchUrl) {
      publicTargetUrl = VIDEO_MATERI[babKey].watchUrl;
    }

    if (urlInput) {
      urlInput.value = publicTargetUrl;
    }
  }

  // Ekspos fungsi sinkronisasi agar bisa dipanggil oleh ScrollSpy, sidebar, dan tab video
  window.syncActiveQrChapter = function (chapterOrTargetKey) {
    updateQrDisplay(chapterOrTargetKey);
  };

  // Sinkronisasi awal berdasarkan hash URL (#bab-1..#bab-6) jika ada
  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  const initialTarget = QR_CHAPTER_ASSETS[initialHash] ? initialHash : 'bab-1';
  updateQrDisplay(initialTarget);

  if (targetSelect) {
    targetSelect.addEventListener('change', () => {
      updateQrDisplay(targetSelect.value);
    });
  }

  if (btnDownload) {
    btnDownload.addEventListener('click', () => {
      if (isFallbackActive || !currentAsset) {
        if (typeof showToast === 'function') {
          showToast('Gambar QR bab ini belum tersedia untuk diunduh.');
        }
        return;
      }
      downloadQrImageAsset(currentAsset.imagePath, currentAsset.downloadName);
      if (typeof showToast === 'function') {
        showToast(`Mengunduh ${currentAsset.downloadName}...`);
      }
    });
  }

  if (btnCopyUrl && urlInput) {
    btnCopyUrl.addEventListener('click', () => {
      const textToCopy = urlInput.value;
      if (!textToCopy) return;

      const onCopySuccess = () => {
        const originalText = btnCopyUrl.textContent;
        btnCopyUrl.textContent = '✓ Disalin!';
        if (typeof showToast === 'function') {
          showToast('Tautan publik bab aktif berhasil disalin!');
        }
        setTimeout(() => {
          btnCopyUrl.textContent = originalText;
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(onCopySuccess).catch(() => {
          urlInput.select();
          document.execCommand('copy');
          onCopySuccess();
        });
      } else {
        urlInput.select();
        document.execCommand('copy');
        onCopySuccess();
      }
    });
  }

  // Simulasi Pemindai / Scanner Cepat + Sinkronisasi QR
  function processScanTarget(targetVal) {
    if (!targetVal) return;
    const cleanId = targetVal.toLowerCase().replace('#', '').trim();
    const targetElement = document.getElementById(cleanId);

    if (targetElement && QR_CHAPTER_ASSETS[cleanId]) {
      updateQrDisplay(cleanId);
      scanFeedback.className = 'budget-alert safe';
      scanFeedback.innerHTML = `✅ <strong>Berhasil Terpindai:</strong> QR diperbarui & melompat ke <strong>${cleanId.toUpperCase()}</strong>...`;
      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    } else {
      scanFeedback.className = 'budget-alert warn';
      scanFeedback.innerHTML = `⚠️ Kode/Bab tidak ditemukan. Coba ketik <code>bab-1</code> s.d. <code>bab-6</code>.`;
    }
  }

  if (btnProcessScan && quickInput) {
    btnProcessScan.addEventListener('click', () => {
      processScanTarget(quickInput.value);
    });
    quickInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        processScanTarget(quickInput.value);
      }
    });
  }

  scanPresetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const bab = btn.getAttribute('data-target-bab');
      if (quickInput) quickInput.value = bab;
      processScanTarget(bab);
    });
  });
}
