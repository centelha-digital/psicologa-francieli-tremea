// Mensagem que já vai escrita no WhatsApp
const mensagem = "Olá, Francieli. Vi o seu site e gostaria de agendar uma consulta.";
document.querySelectorAll("[data-whats]").forEach((link) => {
  link.href = "https://wa.me/5549999658633?text=" + encodeURIComponent(mensagem);
});

// Menu no celular
const botao = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu");
const fechar = () => {
  menu.classList.remove("aberto");
  botao.setAttribute("aria-expanded", "false");
};
botao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botao.setAttribute("aria-expanded", String(aberto));
});
menu.addEventListener("click", (e) => { if (e.target.closest("a")) fechar(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

// Entrada discreta ao rolar
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("anima");
  const observador = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add("visivel");
        observador.unobserve(item.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".surge").forEach((el) => observador.observe(el));
}
