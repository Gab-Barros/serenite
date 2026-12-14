const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});

const navLinks = [...menu.querySelectorAll("a[href^='#']")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function markActive() {
  const line = window.scrollY + document.querySelector(".header").offsetHeight + 32;
  let current = null;
  sections.forEach((section) => {
    if (section.offsetTop <= line) current = section;
  });
  navLinks.forEach((link) => {
    const on = current && link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("is-active", on);
    if (on) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menu");
  });
});

markActive();
window.addEventListener("scroll", markActive, { passive: true });

const form = document.querySelector("#agenda-form");
const ok = document.querySelector("#form-ok");
const fallback = document.querySelector("#wa-fallback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const whatsapp = String(data.get("whatsapp") || "").replace(/\D/g, "");
  const interesse = String(data.get("interesse") || "").trim();

  if (nome.length < 2 || whatsapp.length < 10 || !interesse) {
    form.classList.add("invalid");
    return;
  }

  form.classList.remove("invalid");
  const text = [
    "Olá, tudo bem? Eu gostaria de agendar uma avaliação gratuita!",
    `Nome: ${nome}`,
    `WhatsApp: ${whatsapp}`,
    `Interesse: ${interesse}`,
  ].join("\n");
  const url = `https://wa.me/5547991630667?text=${encodeURIComponent(text)}`;
  fallback.href = url;
  form.classList.add("hidden");
  ok.classList.add("show");
  ok.scrollIntoView({ block: "center" });
  window.open(url, "_blank", "noopener");
});
