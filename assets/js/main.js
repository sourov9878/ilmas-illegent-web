const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  cart = {};
let i = 0;
const dots = $$(".dots button");
function go(n) {
  i = (n + 3) % 3;
  $(".track").style.transform = `translateX(-${i * 100}%)`;
  dots.forEach((d, k) => d.classList.toggle("on", k == i));
}
dots.forEach((d, k) => (d.onclick = () => go(k)));
$(".prev").onclick = () => go(i - 1);
$(".next").onclick = () => go(i + 1);
setInterval(() => go(i + 1), 4500);
go(0);
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e, k) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("in"), k * 90);
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.08 },
);
$$(".rv").forEach((e) => io.observe(e));
$$(".reel").forEach(
  (r) =>
    (r.querySelector(".play").onclick = () => {
      const w = r.clientWidth,
        h = r.clientHeight;
      r.innerHTML = `<iframe title="Facebook reel" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(r.dataset.u)}&show_text=false&autoplay=true&width=${w}&height=${h}"></iframe><a href="${r.dataset.u}" target="_blank" rel="noopener" style="position:absolute;top:8px;right:8px;background:#fffd;border-radius:20px;padding:4px 10px;font-size:11px">Facebook ↗</a>`;
    }),
);
function draw() {
  let t = 0,
    c = 0,
    h = "";
  for (const k in cart) {
    const q = cart[k],
      p = D[k];
    t += p.p * q;
    c += q;
    h += `<div class="row"><img src="${p.i}" alt=""><span>${p.n}<br><b>৳${p.p * q}</b></span><button data-m="${k}">−</button>${q}<button data-p="${k}">+</button></div>`;
  }
  $("#items").innerHTML = h || "<p>ব্যাগ খালি</p>";
  $("#total").textContent = "৳" + t;
  $("#count").textContent = c;
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("button,a");
  if (!t) return;
  const d = t.dataset;
  if (d.id) {
    cart[d.id] = (cart[d.id] || 0) + 1;
    draw();
  }
  if (d.p) {
    cart[d.p]++;
    draw();
  }
  if (d.m) {
    if (!--cart[d.m]) delete cart[d.m];
    draw();
  }
  if (t.matches(".x")) t.closest("aside")?.classList.remove("open");
  if ("cat" in d) {
    e.preventDefault();
    $("#menu").classList.remove("open");
    st = { q: "", cat: d.cat, w: false };
    shop();
    toShop();
  }
});
$("#openbag").onclick = () => $("#bag").classList.add("open");
$(".burger").onclick = () => $("#menu").classList.add("open");
$("#order").onsubmit = (e) => {
  e.preventDefault();
  const L = Object.keys(cart).map((k) => `${D[k].n} x ${cart[k]}`);
  if (!L.length) return;
  const f = new FormData(e.target);
  open(
    "https://wa.me/8801742037383?text=" +
      encodeURIComponent(
        `অর্ডার:\n${L.join("\n")}\nমোট: ${$("#total").textContent}\nনাম: ${f.get("n")}\nফোন: ${f.get("t")}\nঠিকানা: ${f.get("a")}`,
      ),
  );
};
function tick() {
  $$(".cd").forEach((c) => {
    let s = Math.max(0, ((new Date(c.dataset.end) - Date.now()) / 1000) | 0);
    c.innerHTML = s
      ? [
          [s / 86400, "দিন"],
          [(s % 86400) / 3600, "ঘণ্টা"],
          [(s % 3600) / 60, "মিনিট"],
          [s % 60, "সেকেন্ড"],
        ]
          .map(([v, l]) => `<i>${String(v | 0).padStart(2, "0")}<em>${l}</em></i>`)
          .join("")
      : "<i>অফার শেষ</i>";
  });
}
tick();
setInterval(tick, 1000);
draw();
$("#see").onclick = (e) => {
  const m = $(".more");
  m.classList.toggle("open");
  m.querySelectorAll(".rv").forEach((x) => x.classList.add("in"));
  e.target.textContent = m.classList.contains("open") ? "See Less" : "See More";
};

const G = {
    "Make UP": ["Eyes", "Face", "Lips", "Nails", "Make UP"],
    "Skin Care": [
      "Cleansing Milk",
      "Essence",
      "Face Cleanser",
      "Facewash",
      "Foam Cleanser",
      "Makeup Remover",
      "Mask",
      "Moisturizer",
      "Anti-Aging Cream",
      "Day Cream",
      "Night Cream",
      "Body Lotion",
      "Pimple Patch",
      "Scrub",
      "Serum",
      "Skin Care Kit",
      "Soap",
      "Sunscreen",
      "Toner",
      "Soothing Gel",
      "Others",
      "Skin Care",
    ],
    "Hair Care": ["Hair Mask", "Hair Oil", "Hair Care"],
    "Personal Care": ["Shower Gel", "Accessories", "Air Freshener", "Personal Care"],
    Fragrance: ["Body Spray", "Men", "Unisex", "Women", "Fragrance"],
    "Mom & Baby": ["Baby Cream", "Baby Oil", "Mom & Baby"],
    Hygiene: ["Feminine Hygiene", "Handwash", "Hygiene"],
  },
  wish = new Set();
