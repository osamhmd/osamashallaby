const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = [...navLinks.querySelectorAll("a")];

function setMenu(open){
  navLinks.classList.toggle("open", open);
  menuBtn.textContent = open ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
links.forEach(l => l.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && navLinks.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});

if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

  const nav = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  links.forEach(l => { const s = document.querySelector(l.getAttribute("href")); if (s) nav.observe(s); });
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}