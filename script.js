const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector("#lead-form");
const ok = document.querySelector("#form-ok");
const fallback = document.querySelector("#wa-fallback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const whatsapp = String(data.get("whatsapp") || "").replace(/\D/g, "");
  const atuacao = String(data.get("atuacao") || "").trim();
  const interesse = String(data.get("interesse") || "").trim();

  if (nome.length < 2 || whatsapp.length < 10 || atuacao.length < 2 || !interesse) {
    form.classList.add("invalid");
    return;
  }

  form.classList.remove("invalid");
  const text = [
    "Olá! Vi a página da Formação Serenité e quero entrar na lista de interesse.",
    `Nome: ${nome}`,
    `WhatsApp: ${whatsapp}`,
    `Atuação: ${atuacao}`,
    `Interesse: ${interesse}`,
  ].join("\n");

  const url = `https://wa.me/5547991630667?text=${encodeURIComponent(text)}`;
  fallback.href = url;
  form.classList.add("hidden");
  ok.classList.add("show");
  ok.scrollIntoView({ block: "center" });
  window.open(url, "_blank", "noopener");
});
