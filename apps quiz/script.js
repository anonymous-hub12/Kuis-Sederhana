// --- script.js ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if(hamburger && navLinks){
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Logika Pindah Halaman
function goQuiz(cat) {
    window.location.href = 'quiz/quiz.html?kategori=' + cat;
    }

        // --- UPDATE BARU: CEK STATUS KUIS ---
        document.addEventListener("DOMContentLoaded", () => {
            // Daftar kategori yang ada
            const categories = ['math', 'renang', 'basket',];

            categories.forEach(cat => {
                // Cek apakah nilai sudah ada di memori HP/Laptop
                if(localStorage.getItem('score_' + cat)) {
                    
                    // Cari tombol yang mengarah ke kategori tersebut
                    // Kita cari berdasarkan isi onclick-nya
                    const btn = document.querySelector(`button[onclick="goQuiz('${cat}')"], a[href*="kategori=${cat}"]`);
                    
                    if(btn) {
                        btn.innerText = "Sudah Dikerjakan"; // Ganti tulisan
                        btn.style.background = "#bdc3c7";   // Ganti warna jadi abu-abu
                        btn.style.cursor = "not-allowed";   // Ganti kursor jadi tanda stop
                        btn.removeAttribute("onclick");     // Hapus fungsi klik (untuk button)
                        btn.removeAttribute("href");        // Hapus link (untuk anchor tag <a>)
                        btn.disabled = true;                // Matikan tombol
                    }
                }
            });
        });