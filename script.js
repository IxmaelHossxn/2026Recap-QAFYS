const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
}, { passive: true });

const navLinks = nav.querySelectorAll("a[href^='#']:not(.nav-cta)");
const sections = [...navLinks].map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => navObserver.observe(section));

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".gallery-card");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  cards.forEach(card => {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
  });
}));

const modal = document.getElementById("gallery-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalMedia = document.getElementById("modal-media");
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalMedia.innerHTML = "";
}
cards.forEach(card => card.addEventListener("click", () => {
  modalTitle.textContent = card.dataset.title;
  modalDescription.textContent = card.dataset.description;
  modalMedia.innerHTML = "";
  const media = card.dataset.media;
  if (media && /\.(mp4|mov|webm)$/i.test(media)) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.src = media;
    modalMedia.appendChild(video);
  } else if (media && /\.(png|jpe?g|webp|gif)$/i.test(media)) {
    const img = document.createElement("img");
    img.src = media;
    img.alt = card.dataset.title || "QAFYS 2026 photo";
    modalMedia.appendChild(img);
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}));
document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => observer.observe(item));

const bottleCanvas = document.getElementById("bottle-canvas");
const bottleCtx = bottleCanvas.getContext("2d");
const playerScoreEl = document.getElementById("player-score");
const botScoreEl = document.getElementById("bot-score");
const gameStart = document.getElementById("game-start");
if (bottleCanvas) {
  const game = {
    running: false,
    playerScore: 0,
    botScore: 0,
    player: { x: 64, y: 260, width: 28, height: 96, vy: 0 },
    bot: { x: 808, y: 260, width: 28, height: 96, vy: 0 },
    ball: { x: 450, y: 260, radius: 18, vx: 5.2, vy: 3.2 },
    keys: {}
  };

  function resetBall(direction = Math.random() > 0.5 ? 1 : -1) {
    game.ball.x = bottleCanvas.width / 2;
    game.ball.y = bottleCanvas.height / 2;
    game.ball.vx = 5.2 * direction;
    game.ball.vy = (Math.random() * 5 - 2.5);
  }

  function drawPaddle(x, y, height, color) {
    bottleCtx.save();
    bottleCtx.translate(x, y);
    bottleCtx.fillStyle = color;
    bottleCtx.strokeStyle = "#f5f2e9";
    bottleCtx.lineWidth = 3;
    bottleCtx.beginPath();
    bottleCtx.roundRect(-23, -height / 2 + 18, 46, height - 18, 23);
    bottleCtx.fill();
    bottleCtx.stroke();
    bottleCtx.fillStyle = "rgba(201,169,106,.42)";
    bottleCtx.beginPath();
    bottleCtx.arc(0, 0, 11, 0, Math.PI * 2);
    bottleCtx.fill();
    bottleCtx.restore();
  }

  function drawBottleBall(x, y, radius) {
    bottleCtx.save();
    bottleCtx.translate(x, y);
    bottleCtx.rotate(Math.max(-0.65, Math.min(0.65, game.ball.vy * 0.07)));
    bottleCtx.fillStyle = "#f8faf3";
    bottleCtx.strokeStyle = "#d7bf84";
    bottleCtx.lineWidth = 3;
    bottleCtx.beginPath();
    bottleCtx.moveTo(-radius * 0.55, radius);
    bottleCtx.quadraticCurveTo(-radius * 0.82, radius * 0.45, -radius * 0.68, -radius * 0.35);
    bottleCtx.quadraticCurveTo(-radius * 0.58, -radius * 0.8, -radius * 0.38, -radius);
    bottleCtx.lineTo(radius * 0.38, -radius);
    bottleCtx.quadraticCurveTo(radius * 0.58, -radius * 0.8, radius * 0.68, -radius * 0.35);
    bottleCtx.quadraticCurveTo(radius * 0.82, radius * 0.45, radius * 0.55, radius);
    bottleCtx.closePath();
    bottleCtx.fill();
    bottleCtx.stroke();
    bottleCtx.fillStyle = "#315849";
    bottleCtx.fillRect(-radius * 0.42, -radius, radius * 0.84, radius * 0.24);
    bottleCtx.fillStyle = "#c9a96a";
    bottleCtx.beginPath();
    bottleCtx.arc(0, radius * 0.22, radius * 0.18, 0, Math.PI * 2);
    bottleCtx.fill();
    bottleCtx.restore();
  }

  function draw() {
    bottleCtx.clearRect(0, 0, bottleCanvas.width, bottleCanvas.height);
    bottleCtx.fillStyle = "#315849";
    bottleCtx.fillRect(0, 0, bottleCanvas.width, bottleCanvas.height);
    bottleCtx.strokeStyle = "rgba(245,242,233,.32)";
    bottleCtx.lineWidth = 3;
    bottleCtx.beginPath();
    bottleCtx.moveTo(bottleCanvas.width / 2, 0);
    bottleCtx.lineTo(bottleCanvas.width / 2, bottleCanvas.height);
    bottleCtx.stroke();
    bottleCtx.beginPath();
    bottleCtx.arc(bottleCanvas.width / 2, bottleCanvas.height / 2, 74, 0, Math.PI * 2);
    bottleCtx.stroke();
    bottleCtx.strokeRect(0, 155, 92, 210);
    bottleCtx.strokeRect(bottleCanvas.width - 92, 155, 92, 210);

    drawPaddle(game.player.x, game.player.y, game.player.height, "#f5f2e9");
    drawPaddle(game.bot.x, game.bot.y, game.bot.height, "#c9a96a");
    drawBottleBall(game.ball.x, game.ball.y, game.ball.radius);
  }

  function update() {
    if (game.running) {
      if (game.keys.w) game.player.y -= 7;
      if (game.keys.s) game.player.y += 7;
      game.player.y = Math.max(48, Math.min(bottleCanvas.height - 48, game.player.y));

      const botTarget = game.ball.y;
      const botSpeed = 4.1;
      if (game.bot.y < botTarget - 18) game.bot.y += botSpeed;
      if (game.bot.y > botTarget + 18) game.bot.y -= botSpeed;
      game.bot.y = Math.max(48, Math.min(bottleCanvas.height - 48, game.bot.y));

      game.ball.x += game.ball.vx;
      game.ball.y += game.ball.vy;
      if (game.ball.y - game.ball.radius < 0 || game.ball.y + game.ball.radius > bottleCanvas.height) game.ball.vy *= -1;

      [game.player, game.bot].forEach(paddle => {
        if (game.ball.x + game.ball.radius > paddle.x - paddle.width / 2 &&
            game.ball.x - game.ball.radius < paddle.x + paddle.width / 2 &&
            game.ball.y + game.ball.radius > paddle.y - paddle.height / 2 &&
            game.ball.y - game.ball.radius < paddle.y + paddle.height / 2) {
          const toward = paddle === game.player ? 1 : -1;
          game.ball.vx = toward * (Math.abs(game.ball.vx) + 0.25);
          game.ball.vy += (game.ball.y - paddle.y) * 0.055;
        }
      });

      if (game.ball.x < -30) {
        game.botScore++;
        botScoreEl.textContent = game.botScore;
        resetBall(1);
      }
      if (game.ball.x > bottleCanvas.width + 30) {
        game.playerScore++;
        playerScoreEl.textContent = game.playerScore;
        resetBall(-1);
      }
    }
    draw();
    requestAnimationFrame(update);
  }

  bottleCanvas.addEventListener("pointermove", event => {
    const rect = bottleCanvas.getBoundingClientRect();
    game.player.y = (event.clientY - rect.top) * bottleCanvas.height / rect.height;
  });
  window.addEventListener("keydown", event => {
    if (event.key.toLowerCase() === "w") game.keys.w = true;
    if (event.key.toLowerCase() === "s") game.keys.s = true;
  });
  window.addEventListener("keyup", event => {
    if (event.key.toLowerCase() === "w") game.keys.w = false;
    if (event.key.toLowerCase() === "s") game.keys.s = false;
  });
  gameStart.addEventListener("click", () => {
    game.running = !game.running;
    gameStart.textContent = game.running ? "Pause match" : "Resume match";
    if (!game.running) return;
  });
  resetBall();
  update();
}
