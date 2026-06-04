const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});

let stars = [];
let petals = [];
let butterflies = [];
let meteors = [];
let hearts = [];

class Star {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.alpha = Math.random();
    this.speed = Math.random() * 0.02;
  }

  update() {
    this.alpha += this.speed;
  }

  draw() {
    const glow = Math.sin(this.alpha) * 0.5 + 0.5;

    ctx.save();
    ctx.globalAlpha = glow;
    ctx.fillStyle = "#fff";
    ctx.shadowBlur = 18;
    ctx.shadowColor = "#fff";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class Petal {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.size = Math.random() * 16 + 8;
    this.speedY = Math.random() * 1 + 0.4;
    this.wave = Math.random() * 100;
    this.angle = Math.random() * 6;
  }

  update() {
    this.y += this.speedY;
    this.x += Math.sin(this.wave) * 1.2;
    this.wave += 0.02;
    this.angle += 0.01;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillStyle = "rgba(255,140,210,0.8)";
    ctx.shadowBlur = 18;
    ctx.shadowColor = "#ff69c6";
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size / 2, this.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class Butterfly {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 12 + 8;
    this.angle = Math.random() * 6;
    this.speed = Math.random() * 0.8 + 0.3;
    this.color = Math.random() > 0.5 ? "#ff8ad8" : "#7be7ff";
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.angle += Math.random() * 0.05 - 0.025;

    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);

    ctx.shadowBlur = 25;
    ctx.shadowColor = this.color;
    ctx.fillStyle = this.color;

    const flap = Math.sin(Date.now() * 0.02) * 0.6;

    ctx.beginPath();
    ctx.ellipse(-this.size / 2, 0, this.size / 2, this.size, flap, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(this.size / 2, 0, this.size / 2, this.size, -flap, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

class Meteor {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -100;
    this.length = Math.random() * 140 + 100;
    this.speed = Math.random() * 8 + 8;
    this.life = 100;
  }

  update() {
    this.x -= this.speed;
    this.y += this.speed;
    this.life--;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.life / 100;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.shadowBlur = 25;
    ctx.shadowColor = "#fff";
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + this.length, this.y - this.length);
    ctx.stroke();
    ctx.restore();
  }
}

class Heart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 70;
    this.size = Math.random() * 20 + 10;
    this.speedY = Math.random() * 1.5 + 0.5;
    this.speedX = Math.random() * 1 - 0.5;
    this.alpha = Math.random() * 0.5 + 0.4;
    this.color = Math.random() > 0.5 ? "#ff69c6" : "#ffb3e6";
    this.wave = Math.random() * 100;
    this.angle = Math.random() * Math.PI * 2;
  }

  update() {
    this.y -= this.speedY;
    this.x += Math.sin(this.wave) * 1.2 + this.speedX;
    this.wave += 0.03;
    this.angle += 0.01;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(Math.sin(this.angle) * 0.25);
    ctx.scale(this.size / 22, this.size / 22);
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 30;
    ctx.shadowColor = this.color;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(0, -3, -5, -15, -20, -15);
    ctx.bezierCurveTo(-40, -15, -40, 10, -40, 10);
    ctx.bezierCurveTo(-40, 25, -20, 40, 0, 55);
    ctx.bezierCurveTo(20, 40, 40, 25, 40, 10);
    ctx.bezierCurveTo(40, 10, 40, -15, 20, -15);
    ctx.bezierCurveTo(5, -15, 0, -3, 0, 0);
    ctx.fill();

    ctx.restore();
  }
}

for (let i = 0; i < 220; i++) stars.push(new Star());
for (let i = 0; i < 18; i++) butterflies.push(new Butterfly());

function drawBackground() {
  const gradient = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    100,
    canvas.width / 2,
    canvas.height / 2,
    canvas.width
  );

  gradient.addColorStop(0, "#1a0033");
  gradient.addColorStop(0.5, "#090014");
  gradient.addColorStop(1, "#000");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const aurora = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  aurora.addColorStop(0, "rgba(255,0,150,0.12)");
  aurora.addColorStop(0.5, "rgba(0,220,255,0.08)");
  aurora.addColorStop(1, "rgba(150,0,255,0.12)");

  ctx.fillStyle = aurora;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawMoon() {
  const x = canvas.width * 0.82;
  const y = canvas.height * 0.18;

  ctx.save();
  ctx.shadowBlur = 80;
  ctx.shadowColor = "#ffc8e8";

  const gradient = ctx.createRadialGradient(x - 20, y - 20, 10, x, y, 70);
  gradient.addColorStop(0, "#fff");
  gradient.addColorStop(1, "#ffb3db");

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, 65, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawWater() {
  const y = canvas.height * 0.78;

  const gradient = ctx.createLinearGradient(0, y, 0, canvas.height);
  gradient.addColorStop(0, "rgba(255,120,210,0.08)");
  gradient.addColorStop(1, "rgba(0,0,0,0.55)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, y, canvas.width, canvas.height - y);

  for (let i = 0; i < 25; i++) {
    ctx.beginPath();
    ctx.strokeStyle = `rgba(255,180,230,${Math.random() * 0.15})`;
    ctx.lineWidth = 1;

    const waveY = y + i * 6;
    ctx.moveTo(0, waveY);

    for (let x = 0; x < canvas.width; x += 20) {
      ctx.lineTo(
        x,
        waveY + Math.sin(x * 0.01 + Date.now() * 0.001 + i) * 5
      );
    }

    ctx.stroke();
  }
}

function animate() {
  drawBackground();
  drawMoon();

  stars.forEach(star => {
    star.update();
    star.draw();
  });

  butterflies.forEach(b => {
    b.update();
    b.draw();
  });

  if (Math.random() < 0.05) petals.push(new Petal());

  petals.forEach((p, index) => {
    p.update();
    p.draw();
    if (p.y > canvas.height + 40) petals.splice(index, 1);
  });

  if (Math.random() < 0.01) meteors.push(new Meteor());

  meteors.forEach((m, index) => {
    m.update();
    m.draw();
    if (m.life <= 0) meteors.splice(index, 1);
  });

  if (Math.random() < 0.08) hearts.push(new Heart());

  hearts.forEach((heart, index) => {
    heart.update();
    heart.draw();
    if (heart.y < -120) hearts.splice(index, 1);
  });

  drawWater();

  requestAnimationFrame(animate);
}

animate();