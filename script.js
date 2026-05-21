/* CONTROLE DO MENU MOBILE HAMBURGUER */
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  if (window.innerWidth < 768) {
    navLinks.classList.toggle('active');
  }
}

/* FUNDO PARTICULADO INTERATIVO ROXO */
(() => {
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  let W, H, pts = [];
  
  const resize = () => { 
    W = cv.width = window.innerWidth; 
    H = cv.height = window.innerHeight; 
  };
  
  const init = () => {
    const count = window.innerWidth < 768 ? 40 : 95; 
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 1.1, 
      vx: (Math.random() - .5) * .22,
      vy: (Math.random() - .5) * .32,
      a: Math.random() * 0.4 + 0.55
    }));
  };
  
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      
      ctx.beginPath(); 
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139, 92, 246, ${p.a})`; 
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  
  window.addEventListener('resize', () => { resize(); init(); });
  resize(); init(); draw();
})();

/* COMPORTAMENTO DO FORMULÁRIO DE CONTATO */
function hForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = 'Enviado ✓';
  btn.style.background = '#059669';
  setTimeout(() => {
    btn.textContent = 'Enviar Mensagem →';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}