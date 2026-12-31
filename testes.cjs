// Execute com node testes.cjs na raiz do projeto. Sem rede ou dependências.
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const ler = p => fs.readFileSync(p, "utf8");
for (const pagina of ["index.html", "unidade.html"]) {
  const html = ler(pagina);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id), id);
  const scripts = [...html.matchAll(/<script src="([^?"]+)/g)].map(m => ler(m[1])).join("\n");
  new vm.Script(scripts);
  assert(!/innerHTML|document\.write|eval\(/.test(scripts));
  assert(html.includes("script-src 'self'"));
  for (const [,id] of scripts.matchAll(/document\.querySelector\("#([\w-]+)"\)/g))
    assert(ids.includes(id), id);
}
const {unidades, locais, buscarLocal, proximas, distancia} = vm.runInNewContext(
  ler("dados.js")+"\n"+ler("localizador.js")+"\n({unidades:DADOS_SITE.unidades, locais, buscarLocal, proximas, distancia})");
assert.equal(unidades.length,7);
assert.equal(locais.length,103);
for (const l of locais) {
  assert.equal(buscarLocal(l.nome).local.nome,l.nome);
  const lista = proximas(l.ponto);
  assert.equal(lista.length,7);
  assert(lista.every(({km},i)=> Number.isFinite(km) && km >= 0 && (!i || km >= lista[i-1].km)));
}
for (const u of unidades) assert.equal(proximas(buscarLocal(u.bairro).local.ponto)[0].unidade.id,u.id);
assert.equal(buscarLocal("jd. peri").local.nome, "Jardim Peri");
assert.equal(buscarLocal("BRASILANDIA").local.nome, "Brasilândia");
assert.equal(buscarLocal("Vila Pitta").sugestao.nome, "Vila Pita");
assert(!buscarLocal("Itupeva").local);
assert(Math.abs(distancia([0,0],[0,1])-111.195)<0.01);
console.log("OK: duas páginas, sete unidades, 103 referências, ordenação e sugestões.");
