// Referências distritais aproximadas, não limites territoriais.
// https://sites.google.com/view/mapadacidade/br/sp/sao-paulo/distritos
const distritos = [
  ["Bela Vista", -23.560855, -46.647578],
  ["Bom Retiro", -23.526068, -46.636811],
  ["Cambuci", -23.564386, -46.616949],
  ["Consolação", -23.548692, -46.660227],
  ["Liberdade", -23.566953, -46.631955],
  ["República", -23.544762, -46.641049],
  ["Santa Cecília", -23.531794, -46.652875],
  ["Sé", -23.547712, -46.631446],
  ["Água Rasa", -23.566837, -46.571879],
  ["Aricanduva", -23.573812, -46.51561],
  ["Artur Alvim", -23.540144, -46.485811],
  ["Belém", -23.537602, -46.594823],
  ["Brás", -23.543746, -46.617467],
  ["Cangaíba", -23.496962, -46.520445],
  ["Carrão", -23.551078, -46.538293],
  ["Cidade Líder", -23.562015, -46.491298],
  ["Cidade Tiradentes", -23.584808, -46.400843],
  ["Ermelino Matarazzo", -23.491245, -46.484525],
  ["Guaianases", -23.556391, -46.406586],
  ["Iguatemi", -23.612766, -46.426674],
  ["Itaim Paulista", -23.503352, -46.386319],
  ["Itaquera", -23.534019, -46.455943],
  ["Jardim Helena", -23.483701, -46.413087],
  ["José Bonifácio", -23.567386, -46.432659],
  ["Mooca", -23.561344, -46.596411],
  ["Pari", -23.527185, -46.61751],
  ["Parque do Carmo", -23.57595, -46.462976],
  ["Penha", -23.523124, -46.529146],
  ["Ponte Rasa", -23.515671, -46.493729],
  ["São Lucas", -23.594683, -46.543576],
  ["São Mateus", -23.600041, -46.481239],
  ["São Miguel", -23.501089, -46.440799],
  ["São Rafael", -23.628211, -46.453949],
  ["Sapopemba", -23.605567, -46.509527],
  ["Tatuapé", -23.538679, -46.567449],
  ["Vila Curuçá", -23.509995, -46.415655],
  ["Vila Formosa", -23.567857, -46.54599],
  ["Vila Jacuí", -23.502622, -46.461561],
  ["Vila Matilde", -23.53936, -46.517874],
  ["Vila Prudente", -23.592552, -46.572783],
  ["Lajeado", -23.533607, -46.408656],
  ["Anhanguera", -23.430878, -46.792948],
  ["Brasilândia", -23.448592, -46.688387],
  ["Cachoeirinha", -23.45442, -46.662088],
  ["Casa Verde", -23.500987, -46.657437],
  ["Freguesia do Ó", -23.486327, -46.697481],
  ["Jaçanã", -23.460125, -46.574901],
  ["Jaraguá", -23.44591, -46.740021],
  ["Limão", -23.497511, -46.676034],
  ["Mandaqui", -23.459469, -46.640854],
  ["Perus", -23.407919, -46.746132],
  ["Pirituba", -23.480851, -46.726277],
  ["Santana", -23.500009, -46.630372],
  ["Tremembé", -23.417152, -46.589329],
  ["Tucuruvi", -23.475675, -46.606063],
  ["Vila Guilherme", -23.509176, -46.605764],
  ["Vila Maria", -23.513034, -46.577781],
  ["Vila Medeiros", -23.488737, -46.577617],
  ["São Domingos", -23.493366, -46.747611],
  ["Alto de Pinheiros", -23.54761, -46.711956],
  ["Barra Funda", -23.521194, -46.674085],
  ["Butantã", -23.570194, -46.726274],
  ["Itaim Bibi", -23.602103, -46.685357],
  ["Jaguara", -23.511032, -46.747133],
  ["Jaguaré", -23.543819, -46.748707],
  ["Jardim Paulista", -23.566513, -46.666757],
  ["Lapa", -23.522634, -46.705974],
  ["Morumbi", -23.596318, -46.70802],
  ["Perdizes", -23.53872, -46.680932],
  ["Pinheiros", -23.566472, -46.688671],
  ["Raposo Tavares", -23.592429, -46.785612],
  ["Rio Pequeno", -23.571387, -46.758871],
  ["Vila Leopoldina", -23.529264, -46.734373],
  ["Vila Sônia", -23.599434, -46.739227],
  ["Campo Belo", -23.628075, -46.66791],
  ["Campo Grande", -23.674623, -46.687512],
  ["Campo Limpo", -23.635855, -46.763499],
  ["Capão Redondo", -23.668771, -46.780509],
  ["Cidade Ademar", -23.673802, -46.656817],
  ["Cidade Dutra", -23.725762, -46.702396],
  ["Cursino", -23.631426, -46.620715],
  ["Grajaú", -23.789644, -46.668724],
  ["Moema", -23.596112, -46.661363],
  ["Ipiranga", -23.591807, -46.602832],
  ["Jabaquara", -23.650567, -46.645913],
  ["Jardim Ângela", -23.716362, -46.768718],
  ["Jardim São Luís", -23.680725, -46.739399],
  ["Marsilac", -23.935308, -46.707873],
  ["Parelheiros", -23.829949, -46.716649],
  ["Pedreira", -23.706747, -46.649816],
  ["Sacomã", -23.630824, -46.598167],
  ["Santo Amaro", -23.642372, -46.701194],
  ["Saúde", -23.614612, -46.641068],
  ["Socorro", -23.685278, -46.713715],
  ["Vila Andrade", -23.626229, -46.728277],
  ["Vila Mariana", -23.586502, -46.6358],
];

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/^jd /, "jardim ").replace(/^vl /, "vila ").replace(/^pq /, "parque ");
}

