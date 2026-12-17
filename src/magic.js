export function setupMagic() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  try {
    localStorage.removeItem("beyneplay.fx");
  } catch {
    /* ignore */
  }

  const canvas = document.createElement("canvas");
  canvas.className = "bg-magic";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d", { alpha: true });
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
  const dust = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let last = 0;
  let raf = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedDust();
  };

  const seedDust = () => {
    dust.length = 0;
    const count = Math.round(Math.min(140, (width * height) / 14000));
    for (let i = 0; i < count; i += 1) {
      dust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.25 + Math.random() * 0.75,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.04 - Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2
      });
    }
  };

  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(32, now - last || 16);
    last = now;
    mouse.x += (mouse.tx - mouse.x) * 0.28;
    mouse.y += (mouse.ty - mouse.y) * 0.28;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    if (mouse.active) {
      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 190);
      glow.addColorStop(0, "rgba(167, 154, 255, 0.16)");
      glow.addColorStop(0.45, "rgba(232, 175, 210, 0.05)");
      glow.addColorStop(1, "rgba(107, 92, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 190, 0, Math.PI * 2);
      ctx.fill();
    }

    const t = last * 0.001;
    dust.forEach((p) => {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (mouse.active && dist < 160) {
        const push = (1 - dist / 160) * 0.55;
        p.vx += (dx / dist) * push;
        p.vy += (dy / dist) * push;
      }
      p.vx += Math.sin(t + p.phase) * 0.004;
      p.vy += Math.cos(t * 0.7 + p.phase) * 0.002;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.x += (p.vx + 0.08 * p.z) * (dt / 16);
      p.y += p.vy * (dt / 16);
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
      ctx.globalAlpha = 0.18 + p.z * 0.55 * twinkle;
      ctx.fillStyle = p.z > 0.7 ? "#f4f0ff" : "#c4b8ff";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.6 + p.z * 2.1, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    mouse.tx = event.clientX;
    mouse.ty = event.clientY;
    mouse.active = true;
  }, { passive: true });
  window.addEventListener("pointerleave", () => {
    mouse.active = false;
  });
  raf = requestAnimationFrame(tick);
}
