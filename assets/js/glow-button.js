(() => {
  const P = 16,
    items = [...document.querySelectorAll(".pb.lg")].map((el, i) => {
      const c = document.createElement("canvas");
      c.setAttribute("aria-hidden", "true");
      el.append(c);
      return { el, c, x: c.getContext("2d"), off: i * 0.31 };
    });
  /* point at distance d along the pill outline */
  const at = (d, w, h) => {
    const r = h / 2,
      s = w - h,
      a = Math.PI * r,
      L = 2 * s + 2 * a;
    d = ((d % L) + L) % L;
    if (d < s) return [r + d, 0];
    d -= s;
    if (d < a) {
      const t = d / r - Math.PI / 2;
      return [w - r + r * Math.cos(t), r + r * Math.sin(t)];
    }
    d -= a;
    if (d < s) return [w - r - d, h];
    d -= s;
    const t = d / r + Math.PI / 2;
    return [r + r * Math.cos(t), r + r * Math.sin(t)];
  };
  function draw(o, now) {
    const ow = o.el.offsetWidth,
      oh = o.el.offsetHeight;
    if (!ow) return;
    const w = ow - 4,
      h = oh - 4;
    const k = window.devicePixelRatio || 1,
      W = Math.round((ow + 2 * P) * k),
      H = Math.round((oh + 2 * P) * k),
      x = o.x;
    if (o.c.width !== W || o.c.height !== H) {
      o.c.width = W;
      o.c.height = H;
    }
    x.setTransform(k, 0, 0, k, 0, 0);
    x.clearRect(0, 0, ow + 2 * P, oh + 2 * P);
    x.translate(P + 2, P + 2);
    const L = 2 * (w - h) + Math.PI * h,
      head = ((now / 4200 + o.off) % 1) * L,
      tail = L * 0.36,
      N = 90;
    x.lineCap = "butt";
    x.shadowColor = "#ffd0e6";
    for (let n = 0; n < N; n++) {
      const f = (n + 1) / N,
        a = at(head - tail * (1 - n / N), w, h),
        b = at(head - tail * (1 - f), w, h);
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(b[0], b[1]);
      x.strokeStyle = "rgba(255,255,255," + f * f * f + ")";
      x.lineWidth = 0.6 + 1.6 * f;
      x.shadowBlur = 8 * f;
      x.stroke();
    }
    x.fillStyle = "#fff";
    for (let n = 1; n < 9; n++) {
      const q = at(head - (tail * n) / 10, w, h),
        tw = Math.abs(Math.sin(now / 190 + n * 2.3));
      x.globalAlpha = tw * (1 - n / 10);
      x.beginPath();
      x.arc(q[0] + Math.sin(n * 7.1) * 4, q[1] + Math.cos(n * 4.7) * 4, 0.9, 0, 7);
      x.fill();
    }
    x.globalAlpha = 1;
    const [px, py] = at(head, w, h),
      s = 1 + 0.14 * Math.sin(now / 130),
      g = x.createRadialGradient(px, py, 0, px, py, 14 * s);
    g.addColorStop(0, "rgba(255,255,255,.95)");
    g.addColorStop(0.25, "rgba(255,220,238,.55)");
    g.addColorStop(1, "rgba(255,120,180,0)");
    x.shadowBlur = 0;
    x.fillStyle = g;
    x.beginPath();
    x.arc(px, py, 14 * s, 0, 7);
    x.fill();
    x.fillStyle = "#fff";
    x.shadowBlur = 10;
    x.beginPath();
    for (let n = 0; n < 8; n++) {
      const rr = (n % 2 ? 2.2 : n % 4 ? 7 : 11) * s,
        t = (n * Math.PI) / 4;
      x[n ? "lineTo" : "moveTo"](px + rr * Math.cos(t), py + rr * Math.sin(t));
    }
    x.fill();
  }
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  (function run(now) {
    items.forEach((o) => draw(o, now));
    if (!still) requestAnimationFrame(run);
  })(0);
})();
