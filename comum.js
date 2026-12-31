const site = DADOS_SITE.associacao;

function linkTelefone(registro) {
  const numero = String(registro.telefone || "").replace(/\D/g, "");
  if (!numero) return "";
  if (numero.startsWith("55")) return `tel:+${numero}`;
  if (numero.length === 10 || numero.length === 11) return `tel:+55${numero}`;
  return `tel:+5511${numero}`;
}

document.querySelectorAll("[data-site]").forEach((el) => {
  const valor = site[el.dataset.site];
  if (valor) el.textContent = valor;
});


function elemento(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto != null) el.textContent = texto;
  return el;
}

function imagemLocal(caminho, alt) {
  const img = elemento("img");
  img.alt = alt;
  img.loading = "lazy";
  img.addEventListener("error", () => { img.src = "assets/creche-placeholder.svg"; }, { once: true });
  img.src = caminho;
  return img;
}

function cartao(u, rotulo) {
  const card = elemento("article", "unit-card");
  const destino = "./unidade.html?id=" + encodeURIComponent(u.id);
  const foto = elemento("a", "unit-image");
  foto.href = destino;
  foto.append(imagemLocal(u.fotoCapa, u.nome), elemento("span", "", u.bairro));
  const corpo = elemento("div", "unit-card-body");
  const titulo = elemento("div");
  titulo.append(elemento("small", "", rotulo), elemento("h3", "", u.nome));
  const acoes = elemento("div", "unit-card-actions");
  const ver = elemento("a", "button button-small", "Ver unidade");
  ver.href = destino;
  ver.setAttribute("aria-label", "Ver unidade " + u.nome);
  const ligar = elemento("a", "icon-link", "☎");
  ligar.href = linkTelefone(u);
  ligar.setAttribute("aria-label", "Ligar para " + u.nome);
  acoes.append(ver, ligar);
  corpo.append(titulo, elemento("p", "", u.endereco), elemento("p", "", u.horario), acoes);
  card.append(foto, corpo);
  return card;
}

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const aberto = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!aberto));
  menuButton.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
  menu.classList.toggle("open", !aberto);
});
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  menu.classList.remove("open");
}));


document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    menuButton.click();
    menuButton.focus();
  }
});
document.querySelector("#ano-atual").textContent = new Date().getFullYear();
