/* ============================================================
   Presse Café — interactions (démo SteFi Services)
   👉 Numéro WhatsApp/contact : constante WA ci-dessous.
   ============================================================ */

const WA = "5092816929292".slice(0,11); // placeholder ; numéro public affiché : 28 16 9292

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach(e => e.textContent = new Date().getFullYear());

  // Menu mobile
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  if (burger && menu) {
    burger.addEventListener("click", () => { menu.classList.toggle("open"); burger.classList.toggle("open"); });
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.classList.remove("open"); }));
  }

  // Reveal au scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

  // Filtres menu (plats)
  const cats = document.querySelectorAll(".menu-cats button");
  if (cats.length) {
    cats.forEach(btn => btn.addEventListener("click", () => {
      const c = btn.getAttribute("data-c");
      cats.forEach(b => b.classList.toggle("on", b === btn));
      document.querySelectorAll(".dish").forEach(d => {
        d.style.display = (c === "tous" || d.getAttribute("data-c") === c) ? "" : "none";
      });
    }));
  }

  // Formulaires -> WhatsApp
  document.querySelectorAll("form[data-wa]").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(form);
      let lignes = ["Bonjour Presse Café !", ""];
      for (const [k, v] of fd.entries()) if (v && v.toString().trim()) lignes.push(`${k} : ${v}`);
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lignes.join("\n"))}`, "_blank");
    });
  });
});
