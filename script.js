// Typing Effect Script
const textArray = ["Mahasiswa Sistem Informasi.", "Tech Enthusiast.", "Creative Thinker."];
let textIndex = 0;
let charIndex = 0;
const speed = 100; // typing speed
const eraseSpeed = 50;
const delayBetweenTexts = 2000;
const typedTextSpan = document.getElementById("typed-text");

function type() {
    if (charIndex < textArray[textIndex].length) {
        typedTextSpan.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, speed);
    } else {
        setTimeout(erase, delayBetweenTexts);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, eraseSpeed);
    } else {
        textIndex++;
        if (textIndex >= textArray.length) textIndex = 0;
        setTimeout(type, speed + 500);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    // Initiate typing effect
    setTimeout(type, 1000);

    // Scroll Reveal Animation (Intersection Observer)
    const reveals = document.querySelectorAll(".reveal");
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});

// Preloader Animation Logic
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const bodyLock = document.getElementById('body-lock');
    
    // Memberikan jeda waktu 1.5 detik (1500ms) sebelum preloader hilang
    setTimeout(function() {
        // Menambahkan class untuk menghilangkan preloader
        preloader.classList.add('preloader-hidden');
        
        // Menghilangkan class overflow-hidden agar web bisa di-scroll lagi
        bodyLock.classList.remove('overflow-hidden');
        
        // Memicu ulang animasi scroll reveal agar elemen hero section muncul dengan cantik
        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(reveal => {
            if (reveal.getBoundingClientRect().top < window.innerHeight) {
                reveal.classList.add("active");
            }
        });
    }, 3000); 
});

// === LOGIKA UNTUK SMOOTH SCROLLING MENU NAVIGASI ===
// Memastikan hanya menyeleksi link yang memiliki tanda '#' (hash)
const navLinks = document.querySelectorAll('nav a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Mencegah lompatan langsung bawaan browser
        e.preventDefault();
        
        // Mengambil ID tujuan dari atribut href
        const targetId = this.getAttribute('href').substring(1);
        
        // Jika href hanya berisi "#" (biasanya untuk kembali ke paling atas)
        if (targetId === "") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            return; // Hentikan eksekusi kode di bawahnya
        }

        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            // Menentukan jarak offset agar judul tidak tertutup menu navigasi (100px)
            const headerOffset = 100;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            // Melakukan scroll halus ke posisi yang sudah dihitung
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});