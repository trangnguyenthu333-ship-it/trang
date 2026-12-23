(function () {
  // Mùng 1 Tết Đinh Mùi: 06/02/2027, giờ Việt Nam
  const tet = new Date("2027-02-06T00:00:00+07:00").getTime();
  const el = (id) => document.getElementById(id);
  function tick() {
    const s = Math.max(0, Math.floor((tet - Date.now()) / 1000));
    el("tetD").textContent = Math.floor(s / 86400);
    el("tetH").textContent = String(Math.floor(s / 3600) % 24).padStart(2, "0");
    el("tetM").textContent = String(Math.floor(s / 60) % 60).padStart(2, "0");
    el("tetS").textContent = String(s % 60).padStart(2, "0");
    if (s === 0) el("tetTitle").textContent = "🎉 Chúc mừng năm mới!";
  }
  tick();
  setInterval(tick, 1000);

  for (let i = 0; i < 14; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.setAttribute("aria-hidden", "true");
    p.textContent = i % 2 ? "🌸" : "🌼";
    p.style.left = Math.random() * 95 + "vw";
    p.style.fontSize = 12 + Math.random() * 10 + "px";
    p.style.animationDuration = 9 + Math.random() * 8 + "s";
    p.style.animationDelay = -Math.random() * 15 + "s";
    document.body.appendChild(p);
  }
})();
