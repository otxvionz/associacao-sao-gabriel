/*
 * EDITE ESTE ARQUIVO para trocar as informações do site.
 * Use imagens locais em assets/. Pontos aproximados [latitude, longitude].
 */

const DADOS_SITE = {
  // Use um grupo por mês e unidade, do mais recente ao mais antigo.
  // Inclua somente valores aprovados para divulgação, sem dados pessoais.
  // Formato: { mes: "MM/AAAA", unidade: "CEI ...", pagamentos: [{ cargo: "...", valor: 0.00 }] }
  remuneracoes: [],
  associacao: {
    nome: "Associação São Gabriel",
    nomeCurto: "São Gabriel",
    slogan: "Cuidar, educar e transformar futuros.",
    descricao:
      "Uma organização sem fins lucrativos dedicada à educação infantil, ao acolhimento e ao desenvolvimento integral de crianças.",
    cnpj: "09.359.786/0001-02",
    fundacao: "2007",
    email: "associacaosaogabriel2007@gmail.com",
    telefone: "11 - 4328-1808",
    endereco: "Avenida Itaberaba, 2189 - 2º andar - Itaberaba, São Paulo - SP",
  },

  impacto: {
    criancas: "1.000+",
    unidades: "7",
    colaboradores: "170",
    anos: "19",
  },

  unidades: [
    {
      id: "unidade-1",
      ponto: [-23.46083,-46.69441],
      nome: "CEI Querubim",
      bairro: "Vila Itaberaba",
      endereco: "Rua do Outono, 790 - Vila Itaberaba, São Paulo",
      telefone: "3924-5880",
      email: "ceiquerubim@yahoo.com.br",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Um ambiente acolhedor e seguro, pensado para os primeiros passos da criança na educação infantil.",
      fotoCapa: "assets/fotos/querubim.jpeg",
      fotos: [
        "assets/creche querubim.jpeg",
        "assets/sala querubim.jpeg",
        "assets/parquinho querubim.jpeg",
      ],
    },
    {
      id: "unidade-2",
      ponto: [-23.478592,-46.659298],
      nome: "CEI Querubim 2",
      bairro: "Vila Pita",
      endereco: "Rua Alcatira, 49 - Vila Pita, São Paulo",
      telefone: "3984-9673",
      email: "querubimjoaoroque@yahoo.com.br",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Aprendizagem por meio do brincar, com espaços preparados para estimular autonomia, convivência e criatividade.",   
      fotoCapa: "assets/fotos/querubim2.png",
      fotos: [
        "assets/creche querubim2.jpeg",
        "assets/sala querubim2.jpeg",
        "assets/parquinho querubim2.jpeg",
      ],
    },
    {
      id: "unidade-3",
      ponto: [-23.4984263,-46.6589456],
      nome: "CEI Aneu Garanhani",
      bairro: "Parque Peruche",
      endereco: "Rua Ouro Grosso, 1288 - Parque Peruche, São Paulo",
      telefone: "2579-7304",
      email: "ceianeugaranhani@gmail.com",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Cuidado próximo das famílias e uma proposta pedagógica que respeita o ritmo e a individualidade de cada criança.",
      fotoCapa: "assets/fotos/aneu.png",
      fotos: [
        "assets/creche aneu.jpeg",
        "assets/sala aneu.jpeg",
        "assets/parque aneu.jpeg",
      ],
    },
    {
      id: "unidade-4",
      ponto: [-23.4739202,-46.6533156],
      nome: "CEI Otávio Rodrigues",
      bairro: "Vila Nova Cachoeirinha",
      endereco: "Rua Franklin do Amaral, 1115 - Vila Nova Cachoeirinha, São Paulo",
      telefone: "2232-4985",
      email: "ceiotaviorodrigues@gmail.com",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Equipe multidisciplinar e rotina planejada para promover o desenvolvimento afetivo, motor, social e cognitivo.",
      fotoCapa: "assets/fotos/cei-otavio.png",
      fotos: [
        "assets/creche otavio.png",
        "assets/sala otavio.png",
        "assets/parque otavio.png",
      ],
    },
    {
      id: "unidade-5",
      ponto: [-23.5014815,-46.6995518],
      nome: "CEI Júlia Norberto",
      bairro: "Nossa Senhora do Ó",
      endereco: "Rua Anastácio de Souza Pinto, 75 - Nossa Senhora do Ó, São Paulo",
      telefone: "3931-6711",
      email: "crechejulianorberto@gmail.com",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Uma unidade feita para acolher, proteger e criar experiências significativas durante a primeira infância.",
      fotoCapa: "assets/fotos/julia.png",
      fotos: [
        "assets/creche julia.jpeg",
        "assets/sala julia.jpeg",
        "assets/parquinho julia.jpeg",
      ],
    },
    {
      id: "unidade-6",
      ponto: [-23.4590699,-46.6048554],
      nome: "CEI Professora Tieta",
      bairro: "Jardim Leonor Mendes de Barros",
      endereco: "Rua Bernardino D Auria, 242 - Jardim Leonor Mendes de Barros, São Paulo",
      telefone: "2991-8044",
      email: "ceiprofessoratieta01@gmail.com",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Espaços amplos, alimentação acompanhada e atividades que transformam curiosidade em aprendizagem.",
      fotoCapa: "assets/fotos/tieta.png",
      fotos: [
        "assets/creche tieta.jpeg",
        "assets/sala tieta.jpeg",
        "assets/parque tieta.jpeg",
      ],
    },
    {
      id: "unidade-7",
      ponto: [-23.4589881,-46.6544942],
      nome: "CEI São Gabriel",
      bairro: "Jardim Peri",
      endereco: 'Rua Dona Maria Bráulio, 160 - Jardim Peri, São Paulo',
      telefone: "2232-2107",
      email: "ceisaogabriel.jdperi@gmail.com",
      horario: "Segunda a sexta, das 7h às 17h",
      faixaEtaria: "0 a 4 anos",
      vagas: "Consulte disponibilidade",
      descricao:
        "Parceria entre educadores e famílias para garantir uma infância com cuidado, respeito e oportunidades.",
      fotoCapa: "assets/fotos/sao-gabriel.png",
      fotos: [
        "assets/creche sao gabriel.jpeg",
        "assets/sala sao gabriel.jpeg",
        "assets/parquinho sao gabriel.jpeg",
      ],
    },
  ],
};
