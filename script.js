// Simple page navigation
const pages = [...document.querySelectorAll('.page')];
function showPage(id) {
  pages.forEach(page => page.classList.toggle('active', page.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.getElementById('startBtn').addEventListener('click', () => showPage('page2'));
document.getElementById('nextBtn').addEventListener('click', () => {
  showPage('page3');
  burst(window.innerWidth / 2, window.innerHeight / 2, 130);
});
document.getElementById('replayBtn').addEventListener('click', () => showPage('page1'));

// Lightweight canvas fireworks
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let width, height, particles = [];
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize); resize();

const colors = ['#ff78b7', '#ffd778', '#b58aff', '#ffffff', '#ff9bce'];
function burst(x, y, amount = 65) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 4.1;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 35, maxLife: 90, color,
      radius: 1.3 + Math.random() * 2.2
    });
  }
}
let lastBurst = 0;
function animate(now) {
  ctx.clearRect(0, 0, width, height);
  if (now - lastBurst > 850) {
    burst(40 + Math.random() * (width - 80), 50 + Math.random() * height * .55, 48);
    lastBurst = now;
  }
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .992; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
