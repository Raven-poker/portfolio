const canvas = document.getElementById("ravens");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

class Raven {
  constructor() { this.reset(true); }

  reset(init = false) {
    this.x = init ? Math.random() * canvas.width : -80;
    this.y = Math.random() * canvas.height * 0.7;
    this.speed = 0.4 + Math.random() * 0.7;
    this.scale = 0.3 + Math.random() * 0.5;
    this.opacity = 0.05 + Math.random() * 0.13;
    this.wingPhase = Math.random() * Math.PI * 2;
    this.wingSpeed = 0.04 + Math.random() * 0.04;
    this.drift = (Math.random() - 0.5) * 0.15;
  }

  update() {
    this.x += this.speed;
    this.y += this.drift;
    this.wingPhase += this.wingSpeed;
    if (this.x > canvas.width + 80) this.reset();
  }

  draw() {
    const s = this.scale;
    const flap = Math.sin(this.wingPhase) * 10 * s;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = "#7f77dd";

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-20 * s, -8 * s + flap, -36 * s, -4 * s + flap, -44 * s, 2 * s);
    ctx.bezierCurveTo(-36 * s, -2 * s, -20 * s, -2 * s, 0, 0);

    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(16 * s, -8 * s + flap, 32 * s, -4 * s + flap, 40 * s, 2 * s);
    ctx.bezierCurveTo(32 * s, -2 * s, 16 * s, -2 * s, 0, 0);

    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-4 * s, 4 * s, -8 * s, 10 * s, -6 * s, 16 * s);
    ctx.bezierCurveTo(-2 * s, 10 * s, 2 * s, 10 * s, 6 * s, 16 * s);
    ctx.bezierCurveTo(8 * s, 10 * s, 4 * s, 4 * s, 0, 0);

    ctx.fill();
    ctx.restore();
  }
}

const ravens = Array.from({ length: 14 }, () => new Raven());

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ravens.forEach(r => { r.update(); r.draw(); });
  requestAnimationFrame(loop);
}
loop();
