/*
 * EDITE ESTE ARQUIVO para trocar as informações do site.
 * As imagens podem ser arquivos locais (ex.: "assets/fotos/unidade-1.jpg")
 * ou links completos (ex.: "https://...").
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
    endereco: "Avenida Itaberaba, 2189 - 2º andar - Itaberaba",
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
      nome: "Cei Querubim ",
      bairro: "Vila Itaberaba",
      endereco: "Rua do Outono, 790 - Vila Itaberaba, São Paulo",
      mapa: "https://www.google.com/maps/place/R.+do+Outono,+790+-+Vila+Itaberaba,+S%C3%A3o+Paulo+-+SP,+02847-060/data=!4m2!3m1!1s0x94cef98ed1cc59bd:0x9898e6c1e69d0bd1?sa=X&ved=1t:242&ictx=111",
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
      nome: "Cei Querubim 2",
      bairro: "Vila Pita",
      endereco: "Rua Alcatira, 49 - Vila Pita, São Paulo",
      mapa: "https://www.google.com/maps/place/R.+Alcatira,+49+-+Vila+Pita,+S%C3%A3o+Paulo+-+SP,+02478-020/data=!4m2!3m1!1s0x94cef777a37f4dc7:0x14457a4eafe0ca58?sa=X&ved=1t:242&ictx=111",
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
      nome: "Cei Aneu Garanhani",
      bairro: "Parque Peruche",
      endereco: "Rua Ouro Grosso, 1288 - Parque Peruche, São Paulo",
      mapa: "https://www.google.com/maps/place/R.+Ouro+Grosso,+1288+-+Parque+Peruche,+S%C3%A3o+Paulo+-+SP,+02531-001/@-23.4984214,-46.6615259,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef792dcfc8afb:0x7078678bc45dd888!8m2!3d-23.4984263!4d-46.6589456!16s%2Fg%2F11nnksx70q?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D",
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
      nome: "Cei Otávio Rodrigues",
      bairro: "Vila Nova Cachoeirinha",
      endereco: "Rua Franklin do Amaral, 1115 - Vila Nova Cachoeirinha, São Paulo",
      mapa: "https://www.google.com/maps/place/R.+Franklin+do+Amaral,+1115+-+Vila+Nova+Cachoeirinha,+S%C3%A3o+Paulo+-+SP,+02479-001/@-23.4739153,-46.6558959,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef77483e6c8bd:0x2761d3ec992f76b8!8m2!3d-23.4739202!4d-46.6533156!16s%2Fg%2F11c4mx7yhm?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D",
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
      nome: "Cei Júlia Norberto",
      bairro: "Nossa Senhora do Ó",
      endereco: "Rua Anastácio de Souza Pinto, 75 - Nossa Senhora do Ó, São Paulo",
      mapa: "https://www.google.com/maps/place/R.+Anast%C3%A1cio+de+Souza+Pinto,+75+-+Nossa+Sra.+do+O,+S%C3%A3o+Paulo+-+SP,+02926-030/@-23.5014766,-46.7021321,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef851d5435443:0xbc530150a0eaa386!8m2!3d-23.5014815!4d-46.6995518!16s%2Fg%2F11r_gqb02_?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D",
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
      nome: "Cei Professora Tieta",
      bairro: "Jardim Leonor Mendes de Barros",
      endereco: "Rua Bernardino D Auria, 242 - Jardim Leonor Mendes de Barros, São Paulo",
      mapa: "https://www.google.com/maps/place/R.+Bernardino+D'Auria,+242+-+Jardim+Leonor+Mendes+de+Barros,+S%C3%A3o+Paulo+-+SP,+02349-000/@-23.459065,-46.6074357,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef688f9dfc73f:0x1a79ea3883bccb3c!8m2!3d-23.4590699!4d-46.6048554!16s%2Fg%2F11c4yvgs3h?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D",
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
      nome: "Cei São Gabriel",
      bairro: "Jardim Peri",
      endereco: 'Rua Dona Maria Bráulio, 160 - Jardim Peri, São Paulo',
      mapa: "https://www.google.com/maps/search/?api=1&query=Avenida+Principal+901",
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
