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

// Frases em ondas: desenha cada linha sobre um caminho ondulado, do tamanho da tela
const ondas = [...document.querySelectorAll(".onda")];
const SVG = "http://www.w3.org/2000/svg";
const medida = document.createElement("canvas").getContext("2d");

function desenharOndas() {
  ondas.forEach((onda, n) => {
    const caixa = onda.querySelector(".caixa");
    const frase = onda.querySelector(".onda-frase");
    const largura = caixa.clientWidth;
    const corpo = parseFloat(getComputedStyle(frase).fontSize);
    medida.font = `${corpo}px Sacramento`;

    // quebra em linhas de comprimento parecido
    const texto = frase.textContent.trim();
    const maximo = largura * 0.94;
    const total = medida.measureText(texto).width;
    const palavras = texto.split(" ");
    const quebrar = (limite) => palavras.reduce((linhas, palavra) => {
      const atual = linhas[linhas.length - 1];
      const junta = atual ? `${atual} ${palavra}` : palavra;
      if (atual && medida.measureText(junta).width <= limite) linhas[linhas.length - 1] = junta;
      else linhas.push(palavra);
      return linhas;
    }, []);
    // o menor limite que mantém o número de linhas deixa as linhas equilibradas
    const quantas = quebrar(maximo).length;
    let limite = Math.min(total / quantas, maximo);
    while (limite < maximo && quebrar(limite).length > quantas) limite += 4;
    const linhas = quebrar(limite);

    const altura = corpo * 0.28;
    const passo = corpo * 1.35;
    const periodo = Math.min(Math.max(largura / 1.6, 260), 520);
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", `0 0 ${largura} ${linhas.length * passo + altura * 2}`);
    svg.setAttribute("aria-hidden", "true");
    svg.style.fontSize = `${corpo}px`;

    linhas.forEach((linha, i) => {
      const base = altura + corpo + i * passo;
      let d = "";
      for (let x = 0; x <= largura + 8; x += 8) {
        const y = base + altura * Math.sin(((x - largura / 2) / periodo) * 2 * Math.PI);
        d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
      }
      const caminho = document.createElementNS(SVG, "path");
      caminho.setAttribute("d", d);
      caminho.setAttribute("id", `onda-${n}-${i}`);
      caminho.setAttribute("fill", "none");
      const texto = document.createElementNS(SVG, "text");
      const trilho = document.createElementNS(SVG, "textPath");
      trilho.setAttribute("href", `#onda-${n}-${i}`);
      trilho.setAttribute("startOffset", "50%");
      trilho.setAttribute("text-anchor", "middle");
      trilho.textContent = linha;
      texto.append(trilho);
      svg.append(caminho, texto);
    });

    caixa.querySelector("svg")?.remove();
    caixa.append(svg);
    onda.classList.add("desenhada");
  });
}

document.fonts.load('48px Sacramento').then(() => {
  desenharOndas();
  let larguraAnterior = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === larguraAnterior) return;
    larguraAnterior = window.innerWidth;
    desenharOndas();
  });
});
