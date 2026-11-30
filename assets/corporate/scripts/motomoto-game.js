(function () {
  if (document.getElementById("mm-game-launcher")) return;

  const STORAGE_BEST = "motomoto_oyun_rekor";
  let bestScore = parseInt(localStorage.getItem(STORAGE_BEST) || "0", 10);

  // Stil ekle
  const style = document.createElement("style");
  style.textContent = `
    #mm-game-launcher {
      position: fixed;
      bottom: 18px;
      left: 18px;
      z-index: 9998;
      background: #272626;
      color: #fff;
      border: 2px solid #E84D1C;
      border-radius: 30px;
      padding: 10px 18px;
      font-family: 'Open Sans', Arial, sans-serif;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.35);
      transition: transform 0.2s ease, background 0.2s ease;
    }
    #mm-game-launcher:hover {
      background: #E84D1C;
      transform: translateY(-2px);
    }
    #mm-game-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgba(15, 17, 21, 0.82);
      backdrop-filter: blur(3px);
      align-items: center;
      justify-content: center;
      padding: 15px;
    }
    #mm-game-modal.open { display: flex; }
    .mm-game-box {
      background: #1c1f26;
      color: #fff;
      width: 100%;
      max-width: 400px;
      border-radius: 12px;
      border: 1px solid #323744;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0,0,0,0.6);
      font-family: 'Open Sans', Arial, sans-serif;
    }
    .mm-game-header {
      background: #272626;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #E84D1C;
    }
    .mm-game-header h4 {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.5px;
      color: #fff;
    }
    .mm-game-close {
      background: none;
      border: none;
      color: #bbb;
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
    }
    .mm-game-close:hover { color: #E84D1C; }
    .mm-game-stats {
      display: flex;
      justify-content: space-around;
      background: #14171d;
      padding: 8px 10px;
      font-size: 13px;
      border-bottom: 1px solid #2b303b;
    }
    .mm-game-stats span b { color: #E84D1C; }
    .mm-canvas-wrap {
      position: relative;
      display: flex;
      justify-content: center;
      background: #111318;
    }
    #mm-game-canvas {
      display: block;
      width: 100%;
      max-width: 360px;
      height: 440px;
      cursor: pointer;
    }
    .mm-game-overlay {
      position: absolute;
      inset: 0;
      background: rgba(17, 19, 24, 0.84);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 20px;
    }
    .mm-game-overlay h3 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 700;
      color: #fff;
    }
    .mm-game-overlay p {
      margin: 0 0 16px;
      font-size: 13px;
      color: #cbd5e1;
      line-height: 1.5;
    }
    .mm-game-btn {
      background: #E84D1C;
      color: #fff;
      border: none;
      padding: 10px 24px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.2s;
    }
    .mm-game-btn:hover { background: #d03e10; }
    .mm-game-reward {
      padding: 10px 14px;
      background: #232730;
      font-size: 12px;
      color: #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .mm-copy-code {
      background: #27ae60;
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  // Başlatıcı Buton
  const launcher = document.createElement("button");
  launcher.id = "mm-game-launcher";
  launcher.type = "button";
  launcher.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E84D1C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
      <path d="M15 6h3l2 5.5M5.5 17.5L9 11h5l2.5 6.5M9 11l-1.5-3H5"/>
    </svg>
    <span>Mini Oyun: Kupon Kazan</span>
  `;
  document.body.appendChild(launcher);

  // Oyun Modalı
  const modal = document.createElement("div");
  modal.id = "mm-game-modal";
  modal.innerHTML = `
    <div class="mm-game-box">
      <div class="mm-game-header">
        <h4>MOTOMOTO // OTOBAN SÜRÜŞÜ</h4>
        <button type="button" class="mm-game-close" id="mm-game-close">&times;</button>
      </div>
      <div class="mm-game-stats">
        <span>Skor: <b id="mm-score">0</b></span>
        <span>Rekor: <b id="mm-best">${bestScore}</b></span>
        <span>Hedef: <b>500 Puan</b></span>
      </div>
      <div class="mm-canvas-wrap">
        <canvas id="mm-game-canvas" width="360" height="440"></canvas>
        <div class="mm-game-overlay" id="mm-game-overlay">
          <h3 id="mm-ov-title">Gece Sürüşüne Hazır Mısın?</h3>
          <p id="mm-ov-desc">Araçlardan kaç, kask bonuslarını topla!<br><b>500 Puanda %10</b>, <b>1000 Puanda 500 TL</b> indirim kodu açılır.<br><small>(Kontrol: ← → veya A / D tuşları)</small></p>
          <button type="button" class="mm-game-btn" id="mm-start-btn">SÜRÜŞE BAŞLA</button>
        </div>
      </div>
      <div class="mm-game-reward" id="mm-reward-bar">
        <span>🎁 500 puana ulaş, <b>MOTO10</b> kuponunu aç!</span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const canvas = document.getElementById("mm-game-canvas");
  const ctx = canvas.getContext("2d");
  const overlay = document.getElementById("mm-game-overlay");
  const startBtn = document.getElementById("mm-start-btn");
  const scoreEl = document.getElementById("mm-score");
  const bestEl = document.getElementById("mm-best");
  const rewardBar = document.getElementById("mm-reward-bar");

  const LANES = [75, 180, 285];
  let currentLane = 1;
  let playerX = LANES[1];
  const playerY = 365;
  let score = 0;
  let speed = 4.2;
  let roadOffset = 0;
  let frameCount = 0;
  let obstacles = [];
  let bonuses = [];
  let particles = [];
  let running = false;
  let rafId = null;

  function updateRewardBar(pts) {
    if (pts >= 1000) {
      rewardBar.innerHTML = `<span>🏆 Süper! <b>SURUS500</b> (500 TL İndirim)</span><button type="button" class="mm-copy-code" data-code="SURUS500">Kopyala</button>`;
    } else if (pts >= 500) {
      rewardBar.innerHTML = `<span>🎉 Tebrikler! <b>MOTO10</b> (%10 İndirim)</span><button type="button" class="mm-copy-code" data-code="MOTO10">Kopyala</button>`;
    } else {
      rewardBar.innerHTML = `<span>🎁 500 puana ulaş, <b>MOTO10</b> kuponunu aç!</span>`;
    }
  }

  rewardBar.addEventListener("click", function (e) {
    if (e.target.classList.contains("mm-copy-code")) {
      const code = e.target.getAttribute("data-code");
      if (navigator.clipboard) navigator.clipboard.writeText(code);
      e.target.textContent = "Kopyalandı!";
      setTimeout(() => { e.target.textContent = "Kopyala"; }, 1500);
    }
  });

  function spawnWave() {
    const safeLane = Math.floor(Math.random() * 3);
    const carColors = ["#3b82f6", "#94a3b8", "#eab308", "#10b981"];
    for (let i = 0; i < 3; i++) {
      if (i !== safeLane && Math.random() < 0.72) {
        obstacles.push({
          lane: i,
          x: LANES[i],
          y: -60,
          w: 44,
          h: 74,
          color: carColors[Math.floor(Math.random() * carColors.length)]
        });
      }
    }
    if (Math.random() < 0.65) {
      bonuses.push({
        x: LANES[safeLane],
        y: -55,
        r: 14
      });
    }
  }

  function addParticles(x, y, color) {
    for (let i = 0; i < 12; i++) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 24,
        color
      });
    }
  }

  function drawMoto(x, y) {
    // Far ışığı konisi
    const grad = ctx.createLinearGradient(x, y - 20, x, y - 135);
    grad.addColorStop(0, "rgba(255, 248, 190, 0.38)");
    grad.addColorStop(1, "rgba(255, 248, 190, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x - 6, y - 22);
    ctx.lineTo(x - 36, y - 135);
    ctx.lineTo(x + 36, y - 135);
    ctx.lineTo(x + 6, y - 22);
    ctx.closePath();
    ctx.fill();

    // Tekerlekler
    ctx.fillStyle = "#090a0d";
    ctx.fillRect(x - 5, y - 32, 10, 18);
    ctx.fillRect(x - 6, y + 14, 12, 18);

    // Gövde
    ctx.fillStyle = "#E84D1C";
    ctx.beginPath();
    ctx.roundRect(x - 11, y - 20, 22, 42, 8);
    ctx.fill();

    // Gidon
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 18, y - 10);
    ctx.lineTo(x + 18, y - 10);
    ctx.stroke();

    // Sürücü Kaskı
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y + 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x - 7, y - 5, 14, 5);
  }

  function drawCar(o) {
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.roundRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, 8);
    ctx.fill();

    // Ön ve arka cam
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(o.x - 16, o.y - 16, 32, 14);
    ctx.fillRect(o.x - 15, o.y + 12, 30, 10);

    // Stop lambaları
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(o.x - 18, o.y + o.h / 2 - 4, 10, 4);
    ctx.fillRect(o.x + 8, o.y + o.h / 2 - 4, 10, 4);
  }

  function gameOver() {
    running = false;
    addParticles(playerX, playerY, "#E84D1C");
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(STORAGE_BEST, String(bestScore));
      bestEl.textContent = bestScore;
    }
    document.getElementById("mm-ov-title").textContent = "Kaza Yaptın! Skor: " + score;
    document.getElementById("mm-ov-desc").innerHTML =
      score >= 500
        ? "Harika sürüş! Aşağıdaki indirim kodunu kopyalayıp sepette kullanabilirsin."
        : "500 puana ulaşarak <b>MOTO10</b> indirim kuponunu açabilirsin.";
    startBtn.textContent = "TEKRAR DENE";
    overlay.style.display = "flex";
  }

  function loop() {
    if (!running) return;
    frameCount++;

    // Asfalt zemin
    ctx.fillStyle = "#1e222b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Kenar çizgileri
    ctx.fillStyle = "#E84D1C";
    ctx.fillRect(14, 0, 5, canvas.height);
    ctx.fillRect(canvas.width - 19, 0, 5, canvas.height);

    // Şerit çizgileri
    roadOffset = (roadOffset + speed) % 44;
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 3;
    ctx.setLineDash([22, 22]);
    ctx.lineDashOffset = -roadOffset;
    [127, 233].forEach(lx => {
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx, canvas.height);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Dalga oluşturma
    const spawnInterval = Math.max(42, Math.floor(85 - speed * 4));
    if (frameCount % spawnInterval === 0) spawnWave();

    // Bonus kasklar
    for (let i = bonuses.length - 1; i >= 0; i--) {
      const b = bonuses[i];
      b.y += speed;
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#111";
      ctx.font = "bold 11px Arial";
      ctx.textAlign = "center";
      ctx.fillText("+50", b.x, b.y + 4);

      if (Math.hypot(playerX - b.x, playerY - b.y) < 30) {
        score += 50;
        addParticles(b.x, b.y, "#f59e0b");
        bonuses.splice(i, 1);
        updateRewardBar(score);
      } else if (b.y > canvas.height + 30) {
        bonuses.splice(i, 1);
      }
    }

    // Araç engelleri
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const o = obstacles[i];
      o.y += speed * 1.12;
      drawCar(o);

      if (Math.abs(playerX - o.x) < 28 && Math.abs(playerY - o.y) < 48) {
        gameOver();
        return;
      }
      if (o.y > canvas.height + 60) {
        obstacles.splice(i, 1);
        score += 10;
        updateRewardBar(score);
      }
    }

    // Oyuncu yumuşak şerit geçişi
    playerX += (LANES[currentLane] - playerX) * 0.25;
    drawMoto(playerX, playerY);

    // Efekt parçacıkları
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / 24);
      ctx.fillRect(p.x, p.y, 4, 4);
      ctx.globalAlpha = 1;
      if (p.life <= 0) particles.splice(i, 1);
    }

    speed = Math.min(10.5, 4.2 + score * 0.0025);
    scoreEl.textContent = score;
    rafId = requestAnimationFrame(loop);
  }

  function startGame() {
    currentLane = 1;
    playerX = LANES[1];
    score = 0;
    speed = 4.2;
    frameCount = 0;
    obstacles = [];
    bonuses = [];
    particles = [];
    scoreEl.textContent = "0";
    updateRewardBar(0);
    overlay.style.display = "none";
    running = true;
    if (rafId) cancelAnimationFrame(rafId);
    loop();
  }

  launcher.addEventListener("click", () => {
    modal.classList.add("open");
  });

  document.getElementById("mm-game-close").addEventListener("click", () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    modal.classList.remove("open");
  });

  startBtn.addEventListener("click", startGame);

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open") || !running) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      e.preventDefault();
      if (currentLane > 0) currentLane--;
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      e.preventDefault();
      if (currentLane < 2) currentLane++;
    }
  });

  canvas.addEventListener("click", (e) => {
    if (!running) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width / 2 && currentLane > 0) currentLane--;
    else if (clickX >= rect.width / 2 && currentLane < 2) currentLane++;
  });
})();
