const site = DADOS_SITE.associacao;

const urlAtual = new URL(window.location.href);
const idRecebido = urlAtual.searchParams.get("id") || urlAtual.hash.replace(/^#/, "");
const id = decodeURIComponent(idRecebido || "").trim().toLocaleLowerCase("pt-BR");

const unidade = DADOS_SITE.unidades.find(
  (item) => String(item.id).trim().toLocaleLowerCase("pt-BR") === id
);

document.querySelectorAll("[data-site]").forEach((el) => {
  const valor = site[el.dataset.site];
  if (valor) el.textContent = valor;
});

function linkTelefone(registro) {
  const numero = String(registro.telefone || "").replace(/\D/g, "");
  if (!numero) return "";
  if (numero.startsWith("55")) return `tel:+${numero}`;
  if (numero.length === 10 || numero.length === 11) return `tel:+55${numero}`;
  return `tel:+5511${numero}`;
}

document.querySelector("#ano-atual").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const aberto = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!aberto));
  menu.classList.toggle("open", !aberto);
});

if (!unidade) {
  document.querySelector("#conteudo-unidade").hidden = true;
  document.querySelector("#unidade-inexistente").hidden = false;
  document.querySelector("#unit-telefone-float").hidden = true;
} else {
  document.title = `${unidade.nome} | ${site.nomeCurto}`;
  document.querySelector('meta[name="description"]').content = unidade.descricao;
  document.querySelector("#crumb-nome").textContent = unidade.nome;
  document.querySelector("#unit-nome").textContent = unidade.nome;
  document.querySelector("#unit-descricao").textContent = unidade.descricao;
  document.querySelector("#unit-capa").src = unidade.fotoCapa;
  document.querySelector("#unit-capa").alt = `Fachada ou espaço da ${unidade.nome}`;
  document.querySelector("#unit-endereco").textContent = unidade.endereco;
  document.querySelector("#unit-horario").textContent = unidade.horario;
  document.querySelector("#unit-faixa").textContent = unidade.faixaEtaria;
  document.querySelector("#unit-vagas").textContent = unidade.vagas;
  document.querySelector("#unit-telefone").textContent = unidade.telefone;
  document.querySelector("#unit-email").textContent = unidade.email;

  ["#unit-telefone-top", "#unit-telefone-link", "#unit-telefone-float"].forEach((seletor) => {
    const link = document.querySelector(seletor);
    link.href = linkTelefone(unidade);
  });
  ["#unit-mapa-top", "#unit-mapa"].forEach((seletor) => {
    const link = document.querySelector(seletor);
    link.href = unidade.mapa;
    link.target = "_blank";
    link.rel = "noopener";
  });
  document.querySelector("#unit-email-link").href = `mailto:${unidade.email}`;
  document.querySelector("#unit-matricula").href = `index.html?unidade=${unidade.id}#matricula`;
  document.querySelector("#unit-galeria").innerHTML = unidade.fotos.map((foto, index) =>
    `<button type="button" class="gallery-item" aria-label="Ampliar foto ${index + 1}"><img src="${foto}" alt="Espaço da ${unidade.nome} — foto ${index + 1}" loading="lazy" /></button>`,
  ).join("");

  document.querySelectorAll("#unit-galeria img").forEach((imagem) => {
    imagem.addEventListener("error", () => {
      imagem.src = "assets/creche-placeholder.svg";
    }, { once: true });
  });

  document.querySelectorAll(".gallery-item").forEach((botao) => {
    botao.addEventListener("click", () => {
      const dialog = document.createElement("dialog");
      dialog.className = "image-dialog";
      dialog.innerHTML = `<button aria-label="Fechar">×</button><img src="${botao.querySelector("img").src}" alt="${botao.querySelector("img").alt}" />`;
      document.body.appendChild(dialog);
      dialog.querySelector("button").addEventListener("click", () => dialog.close());
      dialog.addEventListener("close", () => dialog.remove());
      dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
      dialog.showModal();
    });
  });

  const outras = DADOS_SITE.unidades.filter((item) => item.id !== unidade.id).slice(0, 3);
  document.querySelector("#outras-unidades").innerHTML = outras.map((item) => `
    <article class="unit-card">
      <a class="unit-image" href="./unidade.html?id=${encodeURIComponent(item.id)}"><img src="${item.fotoCapa}" alt="${item.nome}" loading="lazy" /><span>${item.bairro}</span></a>
      <div class="unit-card-body"><div><small>Conheça também</small><h3>${item.nome}</h3></div><p><span aria-hidden="true">⌖</span> ${item.endereco}</p><a class="text-link" href="./unidade.html?id=${encodeURIComponent(item.id)}">Ver unidade →</a></div>
    </article>`).join("");
}
