// ========== GLOBAL VARIABLES ==========
let yesClickCount = 0;
const maxClickCount = 5;

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    initializeWelcomeScreen();
    initializePage1();
    initializePage2();
    initializePage3();
    initializePage4();
});

// ========== WELCOME SCREEN ==========
function initializeWelcomeScreen() {
    const welcomeScreen = document.getElementById('welcome-screen');
    if (!welcomeScreen) return;

    const answerInput = document.getElementById('answer-input');
    const answerBtn = document.getElementById('answer-btn');
    const feedback = document.getElementById('answer-feedback');

    // Jawaban yang benar (bisa diubah sesuai keinginan)
    const correctAnswer = "19 mei 2025";

    answerBtn.addEventListener('click', function() {
        const userAnswer = answerInput.value.trim().toLowerCase();
        
        if (userAnswer === correctAnswer) {
            feedback.textContent = "Yeayy jawabannya benar! ternyata kamu masih ingat ya...";
            feedback.style.color = "#4CAF50";
            
            // Animasi love sebelum pindah halaman
            createLoveAnimation(answerBtn);
            
            setTimeout(() => {
                welcomeScreen.classList.remove('active');
                const page1 = document.getElementById('page1');
                if(page1) page1.classList.add('active');
            }, 1500);
        } else {
            feedback.textContent = "Hmmm sedih jawabannya salah, yuk coba di ingat lagi!";
            feedback.style.color = "#d6336c";
            
            // Animasi salah
            answerInput.style.animation = 'shake 0.5s';
            setTimeout(() => {
                answerInput.style.animation = '';
            }, 500);
        }
    });

    // Enter key support
    answerInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            answerBtn.click();
        }
    });
}

// ========== PAGE 1 FUNCTIONS ==========
function initializePage1() {
    const page1 = document.getElementById('page1');
    if (!page1) return;

    // Secret message functionality
    const secretBtns = document.querySelectorAll('.secret-btn');
    const secretMessage = document.getElementById('secret-message');
    const secretText = document.getElementById('secret-text');
    const closeSecret = document.getElementById('close-secret');

    secretBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-msg');
            secretText.textContent = message;
            
            // Create love animation
            createLoveAnimation(this);
            
            // Show message after animation
            setTimeout(() => {
                secretMessage.classList.add('show');
            }, 800);
        });
    });

    if(closeSecret){
        closeSecret.addEventListener('click', function() {
            secretMessage.classList.remove('show');
        });
    }

    // Navigation
    const nextPage1Btn = document.getElementById('next-page1');
    if (nextPage1Btn) {
        nextPage1Btn.addEventListener('click', function() {
            createLoveAnimation(this);
            setTimeout(() => {
                window.location.href = 'page2.html';
            }, 1000);
        });
    }

    // Menu functionality
    initializeMenu();
    initializeNavArrows();
}

// ========== PAGE 2 FUNCTIONS ==========
function initializePage2() {
    const page2 = document.getElementById('page2');
    if (!page2) return;

    // Popup functionality
    const popupBtns = document.querySelectorAll('.popup-btn');
    const popupMessage = document.getElementById('popup-message');
    const popupText = document.getElementById('popup-text');
    const closePopup = document.getElementById('close-popup');

    popupBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-msg');
            popupText.textContent = message;
            
            // Create love animation
            createLoveAnimation(this);
            
            // Show message after animation
            setTimeout(() => {
                popupMessage.classList.add('show');
            }, 800);
        });
    });

    if(closePopup){
        closePopup.addEventListener('click', function() {
            popupMessage.classList.remove('show');
        });
    }

    // Navigation
    const prevPage2Btn = document.getElementById('prev-page2');
    const nextPage2Btn = document.getElementById('next-page2');

    if (prevPage2Btn) {
        prevPage2Btn.addEventListener('click', function() {
            createLoveAnimation(this);
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        });
    }

    if (nextPage2Btn) {
        nextPage2Btn.addEventListener('click', function() {
            createLoveAnimation(this);
            setTimeout(() => {
                window.location.href = 'page3.html';
            }, 1000);
        });
    }

    // Menu functionality
    initializeMenu();
    initializeNavArrows();
}

