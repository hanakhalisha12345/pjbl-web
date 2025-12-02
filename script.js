// Fungsi ini asumsikan Anda memiliki halaman lain yang ingin ditampilkan menggunakan SPA (opsional)
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
}

// Fungsi ini asumsikan Anda memiliki elemen login dengan id="login" (opsional)
function gotoLogin() {
    showPage("login");
}

// Function untuk menangani klik tombol Jelajahi
function handleJelajahiClick() {
    // BARIS INI YANG SAYA GANTI
    window.location.href = "jelajahi.html"; 
    // Ganti window.location.href = "jelajahi.html"; jika Anda ingin mengarahkan ke file jelajahi.html
}

// Function untuk menangani klik tombol Kuliner (tetap menggunakan alert sesuai instruksi sebelumnya)
function handleKulinerClick() {
    alert("Anda menekan tombol 'Lihat Kuliner'! Akan menampilkan daftar kuliner Solo.");
    // Di aplikasi nyata, Anda bisa melakukan scroll ke bagian kuliner:
    // window.location.href = "#kuliner"; 
}

// Tambahkan event listener saat dokumen sudah siap
document.addEventListener('DOMContentLoaded', (event) => {
    // Ambil elemen tombol berdasarkan ID
    const jelajahiBtn = document.getElementById('jelajahi-btn');
    const kulinerBtn = document.getElementById('kuliner-btn');

    // Pastikan elemen ditemukan sebelum menambahkan listener
    if (jelajahiBtn) {
        jelajahiBtn.addEventListener('click', handleJelajahiClick);
    } else {
        console.error("Tombol 'Jelajahi Sekarang' tidak ditemukan.");
    }
    
    if (kulinerBtn) {
        kulinerBtn.addEventListener('click', handleKulinerClick);
    } else {
        console.error("Tombol 'Lihat Kuliner' tidak ditemukan.");
    }
});
// Ganti dengan kredensial baru Anda
if (username === 'admin' && password === 'rahasia456') { 
    // ... 
} else {
    // ...
}
