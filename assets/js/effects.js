(() => {
  const sl = [...document.querySelectorAll(".hero .slide")],
    dt = [...document.querySelectorAll(".dots button")];
  const sync = () => sl.forEach((x, k) => x.classList.toggle("on", dt[k].classList.contains("on")));
  dt.forEach((d) => new MutationObserver(sync).observe(d, { attributes: true }));
  sync();
  const o = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.remove("wait");
          o.unobserve(e.target);
        }
      }),
    { threshold: 1 },
  );
  document.querySelectorAll("h2").forEach((h) => {
    h.classList.add("wait");
    o.observe(h);
  });
  const bag = document.getElementById("openbag"),
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest(".add");
      if (!b) return;
      const im = b.closest(".card")?.querySelector("img");
      if (im && !calm) {
        const a = im.getBoundingClientRect(),
          z = bag.getBoundingClientRect(),
          f = im.cloneNode();
        f.className = "fly";
        f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
        document.body.append(f);
        f.animate(
          [
            {},
            {
              translate: `${z.left + z.width / 2 - a.left - a.width / 2}px ${z.top + z.height / 2 - a.top - a.height / 2}px`,
              scale: 0.1,
              opacity: 0.6,
            },
          ],
          { duration: 800, easing: "cubic-bezier(.5,0,.3,1)" },
        ).onfinish = () => f.remove();
      }
      bag.classList.remove("bump");
      void bag.offsetWidth;
      bag.classList.add("bump");
    },
    true,
  );
})();
