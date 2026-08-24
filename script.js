// Nexora — configuración rápida
// Reemplaza el valor de WHATSAPP_NUMBER por tu número con código de país.
// Ejemplo México: "5217221234567"
const WHATSAPP_NUMBER = "PON_TU_NUMERO_AQUI";

const header = document.querySelector(".site-header");
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const leadForm = document.querySelector("#leadForm");
const toast = document.querySelector("#toast");

document.querySelector("#year").textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!open));
  mobileMenu.classList.toggle("open", !open);
});

mobileMenu?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

leadForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(leadForm);
  const name = data.get("name")?.trim();
  const company = data.get("company")?.trim() || "No indicada";
  const goal = data.get("goal")?.trim();
  const message = data.get("message")?.trim();

  const text =
`Hola, Nexora. Quiero solicitar un diagnóstico.

Nombre: ${name}
Empresa: ${company}
Objetivo: ${goal}

Sobre mi negocio:
${message}`;

  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER.includes("PON_TU_NUMERO")) {
    showToast("La página está lista. Solo falta colocar tu número de WhatsApp en script.js.");
    return;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
