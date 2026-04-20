let isWatered = false;
let flowerBlomed = false;
let isGiftOpened = false;

const skyWeather = document.getElementById('skyWeather');
const sun = document.getElementById('sun');
const cloudMain = document.getElementById('cloudMain');
const seed = document.getElementById('seed');

const stem = document.getElementById('stem');
const leafLeft = document.getElementById('leafLeft');
const leafRight = document.getElementById('leafRight');
const flowers = document.querySelectorAll('.flower-wrapper');
const flowerCheck = document.getElementById('flower0');
const pot = document.getElementById('pot');
const imageDisplay = document.getElementById('imageDisplay');
const petalsContainers = document.querySelectorAll('.petals');

// Tạo 12 cánh hoa phân bố đều cho mỗi bông hoa
petalsContainers.forEach(container => {
    for(let i = 0; i < 12; i++) {
        let petal = document.createElement('div');
        petal.className = 'petal';
        let rotation = i * 30; // 360 / 12
        let delay = (i * 0.05).toFixed(2);
        petal.style.setProperty('--r', `${rotation}deg`);
        petal.style.setProperty('--delay', `${delay}s`);
        container.appendChild(petal);
    }
});

// Hiệu ứng rung pot
function shake(element) {
    const start = Date.now();
    const duration = 400;
    function animate() {
        const progress = (Date.now() - start) / duration;
        if (progress < 1) {
            const displacement = Math.sin(progress * Math.PI * 10) * 4;
            element.style.transform = `translateX(calc(-50% + ${displacement}px))`;
            requestAnimationFrame(animate);
        } else {
            element.style.transform = 'translateX(-50%)';
        }
    }
    animate();
}

skyWeather.addEventListener('click', function(e) {
    e.stopPropagation();
    if (!isWatered) {
        isWatered = true;
        
        skyWeather.classList.add('raining');
        
        // create raindrops
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                let drop = document.createElement('div');
                drop.className = 'raindrop';
                drop.style.left = (Math.random() * 80 + 10) + 'px'; // Random within cloud
                skyWeather.appendChild(drop);
            }, i * 150);
        }
        
        setTimeout(() => {
            shake(pot);
        }, 1400);
        
        setTimeout(() => {
            seed.classList.add('visible', 'growing');
            stem.classList.add('visible');
            leafLeft.classList.add('visible');
            leafRight.classList.add('visible');
        }, 1400);

        setTimeout(() => {
            flowers.forEach(f => f.classList.add('visible'));
        }, 3000); 
    }
});

// Bấm vào bất kỳ bông hoa nào
flowers.forEach(flower => {
    flower.addEventListener('click', function(e) {
        e.stopPropagation();
        // Chỉ nở khi đã hiển thị (dùng classList của chính bông hoa được click thay vì flowerCheck)
        if (!flowerBlomed && flower.classList.contains('visible')) {
            flowerBlomed = true;
            flowers.forEach(f => f.classList.add('blooming'));
        } else if (flowerBlomed && !isGiftOpened) {
            // Nhấp lần 2: Bướm bay, phấn rơi và hiện ảnh
            isGiftOpened = true;
            createButterflies();
            createSparkles();
            
            setTimeout(() => {
                imageDisplay.classList.add('show');
            }, 2500); // Đợi bướm bay 2.5s rồi mới hiện
        }
    });
});

// Hàm tạo bươm bướm
function createButterflies() {
    const container = document.querySelector('.container');
    const rect = container.getBoundingClientRect();
    const startX = rect.width / 2;
    const startY = rect.height - 250;
    
    for(let i=0; i<8; i++) {
        const b = document.createElement('div');
        b.className = 'butterfly';
        b.style.left = startX + 'px';
        b.style.top = startY + 'px';
        
        const wl = document.createElement('div');
        wl.className = 'wing left';
        const wr = document.createElement('div');
        wr.className = 'wing right';
        
        // random colors for wings
        const hue = Math.random() * 360;
        wl.style.background = `linear-gradient(135deg, hsl(${hue}, 100%, 70%), hsl(${hue + 30}, 100%, 80%))`;
        wr.style.background = wl.style.background;
        
        b.appendChild(wl);
        b.appendChild(wr);
        
        const tx = (Math.random() - 0.5) * 500; // random X
        const ty = - (Math.random() * 400 + 150); // move UP
        b.style.setProperty('--tx', `${tx}px`);
        b.style.setProperty('--ty', `${ty}px`);
        
        container.appendChild(b);
        setTimeout(() => b.remove(), 4000);
    }
}

// Hàm tạo hạt phấn vàng (sparkles) rơi
function createSparkles() {
    const container = document.querySelector('.container');
    const rect = container.getBoundingClientRect();
    const startX = rect.width / 2;
    const startY = rect.height - 250;
    
    for(let i=0; i<40; i++) {
        setTimeout(() => {
            const s = document.createElement('div');
            s.className = 'sparkle';
            s.style.left = (startX + (Math.random()-0.5)*150) + 'px';
            s.style.top = startY + 'px';
            container.appendChild(s);
            
            let px = (Math.random()-0.5)*6;
            let py = -Math.random()*15 - 5;
            let opacity = 1;
            
            function animateSparkle() {
                py += 0.4; // gravity
                px += (Math.random()-0.5)*2; // wind
                
                let currentLeft = parseFloat(s.style.left);
                let currentTop = parseFloat(s.style.top);
                
                s.style.left = (currentLeft + px) + 'px';
                s.style.top = (currentTop + py) + 'px';
                
                opacity -= 0.015;
                s.style.opacity = opacity;
                s.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;
                
                if(opacity > 0) {
                    requestAnimationFrame(animateSparkle);
                } else {
                    s.remove();
                }
            }
            animateSparkle();
        }, Math.random() * 1500);
    }
}

function closeImage() {
    imageDisplay.classList.remove('show');
    isGiftOpened = false; // Có thể mở lại nếu click lại hoa!
}

window.addEventListener('click', function(e) {
    if (e.target === imageDisplay) {
        closeImage();
    }
});