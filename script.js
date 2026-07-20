// Memastikan script berjalan setelah seluruh dokumen HTML dimuat sempurna
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Inisialisasi Animate On Scroll (AOS)
    AOS.init({
        duration: 800,   // Durasi animasi bawaan (milidetik)
        easing: 'ease-out-cubic', // Jenis transisi gerakan
        once: true,      // Animasi dipicu sekali saja (tidak berulang saat scroll naik)
        offset: 120      // Jarak trigger animasi dari viewport
    });

    // 2. Inisialisasi Efek Mengetik (Typed.js) pada elemen Hero
    if (document.getElementById('typed')) {
        new Typed('#typed', {
            strings: [
                'Web Developer.', 
                'Network Engineer.', 
                'UI/UX Enthusiast.'
            ],
            typeSpeed: 60,    // Kecepatan mengetik
            backSpeed: 40,    // Kecepatan menghapus teks
            backDelay: 1500,  // Waktu tunggu sebelum teks dihapus kembali
            loop: true        // Mengulang animasi ketik selamanya
        });
    }
});