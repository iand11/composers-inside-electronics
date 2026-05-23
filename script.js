// Year stamp
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav drawer
(function () {
  const btn = document.querySelector(".nav__menu");
  if (!btn) return;

  const drawer = document.createElement("div");
  drawer.className = "nav__drawer";
  drawer.innerHTML = `
    <a href="#about">About</a>
    <a href="#history">History</a>
    <a href="#people">People</a>
    <a href="#works">Works</a>
    <a href="#activities">Activities</a>
    <a href="#contact">Contact</a>
  `;
  document.body.appendChild(drawer);

  const close = () => {
    drawer.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  };
  btn.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  drawer.addEventListener("click", (e) => {
    if (e.target.tagName === "A") close();
  });
})();

// Scroll reveals
(function () {
  const targets = document.querySelectorAll(
    ".section__head, .prose, .stats, .event, .person, .work, .activity, .contact, .prose__intro"
  );
  targets.forEach((el) => el.setAttribute("data-reveal", ""));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  targets.forEach((el) => io.observe(el));
})();