// Classificação local por vizinho mais próximo em vetores de bigramas.
// Só sugere a correção. A família confirma antes de calcular a distância.
function vetor(s) {
  const letras = " " + s + " ";
  const v = new Map();
  for (let i = 1; i < letras.length; i++) {
    const par = letras.slice(i - 1, i + 1);
    v.set(par, (v.get(par) || 0) + 1);
  }
  const norma = Math.hypot(...v.values());
  for (const [par, n] of v) v.set(par, n / norma);
  return v;
}

const locais = [...DADOS_SITE.unidades.map(u => [u.bairro, ...u.ponto]), ...distritos]
  .map(([nome, lat, lon]) => {
    const chave = normalizar(nome);
    return { nome, chave, ponto: [lat, lon], vetor: vetor(chave) };
  });
const apelidos = new Map([
  ["itaberaba", "vila itaberaba"], ["freguesia", "freguesia do o"],
  ["nossa sra do o", "nossa senhora do o"], ["peri", "jardim peri"],
  ["nova cachoeirinha", "vila nova cachoeirinha"], ["sao miguel paulista", "sao miguel"]
]);

function buscarLocal(entrada) {
  const termo = normalizar(entrada).replace(/ (sao paulo|sp)( sp)?$/, "");
  const exato = locais.find(l => l.chave === (apelidos.get(termo) || termo));
  if (exato) return { local: exato };
  if (termo.length < 4 || termo.length > 55) return {};
  const consulta = vetor(termo);
  let limiar = 0.64, sugestao;
  for (const l of locais) {
    let score = 0;
    for (const [par, peso] of consulta) score += peso * (l.vetor.get(par) || 0);
    if (score > limiar) {
      sugestao = l;
      limiar = score;
    }
  }
  return { sugestao };
}

function distancia([a,b], [c,d]) {
  const rad = Math.PI / 180;
  const h = Math.sin((c-a)*rad/2)**2 +
    Math.cos(a*rad)*Math.cos(c*rad)*Math.sin((d-b)*rad/2)**2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1,h)));
}

function proximas(ponto) {
  return DADOS_SITE.unidades.map(unidade => ({
    unidade, km: distancia(ponto, unidade.ponto)
  })).sort((a,b) => a.km - b.km);
}