// ========== PAGE 3 FUNCTIONS ==========
function initializePage3() {
    const page3 = document.getElementById('page3');
    if (!page3) return;

    // Shake animation for photos
    const photos = document.querySelectorAll('.photo-frame.shake');
    
    photos.forEach(photo => {
        // Random initial delay for more natural effect
        const randomDelay = Math.random() * 2000;
        
        setTimeout(() => {
            photo.addEventListener('mouseenter', function() {
                this.style.animation = 'shake 0.5s ease-in-out';
            });
            
            photo.addEventListener('mouseleave', function() {
                this.style.animation = '';
            });
            
            // Auto shake every 3-5 seconds
            setInterval(() => {
                if (!photo.matches(':hover')) {
                    photo.style.animation = 'shake 0.3s ease-in-out';
                    setTimeout(() => {
                        photo.style.animation = '';
                    }, 300);
                }
            }, 3000 + Math.random() * 2000);
        }, randomDelay);
    });

    // Navigation
    const prevPage3Btn = document.getElementById('prev-page3');
    const nextPage3Btn = document.getElementById('next-page3');

    if (prevPage3Btn) {
        prevPage3Btn.addEventListener('click', function() {
            createLoveAnimation(this);
            setTimeout(() => {
                window.location.href = 'page2.html';
            }, 1000);
        });
    }

    if (nextPage3Btn) {
        nextPage3Btn.addEventListener('click', function() {

            createLoveAnimation(this);
            setTimeout(() => {
                window.location.href = 'page4.html';
            }, 1000);
        });
    }

    // Menu functionality
    initializeMenu();
    initializeNavArrows();
}

