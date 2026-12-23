(() => {
  const P = [
      [
        "CETAPHIL",
        "Cetaphil Gentle<br>Skin Cleanser",
        "মুখ ও শরীরের জন্য কোমল cleanser।",
        "#2f4fb0",
        "#0c1440",
        "💧",
        "cetc",
        "assets/images/content/photo-12.webp",
      ],
      [
        "COCOA",
        "Nivea Cocoa<br>Nourish Lotion",
        "শুষ্ক ত্বকের জন্য body lotion।",
        "#9a5a2c",
        "#2c1207",
        "🤎",
        "cocoa",
        "assets/images/content/photo-13.webp",
      ],
      [
        "BLOSSOM",
        "Cherry Blossom<br>Body Lotion",
        "In Your Heart-এর ফুলেল সুবাসের lotion।",
        "#b3285f",
        "#3a071d",
        "🌸",
        "cherry",
        "assets/images/content/photo-14.webp",
      ],
      [
        "SUNSILK",
        "Sunsilk<br>Hair Serum",
        "রুক্ষ চুল মসৃণ রাখতে serum।",
        "#a87a14",
        "#2e1e02",
        "✨",
        "sunsilk",
        "assets/images/content/photo-15.webp",
      ],
    ],
    W = document.getElementById("h3"),
    q = (x) => W.querySelector(x);
  let n = 0,
    timer,
    x0 = null;
  const pos = [
    [6, 14, 42, 0],
    [27, 70, 26, 2],
    [40, 8, 22, 3],
    [62, 76, 48, 1],
    [70, 12, 30, 0],
    [92, 52, 36, 0],
    [14, 86, 30, 1],
    [86, 86, 22, 0],
  ];
  q(".th").innerHTML = P.map(
    (p, k) => `<button data-k="${k}" aria-label="${p[0]}"><img src="${p[7]}" alt=""></button>`,
  ).join("");
  function show(k) {
    n = (k + 4) % 4;
    const [w, t, d, a, b, f, id, img] = P[n];
    W.style.setProperty("--a", a);
    W.style.setProperty("--b", b);
    q(".word").textContent = (w + "   ").repeat(8);
    q("h2").innerHTML = t;
    q(".swt p").textContent = d;
    q(".swt b").textContent = "৳" + D[id].p.toLocaleString("en-US");
    q(".add").dataset.id = id;
    q(".swp img").src = img;
    q(".swp img").alt = D[id].n;
    q(".fl").innerHTML = pos
      .map(
        (v, i) =>
          `<i style="left:${v[0]}%;top:${v[1]}%;font-size:${v[2]}px;filter:blur(${v[3]}px);animation-delay:-${i}s">${f}</i>`,
      )
      .join("");
    [...q(".th").children].forEach((x, i) => x.classList.toggle("on", i == n));
    W.classList.remove("go");
    void W.offsetWidth;
    W.classList.add("go");
  }
  const auto = () => {
    clearInterval(timer);
    timer = setInterval(() => show(n + 1), 4500);
  };
  q(".th").onclick = (e) => {
    const b = e.target.closest("[data-k]");
    if (b) {
      show(+b.dataset.k);
      auto();
    }
  };
  W.onpointerdown = (e) => (x0 = e.target.closest("button") ? null : e.clientX);
  W.onpointerup = (e) => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 50) {
      show(n + (e.clientX < x0 ? 1 : -1));
      auto();
    }
    x0 = null;
  };
  show(0);
  auto();
})();
