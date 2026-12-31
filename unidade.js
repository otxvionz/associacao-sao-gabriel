const urlAtual = new URL(window.location.href);
const id = (urlAtual.searchParams.get("id") || urlAtual.hash.slice(1)).trim().toLowerCase();
const unidade = DADOS_SITE.unidades.find(item => item.id === id);

if (!unidade) {
  document.querySelector("#conteudo-unidade").hidden = true;
  document.querySelector("#unidade-inexistente").hidden = false;
  document.querySelector("#unit-telefone-float").hidden = true;
} else {
  document.querySelector("#conteudo-unidade").hidden = false;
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
    link.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(unidade.endereco);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  document.querySelector("#unit-email-link").href = `mailto:${unidade.email}`;
  document.querySelector("#unit-matricula").href = `index.html?unidade=${unidade.id}#matricula`;

  const galeria = document.querySelector("#unit-galeria");
  unidade.fotos.forEach((foto, indice) => {
    const botao = elemento("button", "gallery-item");
    botao.type = "button";
    botao.setAttribute("aria-label", "Ampliar foto " + (indice + 1));
    const img = imagemLocal(foto, unidade.nome + " — foto " + (indice + 1));
    botao.append(img);
    galeria.append(botao);
    botao.addEventListener("click", () => {
      const dialog = elemento("dialog", "image-dialog");
      const fechar = elemento("button", "", "×");
      fechar.setAttribute("aria-label", "Fechar");
      fechar.addEventListener("click", () => dialog.close());
      dialog.append(fechar, imagemLocal(img.src, img.alt));
      document.body.append(dialog);
      dialog.addEventListener("close", () => dialog.remove());
      dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
      dialog.showModal();
    });
  });
  const outras = DADOS_SITE.unidades.filter(item => item !== unidade).slice(0, 3);
  document.querySelector("#outras-unidades").replaceChildren(...outras.map(u => cartao(u, "Conheça também")));
}
