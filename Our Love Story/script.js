// File: script.js (Kode yang Diperbaiki dan Diurutkan)

// ==============================================
// 1. FUNGSI UTAMA & DEFINISI AWAL
// ==============================================

// GANTI DENGAN KUNCI RAHASIA ANDA!
const SECRET_KEY = "25-02-24"; 
const startDate = new Date('2024-02-25'); // Tanggal Jadian Anda

// Variabel untuk Magic Button
const messages = [
    "Kamu adalah yang terbaik yang pernah kumiliki. ❤️",
    "Setiap hari bersamamu adalah hadiah. 🎁",
    "Tertawa bersamamu adalah suara favoritku. 😊",
    "Aku tidak sabar untuk masa depan kita! ✨",
    "Terima kasih telah menjadi dirimu apa adanya. 💑"
];
let messageIndex = 0;
const mainTitle = document.querySelector('.title-main');
// Pastikan elemen canvas diambil dan konteks 2D disiapkan
const canvas = document.getElementById('love-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let hearts = [];


// ==============================================
// 2. FUNGSI UTAMA WEBSITE (Didefinisikan di awal)
// ==============================================

// --- LOGIN ---
function checkPassword() {
    const input = document.getElementById('password-input').value;
    const loginPage = document.getElementById('login-page');
    const mainContent = document.getElementById('main-content');
    const message = document.getElementById('login-message');

    if (input === SECRET_KEY) {
        loginPage.classList.add('hidden');
        mainContent.classList.remove('hidden');
        calculateDays(); 
        
        if (ctx) {
             animateLove(); // Mulai animasi love
        }
       
    } else {
        message.textContent = "Kunci rahasia salah, coba lagi! 😉";
        setTimeout(() => {
            message.textContent = "";
        }, 3000);
    }
}


// --- HITUNG HARI ---
function calculateDays() {
    const today = new Date();
    const timeDifference = today.getTime() - startDate.getTime();
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    
    const daysElement = document.getElementById('days-together');
    if (daysElement) {
        daysElement.textContent = days + ' Hari';
    }
}


// --- MAGIC BUTTON ---
function handleMagicButtonClick() {
    const newSubtitle = messages[messageIndex % messages.length];
    document.querySelector('.subtitle').textContent = newSubtitle;
    
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    mainTitle.style.color = randomColor;

    messageIndex++;

    setTimeout(() => {
        document.querySelector('.subtitle').textContent = "Kisah U & I";
        mainTitle.style.color = '#880e4f';
    }, 4000);
}


// --- GALERI MODAL ---
function openModal() {
    const modal = document.getElementById('photo-modal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; 
}

function closeModal() {
    const modal = document.getElementById('photo-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto'; 
}


// ==============================================
// 3. FUNGSI EFEK LOVE BERGERAK (Canvas)
// ==============================================

// Fungsi untuk menggambar bentuk hati
function drawHeart(x, y, size, color) {
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.bezierCurveTo(x + size / 2, y - size / 2, x + size, y, x, y + size);
    ctx.bezierCurveTo(x - size, y, x - size / 2, y - size / 2, x, y + size / 4);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();
}

// Objek Heart
function Heart() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 10;
    this.size = Math.random() * 10 + 5; 
    this.speed = Math.random() * 1 + 0.5; 
    this.opacity = Math.random() * 0.5 + 0.5; 
    this.color = `rgba(255, 120, 150, ${this.opacity})`;
}

Heart.prototype.update = function() {
    this.y -= this.speed;
    if (this.y < -this.size * 2) {
        this.y = canvas.height + this.size * 2;
        this.x = Math.random() * canvas.width;
    }
};

Heart.prototype.draw = function() {
    drawHeart(this.x, this.y, this.size, this.color);
};

// Fungsi Animasi Utama
function animateLove() {
    if (!canvas || !ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < hearts.length; i++) {
        hearts[i].update();
        hearts[i].draw();
    }

    requestAnimationFrame(animateLove);
}


// ==============================================
// 4. INISIALISASI & EVENT LISTENERS
// ==============================================

// Inisialisasi Hearts (Hanya jika canvas ada dan belum diinisialisasi)
if (canvas && hearts.length === 0) {
    for (let i = 0; i < 50; i++) {
        hearts.push(new Heart());
    }
}

// Event Listener untuk Tombol Magic
const magicButton = document.getElementById('magic-button');
if (magicButton) {
    magicButton.addEventListener('click', handleMagicButtonClick);
}

// Event Listener untuk menutup modal dengan klik di luar area
window.onclick = function(event) {
    const modal = document.getElementById('photo-modal');
    if (modal && event.target == modal) {
        closeModal();
    }
}

// Event Listener untuk resize canvas
if (canvas) {
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Menjadikan fungsi dapat diakses secara global (dari atribut onclick di HTML)
window.openModal = openModal;
window.closeModal = closeModal;
window.checkPassword = checkPassword;