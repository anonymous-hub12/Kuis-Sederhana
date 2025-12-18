// DATA ANGGOTA KELOMPOK (EDIT DI SINI)
const dataAnggota = [
        { nama: "Hilmy Kandayas", nim: "1603624067" },
        { nama: "Nur Fatihah Sila", nim: "1605624034" },
        { nama: "Cut Rizqina A.S.", nim: "1602624136" },
        { nama: "Zha zha S", nim: "1603624064" },
        { nama: "Ahmad Fairuz", nim: "1602624015" },
        { nama: "Tiara Adelia Putri", nim: "1603624070" }
];

// Fungsi untuk menampilkan list ke HTML
const teamListContainer = document.getElementById('teamList');

function renderTeam() {
    // Kosongkan container dulu
    teamListContainer.innerHTML = '';

    dataAnggota.forEach(anggota => {
        // Buat elemen div untuk setiap anggota
        const item = document.createElement('div');
        item.className = 'member-item';

        // Isi HTML di dalamnya (Nama di kiri, NIM di kanan)
        item.innerHTML = `
            <span class="member-name">${anggota.nama}</span>
            <span class="member-nim">${anggota.nim}</span>
        `;

        // Masukkan ke dalam container
        teamListContainer.appendChild(item);
    });
}

// Jalankan fungsi saat halaman dimuat
renderTeam();