let st = { q: "", cat: "", w: false };
const order0 = $$("#all .card");
function shop() {
  const br = $("#brand").value,
    mx = +$("#max").value,
    so = $("#sort").value;
  $("#mx").textContent = "৳" + mx;
  const list = [...order0];
  if (so)
    list.sort(
      (a, b) =>
        (D[a.querySelector(".add").dataset.id].p - D[b.querySelector(".add").dataset.id].p) *
        (so == "lo" ? 1 : -1),
    );
  let n = 0;
  for (const c of list) {
    $("#all").append(c);
    const id = c.querySelector(".add").dataset.id,
      cat = c.dataset.c;
    let ok =
      (!st.q || c.dataset.s.includes(st.q)) &&
      (!br || c.querySelector("small").textContent == br) &&
      D[id].p <= mx &&
      (!$("#con").value || $("#con").value.split(" ").includes(id)) &&
      (!st.w || wish.has(id));
    if (st.cat) {
      const g = G[st.cat];
      ok =
        ok &&
        (g
          ? g.includes(cat)
          : cat == st.cat ||
            (st.cat == "Moisturizer" && cat == "Body Lotion") ||
            (st.cat == "Facewash" && cat == "Face Cleanser"));
    }
    c.style.display = ok ? "" : "none";
    if (ok) {
      n++;
      if (st.cat || st.q || st.w || br) c.classList.add("in");
    }
  }
  $("#none").hidden = n > 0;
  $("#none").textContent = st.w ? "Wishlist খালি" : "এই filter-এ কোনো product নেই";
  $("#found").textContent = n + " products";
  $("#shoptitle").textContent = st.w ? "My Wishlist" : st.cat || "All Products";
}
const toShop = () => $("#shop").scrollIntoView();
["brand", "sort", "max", "con"].forEach((i) => ($("#" + i).oninput = shop));
$("#reset").onclick = () => {
  st = { q: "", cat: "", w: false };
  $("#brand").value = $("#con").value = $("#sort").value = $("#q").value = "";
  $("#max").value = 2000;
  shop();
};
$("#q").oninput = (e) => {
  st.q = e.target.value.trim().toLowerCase();
  st.cat = "";
  st.w = false;
  shop();
  if (st.q) toShop();
};
$("#hw").onclick = () => {
  st = { q: "", cat: "", w: true };
  shop();
  toShop();
};
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-w]");
  if (!t) return;
  const k = t.dataset.w;
  wish.has(k) ? wish.delete(k) : wish.add(k);
  $$(`[data-w="${k}"]`).forEach((x) => x.classList.toggle("on", wish.has(k)));
  $("#wc").textContent = wish.size;
  if (st.w) shop();
});
shop();
const mini = (k) => {
  const p = D[k];
  return `<article class="card"><div class="pic"><img src="${p.i}" alt=""></div><h3>${p.n}</h3><p><b>৳${p.p}</b></p><button class="btn add" data-id="${k}">Add to bag</button></article>`;
};
const Q = [
  ["আপনার ত্বক কেমন?", ["Oily", "Dry", "Combination", "Sensitive"]],
  ["কোন বিষয়ে যত্ন দরকার?", ["ব্রণ", "দাগ", "শুষ্কতা"]],
  ["Routine কখন করবেন?", ["সকাল", "রাত"]],
];
let ans = [];
function quiz() {
  const n = ans.length,
    q = $("#qbody");
  $$(".steps i").forEach((x, k) => x.classList.toggle("on", k <= n));
  if (n < 3) {
    q.innerHTML =
      `<h3>${Q[n][0]}</h3>` + Q[n][1].map((a) => `<button class="chip" data-a="${a}">${a}</button>`).join("");
    return;
  }
  const [skin, need, when] = ans,
    wash = skin == "Oily" ? "cosrx" : "cetc",
    treat = { ব্রণ: "celimax", দাগ: "melano", শুষ্কতা: "skin1004" }[need],
    moist = skin == "Oily" || skin == "Combination" ? "soft" : skin == "Sensitive" ? "cerave" : "cream",
    set = [wash, treat, moist];
  q.innerHTML = `<h3>আপনার ${when}-এর routine</h3><div class="grid">${set.map(mini).join("")}</div><p><button class="btn" id="all3">সবগুলো bag-এ দিন</button> <button class="chip" id="again">আবার শুরু</button></p><p><small style="letter-spacing:0">এটি সাধারণ পরামর্শ, চিকিৎসকের পরামর্শ নয়।${when == "সকাল" ? " দিনে sunscreen ব্যবহার করুন।" : ""}</small></p>`;
  $("#all3").onclick = () => {
    set.forEach((k) => (cart[k] = (cart[k] || 0) + 1));
    draw();
    $("#bag").classList.add("open");
  };
  $("#again").onclick = () => {
    ans = [];
    quiz();
  };
}
$("#qbody").onclick = (e) => {
  const a = e.target.dataset.a;
  if (a) {
    ans.push(a);
    quiz();
  }
};
quiz();
addEventListener(
  "scroll",
  () =>
    ($("#prog").style.transform =
      `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`),
  { passive: true },
);
$("#sub").onsubmit = (e) => {
  e.preventDefault();
  open(
    "https://wa.me/8801742037383?text=" +
      encodeURIComponent("আমার email: " + new FormData(e.target).get("n") + "। অফারের আপডেট পেতে চাই।"),
  );
};

$$("[data-tab]").forEach(
  (t) =>
    (t.onclick = () => {
      $$("[data-tab]").forEach((x) => x.classList.toggle("on", x == t));
      $$(".panel").forEach((p, k) => p.classList.toggle("on", k == t.dataset.tab));
    }),
);
$$('a[href="#quiz"]').forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      $("#quiz").scrollIntoView({ behavior: "smooth" });
    }),
);
$$("[data-br]").forEach(
  (x) =>
    (x.onclick = () => {
      st = { q: "", cat: "", w: false };
      $("#brand").value = x.dataset.br;
      shop();
      toShop();
    }),
);