// ========== PAGE 4 FUNCTIONS ==========
function initializePage4() {
    const page4 = document.getElementById('page4');
    if (!page4) return;

    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const yesPopup = document.getElementById('yes-popup');
    const closeYesPopup = document.getElementById('close-yes-popup');
    const initialYesSize = 24; // font size in px

    // Inisialisasi tombol No pada posisi tengah
    if (btnNo) {
        const options = document.querySelector('.options');
        const optionsRect = options.getBoundingClientRect();
        const btnNoWidth = btnNo.offsetWidth;
        const btnNoHeight = btnNo.offsetHeight;
        
        // Posisi awal tombol No di tengah
        const initialLeft = (optionsRect.width - btnNoWidth) / 2;
        const initialTop = (optionsRect.height - btnNoHeight) / 2;
        
        btnNo.style.left = `${initialLeft}px`;
        btnNo.style.top = `${initialTop}px`;
    }

    // Reset ukuran awal tombol Yes
    if(btnYes){
        btnYes.style.fontSize = `${initialYesSize}px`;
    }
    let yesClickCount = 0;

    //Fungsi button yes berkali kali baru muncul video
    /*if(btnYes){
        btnYes.addEventListener('click', function() {
            createLoveAnimation(this);
            yesClickCount++;
            
            // Tombol Yes membesar seiring klik
            const newSize = initialYesSize + (yesClickCount * 20);
            this.style.fontSize = `${newSize}px`;
            this.style.animation = 'growYes 0.3s ease forwards, glowYes 1s infinite';

            if (yesClickCount >= maxClickCount) {
                setTimeout(() => {
                    if(yesPopup) yesPopup.classList.add('show');
                }, 800);
            }
        });
    }*/

    //Fungsi button yes sekali klik langsung muncul video
        if (btnYes) {
    btnYes.addEventListener('click', function() {
        createLoveAnimation(this);
        yesClickCount++;
        
        // Tombol Yes membesar seiring klik
        const newSize = initialYesSize + (yesClickCount * 20);
        this.style.fontSize = `${newSize}px`;
        this.style.animation = 'growYes 0.3s ease forwards, glowYes 1s infinite';

        // ✅ Popup langsung muncul sekali klik
        setTimeout(() => {
            if (yesPopup) yesPopup.classList.add('show');
        }, 800);
    });
}


    if(btnNo){
        btnNo.addEventListener('click', function() {
            // Jangan jalankan jika sedang animasi
            if (btnNo.classList.contains('running')) return;

            btnNo.classList.add('running');
            
            // Animasi tombol No berpindah-pindah
            btnNo.style.animation = 'runAway 1s ease forwards';

            // Pada saat bersamaan, tombol Yes ikut membesar
            if (btnYes) {
                yesClickCount++;
                const newSize = initialYesSize + (yesClickCount * 20);
                btnYes.style.fontSize = `${newSize}px`;
                btnYes.style.animation = 'growYes 0.3s ease forwards, glowYes 1s infinite';
            }

            // Setelah animasi selesai, reset posisi dan kelas
            btnNo.addEventListener('animationend', () => {
                btnNo.style.animation = '';
                btnNo.classList.remove('running');
                
                // Posisi acak baru untuk tombol No
                const options = document.querySelector('.options');
                const optionsRect = options.getBoundingClientRect();
                const btnNoWidth = btnNo.offsetWidth;
                const btnNoHeight = btnNo.offsetHeight;
                
                // Posisi acak dalam container options
                const randomLeft = Math.random() * (optionsRect.width - btnNoWidth);
                const randomTop = Math.random() * (optionsRect.height - btnNoHeight);
                
                btnNo.style.left = `${randomLeft}px`;
                btnNo.style.top = `${randomTop}px`;
            }, { once: true });
        });
    }

    if(closeYesPopup){
        closeYesPopup.addEventListener('click', function() {
            yesPopup.classList.remove('show');

            // ✅ Stop video saat popup ditutup
            const videoEl = yesPopup.querySelector('video');
            if (videoEl) {
                videoEl.pause();
                videoEl.currentTime = 0;
            }
            // Reset ukuran tombol yes
            yesClickCount = 0;
            if(btnYes) {
                btnYes.style.fontSize = `${initialYesSize}px`;
                btnYes.style.animation = '';
            }
        });
    }

    // Navigation
    const prevPage4Btn = document.getElementById('prev-page4');
    if (prevPage4Btn) {
        prevPage4Btn.addEventListener('click', function() {
            createLoveAnimation(this);
            setTimeout(() => {
                window.location.href = 'page3.html';
            }, 1000);
        });
    }

    // Menu functionality
    initializeMenu();
    initializeNavArrows();

    // ✅ Pastikan video tidak mute
    const videoEl = page4.querySelector('video');
    if (videoEl) {
        videoEl.muted = false;
        videoEl.volume = 1.0;
    }

}

// ========== UTILITY FUNCTIONS ==========

// Fungsi untuk toggle tombol panah jadi oval dengan teks
function initializeNavArrows() {
    const arrows = document.querySelectorAll('.nav-arrow');
    
    arrows.forEach(arrow => {
        arrow.addEventListener('click', function() {
            if (!this.classList.contains('active')) {
                this.classList.add('active');
                // Ganti teks sesuai arah tombol
                if (this.id.includes('next')) {
                    this.textContent = "Lanjut Sayang ➜"; 
                } else if (this.id.includes('prev')) {
                    this.textContent = "⬅ Sebelumnya Sayang";
                }
            } else {
                this.classList.remove('active');
                // Balikin ke ikon panah
                this.textContent = this.id.includes('next') ? "›" : "‹";
            }
        });
    });
}

