const JAAP_MAX = 108;

function showToast(message) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(255,255,255,0.9);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.5);
    border-radius: 10px;
    padding: 15px 20px;
    color: #333;
    font-weight: bold;
    font-size: 16px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.3);
    z-index: 10000;
    transform: translateX(400px);
    animation: slideInOut 3s ease forwards;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInOut {
      0% { transform: translateX(400px); }
      20% { transform: translateX(0); }
      80% { transform: translateX(0); }
      100% { transform: translateX(400px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

function plus() {
    let store = parseInt(document.getElementById("curVal").innerText || 0);
    store += 1;
    document.getElementById("curVal").innerText = store;
    
    const curEl = document.getElementById("curVal");
    curEl.classList.add('flash');
    setTimeout(() => curEl.classList.remove('flash'), 600);
    
    if (store >= JAAP_MAX) {
        document.getElementById("curVal").innerText = 0;
        let store2 = parseInt(document.getElementById("totalVal").innerText || 0) + 1;
        document.getElementById("totalVal").innerText = store2;
        
        const totalEl = document.getElementById("totalVal");
        totalEl.classList.add('flash');
        setTimeout(() => totalEl.classList.remove('flash'), 600);
        
        showToast('🪷 1 माला पूर्ण! राधे कृष्णा! 🙏');
    }
}

function minus(){
    let store = parseInt(document.getElementById("curVal").innerText || 0);
    if(store > 0){
        store -= 1;
        document.getElementById("curVal").innerText = store;
    }
}  

function reset(){
    document.getElementById("curVal").innerText = 0;
}

function totalplus(){
    let store = parseInt(document.getElementById("totalVal").innerText || 0);
    store += 1;
    document.getElementById("totalVal").innerText = store;
}

function totalminus(){
    let store = parseInt(document.getElementById("totalVal").innerText || 0);
    if(store > 0){
        store -= 1;
        document.getElementById("totalVal").innerText = store;
    }
}  

function totalreset(){
    document.getElementById("totalVal").innerText = 0;
}

function toggleMode() {
    document.body.classList.toggle('night-mode');
    const btn = document.querySelector('.mode-toggle');
    btn.textContent = document.body.classList.contains('night-mode') ? '☀️' : '🌙';
}

const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let W, H, frame = 0, lotuses = [];

const LOTUS_PALETTES = [
  {outer:'#ff7eb3',inner:'#ff3d8a',center:'#ffe066',glow:'#ff4fa3'},
  {outer:'#ffb347',inner:'#ff6b1a',center:'#fff066',glow:'#f5c842'},
  {outer:'#b49fff',inner:'#7c4dff',center:'#ffe0ff',glow:'#c084fc'},
];

function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  lotuses = [];
  for(let i=0;i<20;i++) lotuses.push({
    x:Math.random()*W, y:Math.random()*H,
    r:Math.random()*36+14, speed:Math.random()*0.18+0.05,
    alpha:Math.random()*0.38+0.12, ph:Math.random()*Math.PI*2,
    spin:Math.random()*0.006+0.001, angle:Math.random()*Math.PI*2,
    colorIdx:Math.floor(Math.random()*3),
    sway:Math.random()*0.5+0.2, swayOff:Math.random()*Math.PI*2,
  });
}

function drawLotus(x,y,r,angle,alpha,colorIdx){
  const pal = LOTUS_PALETTES[colorIdx];
  ctx.save(); ctx.translate(x,y);
  ctx.save(); ctx.globalAlpha=alpha*0.22;
  const aura=ctx.createRadialGradient(0,0,r*0.3,0,0,r*2.2);
  aura.addColorStop(0,pal.glow+'aa'); aura.addColorStop(1,'transparent');
  ctx.fillStyle=aura; ctx.beginPath(); ctx.arc(0,0,r*2.2,0,Math.PI*2); ctx.fill(); ctx.restore();
  ctx.rotate(angle); ctx.globalAlpha=alpha;
  for(let i=0;i<8;i++){
    ctx.save(); ctx.rotate(Math.PI*2/8*i);
    const pg=ctx.createLinearGradient(0,-r*0.3,0,-r*1.05);
    pg.addColorStop(0,pal.outer+'ee'); pg.addColorStop(1,pal.inner+'77');
    ctx.beginPath(); ctx.ellipse(0,-r*0.66,r*0.22,r*0.48,0,0,Math.PI*2);
    ctx.fillStyle=pg; ctx.shadowBlur=10; ctx.shadowColor=pal.glow; ctx.fill(); ctx.restore();
  }
  ctx.rotate(Math.PI/8);
  for(let i=0;i<8;i++){
    ctx.save(); ctx.rotate(Math.PI*2/8*i);
    const pg2=ctx.createLinearGradient(0,-r*0.15,0,-r*0.7);
    pg2.addColorStop(0,pal.inner+'ff'); pg2.addColorStop(1,pal.outer+'99');
    ctx.beginPath(); ctx.ellipse(0,-r*0.44,r*0.17,r*0.35,0,0,Math.PI*2);
    ctx.fillStyle=pg2; ctx.shadowBlur=8; ctx.shadowColor=pal.glow; ctx.fill(); ctx.restore();
  }
  ctx.rotate(-Math.PI/8);
  const cg=ctx.createRadialGradient(0,0,0,0,0,r*0.22);
  cg.addColorStop(0,pal.center); cg.addColorStop(0.6,pal.outer+'cc'); cg.addColorStop(1,pal.inner+'44');
  ctx.beginPath(); ctx.arc(0,0,r*0.22,0,Math.PI*2);
  ctx.fillStyle=cg; ctx.shadowBlur=16; ctx.shadowColor=pal.center; ctx.fill();
  ctx.restore();
}

function draw(){
  frame++;
  ctx.clearRect(0,0,W,H);
  for(const l of lotuses){
    l.ph+=0.013; l.angle+=l.spin; l.y-=l.speed;
    l.x+=Math.sin(frame*0.009+l.swayOff)*l.sway;
    if(l.y<-80){l.y=H+80; l.x=Math.random()*W;}
    drawLotus(l.x,l.y,l.r,l.angle,l.alpha*(0.65+0.35*Math.sin(l.ph)),l.colorIdx);
  }
  requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
resize(); draw();

