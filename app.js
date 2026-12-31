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

document.querySelectorAll("[data-impact]").forEach((el) => {
  const valor = DADOS_SITE.impacto[el.dataset.impact];
  if (valor) el.textContent = valor;
});

document.querySelectorAll('[data-site-link="telefone"]').forEach((el) => {
  el.href = linkTelefone(site);
});
document.querySelectorAll('[data-site-link="email"]').forEach((el) => (el.href = `mailto:${site.email}`));
document.querySelectorAll('[data-site-link="mapa"]').forEach((el) => {
  el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.endereco)}`;
  el.target = "_blank";
  el.rel = "noopener";
});

const unitsList = document.querySelector("#lista-unidades");
const emptyState = document.querySelector("#sem-resultados");

function unitCard(unidade) {
  return `
    <article class="unit-card reveal visible">
      <a class="unit-image" href="./unidade.html?id=${encodeURIComponent(unidade.id)}">
        <img src="${unidade.fotoCapa}" alt="${unidade.nome}" loading="lazy" />
        <span>${unidade.bairro}</span>
      </a>
      <div class="unit-card-body">
        <div><small>Unidade ${unidade.id.split("-")[1]}</small><h3>${unidade.nome}</h3></div>
        <p><span aria-hidden="true">⌖</span> ${unidade.endereco}</p>
        <p><span aria-hidden="true">◷</span> ${unidade.horario}</p>
        <div class="unit-card-actions">
          <a class="button button-small" href="./unidade.html?id=${encodeURIComponent(unidade.id)}">Ver unidade</a>
          <a class="icon-link" href="${linkTelefone(unidade)}" aria-label="Ligar para ${unidade.nome}">☎</a>
        </div>
      </div>
    </article>`;
}

function renderUnits(unidades) {
  unitsList.innerHTML = unidades.map(unitCard).join("");
  emptyState.hidden = unidades.length > 0;
}

renderUnits(DADOS_SITE.unidades);

document.querySelector("#busca-unidade").addEventListener("input", (event) => {
  const termo = event.target.value.trim().toLocaleLowerCase("pt-BR");
  const filtradas = DADOS_SITE.unidades.filter((unidade) =>
    `${unidade.nome} ${unidade.bairro} ${unidade.endereco}`.toLocaleLowerCase("pt-BR").includes(termo),
  );
  renderUnits(filtradas);
});

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Adicione o arquivo ou link real antes de publicar o site.");
  });
});

function showToast(mensagem) {
  const toast = document.querySelector("#toast");
  toast.textContent = mensagem;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3500);
}

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const aberto = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!aberto));
  menu.classList.toggle("open", !aberto);
});
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menu.classList.remove("open");
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((elemento) => observer.observe(elemento));

document.querySelector("#ano-atual").textContent = new Date().getFullYear();

const grupos = DADOS_SITE.remuneracoes || [];
if (grupos.length && document.querySelector("#pagamentos")) {
  const seletor = document.querySelector("#periodo");
  const painel = document.querySelector("#pagamentos");
  const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  grupos.forEach(({ mes, unidade }, indice) => {
    seletor.add(new Option(mes + " — " + unidade, indice));
  });

  function mostrarPagamentos() {
    const grupo = grupos[seletor.selectedIndex];
    painel.querySelector("caption").textContent = grupo.unidade + " • " + grupo.mes;
    const corpo = painel.querySelector("tbody");
    corpo.replaceChildren();
    grupo.pagamentos.forEach(({ cargo, valor }) => {
      const linha = corpo.insertRow();
      const rotulo = document.createElement("th");
      rotulo.scope = "row";
      rotulo.textContent = cargo;
      linha.append(rotulo);
      linha.insertCell().textContent = Number.isFinite(valor) ? reais.format(valor) : "Indisponível";
    });
  }

  seletor.addEventListener("change", mostrarPagamentos);
  mostrarPagamentos();
  document.querySelector("#sem-pagamentos").hidden = true;
  painel.hidden = false;
}
