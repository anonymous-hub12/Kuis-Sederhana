// --- 1. CEK KATEGORI & LOCK ---
const urlParams = new URLSearchParams(window.location.search);
const activeCategory = urlParams.get('kategori');

// Satpam: Cek apakah sudah dikerjakan?
if (!activeCategory || localStorage.getItem('score_' + activeCategory)) {
    alert("Kuis ini sudah dikerjakan atau tidak ditemukan!");
    window.location.href = '../nilai/nilai.html';
}

// --- 2. DATABASE SOAL ---
const databaseSoal = {
    'math': [
        { q: "5 + 7 = ?", opt: ["10", "11", "12"], a: 2 },
        { q: "12 − 4 = ?", opt: ["6", "8", "9"], a: 1 },
        { q: "6 × 3 = ?", opt: ["18", "16", "20"], a: 0 },
        { q: "20 ÷ 5 = ?", opt: ["3", "4", "5"], a: 1 },
        { q: "Bilangan genap dari pilihan berikut adalah?", opt: ["7", "9", "10"], a: 2 },
        { q: "10 + 15 = ?", opt: ["20", "25", "30"], a: 1 },
        { q: "9 × 2 = ?", opt: ["16", "18", "20"], a: 1 },
        { q: "30 ÷ 3 = ?", opt: ["9", "10", "11"], a: 1 },
        { q: "Hasil dari 14 − 6 adalah?", opt: ["6", "7", "8"], a: 2 },
        { q: "4 × 5 = ?", opt: ["15", "20", "25"], a: 1 }
    ],
    'Basket': [
        { q: "Jumlah pemain basket dalam satu tim di lapangan adalah?", opt: ["4 orang", "5 orang", "6 orang"], a: 1 },
        { q: "Durasi satu babak dalam permainan basket (FIBA) adalah?", opt: ["10 menit", "12 menit", "15 menit"], a: 0 },
        { q: "Istilah memasukkan bola ke ring disebut?", opt: ["Passing", "Shooting", "Dribbling"   ], a: 1 },
        { q: "Gerakan memantulkan bola saat berjalan disebut?", opt: ["Passing", "Dribbling", "Rebound"], a: 1 },
        { q: "Pelanggaran berjalan tanpa dribble disebut?", opt: ["Double dribble", "Traveling", "Blocking"], a: 1 },
        { q: "Jumlah poin untuk tembakan di luar garis tiga angka adalah?", opt: ["1 poin", "2 poin", "3 poin"], a: 2 },
        { q: "Istilah mengambil bola pantul dari ring disebut?", opt: ["Assist", "Rebound", "Steal"], a: 1 },
        { q: "Ukuran tinggi ring basket dari lantai adalah?", opt: ["2,5 meter", "3 meter", "3,05 meter"], a: 2 },
        { q: "Operan dua tangan dari depan dada disebut?", opt: ["Bounce pass", "Chest pass", "Overhead pass"], a: 1 },
        { q: "Pelanggaran karena mendorong lawan disebut?", opt: ["Charging", "Blocking", "Foul"], a: 2 }
    ],
    'Renang': [
        { q: "Gaya renang yang paling cepat adalah?", opt: ["Gaya dada", "Gaya punggung", "Gaya bebas"], a: 2 },
        { q: "Gaya renang yang dilakukan dengan posisi telentang adalah?", opt: ["Gaya dada", "Gaya punggung", "Gaya kupu-kupu"], a: 1 },
        { q: "Alat bantu renang berbentuk papan untuk latihan kaki disebut?", opt: ["Pull buoy", "Papan luncur", "Fin"], a: 1 },
        { q: "Pernapasan pada gaya bebas dilakukan dengan cara?", opt: ["Mengangkat kepala ke depan", "Memutar kepala ke samping", "Menahan napas"], a: 1 },
        { q: "Gaya renang yang menyerupai gerakan katak adalah?", opt: ["Gaya bebas", "Gaya dada", "Gaya punggung"], a: 1 },
        { q: "Gaya renang yang menggunakan dua lengan bergerak bersamaan adalah?", opt: ["Gaya dada", "Gaya kupu-kupu", "Gaya bebas"], a: 1 },
        { q: "Perlombaan renang yang menggunakan empat gaya disebut?", opt: ["Estafet", "Sprint", "Gaya ganti"], a: 2 },
        { q: "Start renang pada gaya bebas dilakukan dari posisi?", opt: ["Dalam air", "Pinggir kolam", "Duduk"], a: 1 },
        { q: "Alat bantu renang yang dijepit di paha untuk melatih lengan disebut?", opt: ["Fin", "Pull buoy", "Papan luncur"], a: 1 },
        { q: "Tujuan utama pemanasan sebelum berenang adalah?", opt: ["Agar cepat lelah", "Mencegah cedera", "Menambah berat badan"], a: 1 }
    ]

};

const questions = databaseSoal[activeCategory] || [];
if(questions.length === 0) { alert("Soal kosong!"); window.location.href = '../index.html'; }

// --- 3. LOGIKA KUIS ---
let currentIdx = 0;
let score = 0;
let selectedOpt = null;
let timeLeft = 300; // 3 Menit

const timerEl = document.getElementById('timer');
const qEl = document.getElementById('question');
const optDiv = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');

const timerInterval = setInterval(() => {
    timeLeft--;
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;
    timerEl.innerText = `${m}:${s<10?'0'+s:s}`;
    if(timeLeft <= 0) finishQuiz();
}, 1000);

function loadQ() {
    const data = questions[currentIdx];
    document.getElementById('current').innerText = currentIdx + 1;
    qEl.innerText = data.q;
    optDiv.innerHTML = '';
    selectedOpt = null;
    nextBtn.disabled = true;

    data.opt.forEach((o, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = o;
        btn.onclick = () => {
            document.querySelectorAll('.option-btn').forEach(b=>b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedOpt = i;
            nextBtn.disabled = false;
        };
        optDiv.appendChild(btn);
    });
}

nextBtn.onclick = () => {
    const poinPerSoal = 100 / questions.length;
    if(selectedOpt === questions[currentIdx].a) score += poinPerSoal;
    currentIdx++;
    if(currentIdx < questions.length) loadQ();
    else finishQuiz();
};

function finishQuiz() {
    clearInterval(timerInterval);
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');
    const finalScore = Math.round(score);
    document.getElementById('final-score').innerText = finalScore;
    
    // Simpan nilai permanen
    localStorage.setItem('score_' + activeCategory, finalScore);
}

loadQ();