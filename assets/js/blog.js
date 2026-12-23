(() => {
  const A = [
      [
        "Gentle cleanser দিয়ে দিনের শুরু",
        [
          "কুসুম গরম বা স্বাভাবিক পানিতে মুখ ভেজান।",
          "অল্প cleanser নিয়ে হালকা হাতে ৩০-৬০ সেকেন্ড মাখুন।",
          "ধুয়ে নরম তোয়ালে দিয়ে চেপে মুছুন, ঘষবেন না।",
        ],
        ["cosrx", "cetc"],
      ],
      [
        "আপনার প্রতিদিনের Skin Care",
        [
          "Cleanser, তারপর moisturiser: এই দুটো দিয়ে শুরু করুন।",
          "দিনে বাইরে যাওয়ার আগে sunscreen দিন।",
          "নতুন product আগে অল্প জায়গায় লাগিয়ে দেখুন।",
        ],
        ["soft", "cerave"],
      ],
      [
        "শীতের সেরা কালেকশন",
        [
          "গোসলের পরপরই lotion লাগান।",
          "খুব গরম পানি এড়িয়ে চলুন।",
          "ঠোঁট ও কনুইয়ের মতো শুষ্ক জায়গায় বারবার লাগান।",
        ],
        ["cocoa", "heal"],
      ],
      [
        "ছোট্ট সোনামণির কোমল ত্বকের যত্ন",
        [
          "বাচ্চাদের জন্য তৈরি wash ও lotion ব্যবহার করুন।",
          "গোসল অল্প সময়ে সারুন।",
          "Rash বা লালচে ভাব থাকলে ডাক্তার দেখান।",
        ],
        ["avlot", "avwash"],
      ],
    ],
    d = document.getElementById("art");
  const open = (n) => {
    const [t, x, k] = A[n];
    d.innerHTML = `<button class="x" aria-label="Close">✕</button><h2>${t}</h2><ul>${x.map((v) => `<li>${v}</li>`).join("")}</ul><h4>এই যত্নে কাজে লাগবে</h4><div class="grid">${k.map(mini).join("")}</div>`;
    d.showModal();
  };
  document.querySelectorAll("[data-read]").forEach((b) => {
    b.onclick = () => open(b.dataset.read);
    const im = b.closest(".post").querySelector(".im");
    im.style.cursor = "pointer";
    im.onclick = b.onclick;
  });
  d.addEventListener(
    "click",
    (e) => {
      if (e.target === d || e.target.closest(".x")) d.close();
      else if (e.target.closest(".add")) d.close();
    },
    true,
  );
  try {
    Object.entries(JSON.parse(localStorage.getItem("ie-bag")) || {}).forEach(([k, q]) => {
      if (D[k]) cart[k] = q;
    });
    draw();
  } catch (e) {}
  const save = () => {
    try {
      localStorage.setItem("ie-bag", JSON.stringify(cart));
    } catch (e) {}
  };
  new MutationObserver(save).observe(document.getElementById("items"), {
    childList: true,
    subtree: true,
    characterData: true,
  });
})();
