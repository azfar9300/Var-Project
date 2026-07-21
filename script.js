
// 1. WAVE CANVAS ANIMATION
// ==========================================================================
(function() {
  const canvas = document.getElementById('waveCanvas');
  const container = document.getElementById('wave-bg');
  if (!canvas || !container) return;

  const ctx = canvas.getContext('2d');

  let width, height;
  let time = 0;
  let particles = [];

  const config = {
    waveCount: 6,
    baseAmplitude: 60,
    baseFrequency: 0.003,
    speed: 0.008,
    lineCount: 40,
    meshDensity: 3,
    particleCount: 60,
    colors: [
      { r: 0, g: 255, b: 80, a: 0.6 },
      { r: 50, g: 255, b: 100, a: 0.5 },
      { r: 0, g: 200, b: 60, a: 0.4 },
      { r: 150, g: 255, b: 50, a: 0.5 },
      { r: 200, g: 255, b: 0, a: 0.4 },
      { r: 0, g: 255, b: 150, a: 0.3 }
    ]
  };

  function resize() {
    width = container.offsetWidth;
    height = container.offsetHeight;
    canvas.width = width;
    canvas.height = height;
    initParticles();
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < config.particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 0.5,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function drawWave(waveIndex, color) {
    const offsetY = height * 0.35 + waveIndex * height * 0.08;
    const amplitude = config.baseAmplitude + waveIndex * 15;
    const frequency = config.baseFrequency + waveIndex * 0.0005;
    const phaseShift = waveIndex * 1.2;

    // Mesh lines
    for (let line = 0; line < config.lineCount; line++) {
      ctx.beginPath();
      const lineOffset = line * config.meshDensity;
      const alpha = color.a * (1 - line / config.lineCount) * 0.5;

      ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
      ctx.lineWidth = 0.5;

      for (let x = 0; x <= width; x += 2) {
        const y1 = Math.sin(x * frequency + time + phaseShift) * amplitude;
        const y2 = Math.sin(x * frequency * 1.5 + time * 0.7 + phaseShift * 2) * amplitude * 0.3;
        const y3 = Math.sin(x * frequency * 0.5 + time * 1.3 + phaseShift * 0.5) * amplitude * 0.2;
        const y = offsetY + y1 + y2 + y3 + lineOffset * 0.5;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Highlight line
    ctx.beginPath();
    ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 15;
    ctx.shadowColor = `rgba(${color.r}, ${color.g}, ${color.b}, 0.5)`;

    for (let x = 0; x <= width; x += 1) {
      const y1 = Math.sin(x * frequency + time + phaseShift) * amplitude;
      const y2 = Math.sin(x * frequency * 1.5 + time * 0.7 + phaseShift * 2) * amplitude * 0.3;
      const y3 = Math.sin(x * frequency * 0.5 + time * 1.3 + phaseShift * 0.5) * amplitude * 0.2;
      const y = offsetY + y1 + y2 + y3;

      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  function drawParticles() {
    particles.forEach(p => {
      p.y += Math.sin(time + p.phase) * p.speed;
      p.x += Math.cos(time * 0.5 + p.phase) * p.speed * 0.5;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      const flicker = Math.sin(time * 3 + p.phase) * 0.3 + 0.7;
      const alpha = p.opacity * flicker;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(100, 255, 100, ${alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(0, 255, 80, ${alpha})`;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  function drawVignette() {
    const gradient = ctx.createRadialGradient(
      width / 2, height / 2, height * 0.2,
      width / 2, height / 2, height * 0.8
    );
    gradient.addColorStop(0, 'rgba(2, 10, 2, 0)');
    gradient.addColorStop(1, 'rgba(2, 10, 2, 0.85)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#020a02';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < config.waveCount; i++) {
      drawWave(i, config.colors[i % config.colors.length]);
    }

    drawParticles();
    drawVignette();

    time += config.speed;
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
})();

// ==========================================================================
// 2. INTERACTION LOGIC (PHOTO SWAP, MENU, SCROLL)
// ==========================================================================

// Hover Photo Swap (Mouse Enter & Leave)
const photoContainer = document.getElementById('photoContainer');
const photo1 = document.getElementById('photo1');
const photo2 = document.getElementById('photo2');

if (photoContainer) {
    // Saat kursor masuk ke area foto
    photoContainer.addEventListener('mouseenter', () => {
        photo1.classList.remove('active');
        photo2.classList.add('active');
    });

    // Saat kursor keluar dari area foto
    photoContainer.addEventListener('mouseleave', () => {
        photo2.classList.remove('active');
        photo1.classList.add('active');
    });
}
// Mobile Hamburger Menu
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-btn').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });
}

// Active Nav Highlight
const sections = document.querySelectorAll('section');
const navBtns = document.querySelectorAll('.nav-btn');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 120)) {
            current = section.getAttribute('id');
        }
    });

    navBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('href') === `#${current}`) {
            btn.classList.add('active');
        }
    });
});

// Dynamic Activity Detail
const galleryItems = document.querySelectorAll('.gallery-item');
const activityTitle = document.getElementById('activityTitle');
const activityDesc = document.getElementById('activityDesc');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // 1. Lepas status 'active' dari semua kartu
        galleryItems.forEach(i => i.classList.remove('active'));

        // 2. Beri status 'active' ke kartu yang baru diklik
        item.classList.add('active');

        // 3. Ambil teks judul dan deskripsi dari atribut data- HTML
        const title = item.getAttribute('data-title');
        const desc = item.getAttribute('data-desc');

        // 4. Perbarui teks di box sebelah kanan
        if (activityTitle && activityDesc) {
            activityTitle.textContent = title;
            activityDesc.textContent = desc;
        }
    });
});

// ==========================================================================
// PRELOADER HIDE LOGIC
// ==========================================================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Beri delay 1.2 detik agar animasi loading sempat tampil mulus
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 2000);
    }
});

// ==========================================================================
// PROJECT CATEGORY FILTER SYSTEM
// ==========================================================================
const tabBtns = document.querySelectorAll('.tab-btn');
const projectCards = document.querySelectorAll('.project-card');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 1. Ubah tombol yang aktif
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // 2. Ambil kategori yang dipilih
        const selectedCategory = btn.getAttribute('data-category');

        // 3. Tampilkan hanya kartu yang kategorinya sesuai
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (cardCategory === selectedCategory) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});