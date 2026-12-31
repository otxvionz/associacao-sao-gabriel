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
  el.rel = "noopener noreferrer";
});

const unitsList = document.querySelector("#lista-unidades");
const emptyState = document.querySelector("#sem-resultados");


const busca = document.querySelector("#busca-unidade");
const aviso = document.querySelector("#aviso-busca");
const sugerir = document.querySelector("#sugestao");
const gps = document.querySelector("#localizar");
const opcoes = document.querySelector("#bairros");
for (const l of [...locais].sort((a,b) => a.nome.localeCompare(b.nome, "pt-BR"))) {
  opcoes.append(new Option(l.nome, l.nome));
}

let pedido = 0;
function listar(unidades, mensagem = "") {
  aviso.textContent = mensagem;
  unitsList.replaceChildren(...unidades.map(u => cartao(u, "Unidade " + u.id.split("-")[1])));
  emptyState.hidden = unidades.length > 0;
}

function recomendar(ponto, origem) {
  const ordem = proximas(ponto);
  aviso.textContent = origem + " · Mais próxima pela estimativa: " + ordem[0].unidade.nome +
    ". Confira a rota antes de sair.";
  emptyState.hidden = true;
  unitsList.replaceChildren(...ordem.map(({ unidade, km }, i) => {
    const d = km === 0 ? "mesmo ponto de referência" : km < 0.1 ? "menos de 100 m" : km.toFixed(1).replace(".", ",") + " km";
    const card = cartao(unidade, (i === 0 ? "Mais próxima · " : "") + d);
    if (!i) card.classList.add("recomendada");
    return card;
  }));
}

function pesquisar() {
  pedido++;
  gps.disabled = false;
  sugerir.hidden = true;
  const termo = normalizar(busca.value);
  if (!termo) return listar(DADOS_SITE.unidades);
  const { local, sugestao } = buscarLocal(termo);
  if (local) return recomendar(local.ponto, "Referência em " + local.nome);
  const filtradas = DADOS_SITE.unidades.filter(u =>
    normalizar([u.nome, u.bairro, u.endereco].join(" ")).includes(termo));
  if (sugestao && !filtradas.length) {
    sugerir.hidden = false;
    sugerir.textContent = "Você quis dizer " + sugestao.nome + "?";
    sugerir.value = sugestao.nome;
  }
  listar(filtradas, filtradas.length ? "Filtro por texto, sem cálculo de distância." : "Local não identificado.");
}

sugerir.addEventListener("click", () => {
  busca.value = sugerir.value;
  pesquisar();
  busca.focus();
});
busca.addEventListener("input", pesquisar);
document.querySelector("#limpar").addEventListener("click", () => {
  busca.value = "";
  pesquisar();
  busca.focus();
});

gps.addEventListener("click", () => {
  const atual = ++pedido;
  sugerir.hidden = true;
  busca.value = "";
  gps.disabled = true;
  listar(DADOS_SITE.unidades, "Consultando sua localização…");
  function falha() {
    if (atual !== pedido) return;
    gps.disabled = false;
    aviso.textContent = "Localização indisponível. Digite um bairro ou distrito de São Paulo.";
  }
  if (!window.isSecureContext || !navigator.geolocation) return falha();
  try {
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (atual !== pedido) return;
      gps.disabled = false;
      const ponto = [coords.latitude, coords.longitude];
      if (proximas(ponto)[0].km > 80) {
        listar(DADOS_SITE.unidades, "Você parece estar longe das unidades. Busque pelo bairro em São Paulo.");
        return;
      }
      recomendar(ponto, "Sua localização (precisão de cerca de " + Math.ceil(coords.accuracy) + " m)");
    }, falha, { maximumAge: 0, timeout: 10000, enableHighAccuracy: false });
  } catch { falha(); }
});
pesquisar();

const escolhida = DADOS_SITE.unidades.find(u =>
  u.id === new URLSearchParams(location.search).get("unidade"));
if (escolhida) {
  const box = document.querySelector(".enrollment-contact");
  box.querySelector("h3").textContent = escolhida.nome;
  box.querySelector("p").textContent = escolhida.endereco + " · " + escolhida.horario;
  const link = box.querySelector("a");
  link.href = linkTelefone(escolhida);
  link.textContent = "Ligar para a creche · " + escolhida.telefone;
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((elemento) => observer.observe(elemento));
}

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
