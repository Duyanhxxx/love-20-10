const message =
  "Chúc mừng 20/10, em yêu của anh.\n" +
  "Đã 4 năm bên nhau, qua nhiều vui buồn và trưởng thành.\n" +
  "Anh hứa sẽ nỗ lực, thành công để cưới được em.\n" +
  "Cảm ơn em vì luôn bên anh. 💗";

function typeWriter(text, el, speed = 24) {
  let i = 0;
  function step() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(step, speed);
    }
  }
  step();
}

function spawnHearts(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    const size = 12 + Math.random() * 16;
    h.style.width = size + "px";
    h.style.height = size + "px";
    h.style.left = x + (Math.random() * 40 - 20) + "px";
    h.style.top = y + (Math.random() * 20 - 10) + "px";
    const dur = 900 + Math.random() * 900;
    h.style.animationDuration = dur + "ms";
    h.style.background = ["#ff6ea1", "#ff8bb8", "#ffc2d1"][Math.floor(Math.random() * 3)];
    document.body.appendChild(h);
    setTimeout(() => h.remove(), dur + 80);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const tw = document.getElementById("typewriter");
  typeWriter(message, tw);

  const btn = document.getElementById("love-btn");
  const bgm = document.getElementById("bgm");
  if (bgm) bgm.volume = 0.3;

  btn.addEventListener("click", (e) => {
    const rect = e.target.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + window.scrollY);
    if (bgm) bgm.play(); // phát nhạc sau lần bấm đầu (đáp ứng autoplay policy)
  });

  const musicToggle = document.getElementById("music-toggle");
  if (musicToggle && bgm) {
    musicToggle.addEventListener("click", () => {
      if (bgm.paused) {
        bgm.play();
        musicToggle.textContent = "⏸ Tắt nhạc";
      } else {
        bgm.pause();
        musicToggle.textContent = "♫ Nhạc nền";
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target.id === "love-btn" || e.target.id === "music-toggle") return;
    spawnHearts(e.pageX, e.pageY, 10);
  });
});