/* InitializeMenu versi lama
function initializeMenu() {
    const menuLinks = document.querySelectorAll('.menu-link');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            
            if (target) {
                createLoveAnimation(this);
                
                // Update active menu item
                menuLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Scroll to target if it's on the same page
                setTimeout(() => {
                    const targetElement = document.getElementById(target);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 500);
            }
        });
    });
}
*/

//InitializeMenu Versi Terbaru
function initializeMenu() {
    const menuLinks = document.querySelectorAll('.menu-link');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = this.getAttribute('data-target');
            
            if (target) {
                e.preventDefault(); // hanya cegah default kalau memang pakai data-target
                createLoveAnimation(this);
                
                // Update active menu item
                menuLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Scroll ke target di halaman yang sama
                setTimeout(() => {
                    const targetElement = document.getElementById(target);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 500);
            } 
            // else: kalau tidak ada data-target → biarkan default jalan (href ke .html)
        });
    });
}

// --- Cek query parameter saat halaman pertama kali dibuka ---
//Berfungsi untuk menu navigasi slide 1, supaya ketika diklik langsung slide 1 tidak ke halaman pembuka
// --- Cek query parameter saat halaman pertama kali dibuka ---
window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const show = params.get("show");

    if (show) {
        // Sembunyikan semua screen
        document.querySelectorAll(".screen").forEach(el => {
            el.classList.remove("active");
            el.style.display = "none";
        });

        // Tampilkan screen sesuai param
        const target = document.getElementById(show);
        if (target) {
            target.classList.add("active");
            target.style.display = "block";
        }
    }
});



function createLoveAnimation(element) {
    const love = document.createElement('div');
    love.innerHTML = '❤️';
    love.style.position = 'absolute';
    love.style.fontSize = '2.5rem';
    love.style.opacity = '1';
    love.style.zIndex = '1000';
    love.style.pointerEvents = 'none';
    love.style.userSelect = 'none';
    love.style.animation = 'loveFloat 1s forwards ease-out';

    // Posisi di tengah elemen
    const rect = element.getBoundingClientRect();
    love.style.left = `${rect.left + rect.width / 2 - 20}px`;
    love.style.top = `${rect.top - 30}px`;

    document.body.appendChild(love);

    // Hapus setelah animasi selesai
    love.addEventListener('animationend', () => {
        if (love.parentNode) love.parentNode.removeChild(love);
    });
}

//Transisi Halus Antar Halaman
function showScreen(targetId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach(screen => {
    if (screen.id === targetId) {
      screen.classList.add("active");
    } else {
      screen.classList.remove("active");
    }
  });
}


// ========== ANIMATION KEYFRAMES ==========
// Tambahkan keyframes ke style jika belum ada
if (!document.querySelector('style#custom-animations')) {
    const style = document.createElement('style');
    style.id = 'custom-animations';
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-10px); }
            40% { transform: translateX(10px); }
            60% { transform: translateX(-10px); }
            80% { transform: translateX(10px); }
        }
        
        @keyframes loveFloat {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-60px) scale(1.8);
            }
        }

        @keyframes runAway {
            0% { transform: translate(0, 0) scale(1) rotate(0deg); }
            25% { transform: translate(100px, -50px) scale(0.8) rotate(15deg); }
            50% { transform: translate(-80px, 60px) scale(0.9) rotate(-10deg); }
            75% { transform: translate(120px, 30px) scale(0.85) rotate(8deg); }
            100% { transform: translate(0, 0) scale(1) rotate(0deg); }
        }

        @keyframes growYes {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1.15); }
        }

        @keyframes glowYes {
            0% { box-shadow: 0 6px 15px rgba(255, 105, 180, 0.6); }
            50% { box-shadow: 0 0 25px rgba(255, 105, 180, 0.9), 0 0 40px rgba(255, 105, 180, 0.6); }
            100% { box-shadow: 0 6px 15px rgba(255, 105, 180, 0.6); }
        }
    `;
    document.head.appendChild(style);
}