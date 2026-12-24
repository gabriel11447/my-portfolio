import type { Copy } from "./en";

/** Every word on the site, in Brazilian Portuguese. */
export const pt: Copy = {
  tag: "pt-BR",
  path: "/pt-br",
  months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],

  role: "Software Engineer na Driver Systems",
  description:
    "Desenvolvimento do app do passageiro, do app do motorista e do painel de despacho de uma plataforma de corridas que pertence aos motoristas, na Driver Systems.",
  shareAlt:
    "Oi, sou Gabriel. Para onde? Uma cidade ilustrada à beira d'água, com um carro a caminho de um dos pontos do mapa.",

  skip: "Pular para o conteúdo",
  skipToAccess: "Sobre acessibilidade",
  newTab: "(abre em outra aba)",

  nav: {
    label: "Seções",
    stops: {
      ride: "Dirija",
      shipped: "Lançamentos",
      career: "Carreira",
      projects: "Projetos pessoais",
      play: "Nas horas vagas",
      contact: "Contato",
    },
    stopsLeft: (left) =>
      left === 0 ? "Última parada" : left === 1 ? "Falta 1 parada" : `Faltam ${left} paradas`,
    settings: "Idioma e tema",
    switchLanguage: "View in English",
    switched: "O site agora está em português.",
    night: "Modo noturno",
  },

  hero: {
    hello: "Oi, sou Gabriel.",
    whereTo: "Para onde?",
    work: "Faço os apps de uma plataforma de corridas dos próprios motoristas, já com 100+ corridas por dia.",
    city: "Uma cidade ilustrada à beira d'água. Os pontos de referência são um celular gigante, uma pilha de contêineres, uma torre de controle, uma escadaria com uma bandeira no topo, um ringue e um alfinete de mapa com a foto de Gabriel.",
    places: {
      ride: { label: "Dirija uma corrida", hint: "Uma viagem vista por três apps" },
      shipped: { label: "Lançamentos", hint: "Ligações privadas, corrida ao vivo e mais" },
      dispatch: { label: "Monte uma rota", hint: "Três passageiros, um carro" },
      career: { label: "Carreira", hint: "Da UNESP à Driver Systems" },
      play: { label: "Suba no ringue", hint: "30 segundos de Muay Thai" },
      contact: { label: "Diga oi", hint: "Me chame no LinkedIn" },
    },
  },

  ride: {
    title: "O volante é seu. Boa corrida.",
    intro:
      "Deslize no celular do motorista e os outros dois apps acompanham. Trabalho nos três na Driver Systems, e cada etapa mostra algo que eu fiz.",
    note: "Desenhado para esta página, com uma corrida inventada. Os apps de verdade são diferentes.",
    announce: (step, of, driver, rider, log) =>
      `Etapa ${step} de ${of}. App do motorista: ${driver}. App do passageiro: ${rider}. Despacho: ${log}.`,
    rider: { name: "App do passageiro", detail: "CO-OP Ride, React Native" },
    driver: { name: "App do motorista", detail: "CO-OP Driver, React Native e Expo" },
    dispatch: { name: "Painel de despacho", detail: "Ferramenta interna, Next.js" },
    lockScreen: "Na tela bloqueada do passageiro",
    short: { waiting: "Buscando", pickup: "Chegou", dropoff: "", arrived: "Fim" },
    toPickup: "até o embarque",
    toRider: "até Sam",
    toDropoff: "até o destino",
    niceDriving: "Mandou bem",
    oneRider: "1 passageiro",
    trip: "Corrida nº 1047",
    status: { waiting: "Despachando", active: "Em andamento", done: "Concluída" },
    log: { past: "Feito", now: "Agora", next: "Ainda não" },
    turn: (side, feet) =>
      `Vire à ${side === "left" ? "esquerda" : "direita"} em ${Math.max(Math.round((feet * 0.3048) / 50) * 50, 50).toLocaleString("pt-BR")} m`,
    ahead: { pickup: "O embarque é logo em frente", dropoff: "O destino é logo em frente" },
    steps: [
      {
        driver: {
          title: "Nova corrida",
          detail: "A 4 min daqui, viagem de 3,4 km",
          action: "Deslize para aceitar",
        },
        rider: { title: "Buscando motorista", detail: "Consultando quem está por perto" },
        log: "Corrida pedida, oferta enviada",
        built: {
          rider: "Progresso ao vivo enquanto o app busca um motorista, em vez de um ícone girando.",
          driver: "O cartão da oferta: cada parada, com a distância e o tempo até ela.",
          dispatch: "Um placar com cada tentativa de despachar a corrida e como ela terminou.",
        },
      },
      {
        driver: { title: "Vá até o embarque", detail: "", action: "Deslize ao chegar" },
        rider: { title: "Marta está a caminho", detail: "Camry prata" },
        log: "Aceita, a caminho do embarque",
        built: {
          rider:
            "A Live Activity na tela bloqueada e na Dynamic Island, com o widget feito em Swift.",
          driver:
            "Navegação que recupera a rota depois de ficar sem sinal, de um desvio ou de uma ida a outro app.",
          dispatch: "O mapa de motoristas e corridas, atualizado conforme os celulares se movem.",
        },
      },
      {
        driver: {
          title: "No embarque",
          detail: "Esperando Sam",
          action: "Deslize para iniciar a corrida",
        },
        rider: { title: "Marta chegou", detail: "Procure o Camry prata" },
        log: "Chegou ao embarque",
        built: {
          rider: "Ligação ou mensagem por um número intermediário, que esconde os dois telefones.",
          driver: "Desfazer, para quando você desliza sem querer.",
          dispatch: "Um histórico ao lado do mapa, onde a equipe corrige um horário ou um lugar.",
        },
      },
      {
        driver: { title: "Vá até o destino", detail: "", action: "Deslize para concluir" },
        rider: { title: "A caminho", detail: "Marta, Camry prata" },
        log: "Passageiro a bordo",
        built: {
          rider: "Share My Trip: um link ao vivo para quem está esperando do outro lado.",
          driver: "Rotas com vários passageiros, guiadas parada por parada.",
          dispatch: "Planejamento que encontra corridas para compartilhar e sugere a ordem.",
        },
      },
      {
        driver: {
          title: "Corrida concluída",
          detail: "Somada aos seus ganhos",
          action: "Dirigir de novo",
        },
        rider: { title: "Você chegou", detail: "Avalie sua corrida com Marta" },
        log: "Concluída",
        built: {
          rider: "Recibos, avaliações e gorjetas, com pagamento pelo Stripe.",
          driver: "Ganhos por corrida, com Face ID antes de sacar.",
          dispatch:
            "Páginas de desempenho com horas em corrida e ganho por hora de cada motorista.",
        },
      },
    ],
  },

  shipped: {
    title: "Lançamentos recentes",
    filter: "Mostrar trabalho em",
    everything: "Tudo",
    count: (items) => (items === 1 ? "1 item" : `${items} itens`),
    surfaces: {
      rider: "App do passageiro",
      driver: "App do motorista",
      dispatch: "Despacho",
      backend: "Backend",
    },
    art: { trip: "Corrida de Sam", onTheWay: "Marta está a caminho", car: "Camry prata" },
    items: {
      masking: {
        title: "Ligações e mensagens sem mostrar seu número",
        body: "Passageiros e motoristas se falam por um número intermediário, e nenhum vê o telefone do outro. Fiz a parte dos dois apps e trabalhei no banco de dados, na API e no serviço por trás.",
      },
      share: {
        title: "Share My Trip",
        body: "Um link para a família acompanhar a corrida ao vivo, com a previsão de chegada em cada parada e sem instalar nada.",
      },
      lockScreen: {
        title: "Sua corrida na tela bloqueada",
        body: "Uma Live Activity do iOS mostra o motorista, o carro e a previsão de chegada na tela bloqueada e na Dynamic Island. A corrida continua atualizando com o celular no bolso.",
      },
      languages: {
        title: "App do passageiro em três idiomas",
        body: "Inglês, espanhol e português do Brasil, incluindo as mensagens de status e os formatos de data.",
      },
      faceId: {
        title: "Face ID antes de sacar",
        body: "Motoristas podem bloquear o app com biometria. Ele nunca bloqueia enquanto a pessoa está online, porque oferta de corrida não espera.",
      },
      scoreboard: {
        title: "Um placar para o despacho",
        body: "A equipe vê as tentativas de cada corrida, quem recebeu a oferta, a que distância estava e por que ninguém aceitou.",
      },
      polls: {
        title: "Corridas até a urna",
        body: "Um cartão do eleitor que mostra o local de votação e o de voto antecipado, e já pede a corrida até lá. Fizemos como uma campanha para trazer novos passageiros ao app.",
      },
      navigation: {
        title: "Navegação para corridas com várias paradas",
        body: "Orientação curva a curva, parada por parada, com os passageiros e as instruções de cada uma.",
      },
      shared: {
        title: "Corridas compartilhadas, planejadas em uma tela",
        body: "Encontra corridas que poderiam ir juntas, sugere uma rota e compara com a atual antes de alguém confirmar.",
      },
      earnings: {
        title: "Ganhos que se explicam",
        body: "Novas telas de início e de ganhos, além dos endpoints que detalham quanto cada corrida pagou.",
      },
    },
  },

  reach: {
    title: "corridas por dia, e subindo",
    text: "Crescemos muito em 2026. O próximo passo é levar o app para o mundo, então estou preparando o app para falar mais idiomas.",
    live: "No ar no app do passageiro",
    soon: "Tradução em andamento",
    languages: {
      en: "inglês",
      es: "espanhol",
      "pt-BR": "português do Brasil",
      fr: "francês",
      ar: "árabe",
      bn: "bengali",
      "zh-Hans": "chinês simplificado",
      "zh-Hant": "chinês tradicional",
      ht: "crioulo haitiano",
      ko: "coreano",
      pl: "polonês",
      ru: "russo",
      ur: "urdu",
    },
  },

  dispatch: {
    title: "Agora o despacho é com você",
    text: "Três passageiros, um carro. Toque nas paradas na ordem em que você passaria, no menor tempo possível.",
    map: "Paradas no mapa",
    pickUp: (name) => `Buscar ${name}`,
    dropOff: (name) => `Deixar ${name}`,
    away: (task, minutes) => `${task}, a ${minutes} minutos do carro`,
    visited: (task, place) => `${task}, parada ${place}`,
    locked: (task) => `${task}, depois do embarque`,
    empty: "vazia",
    bestRoute: "Melhor rota",
    yourRoute: "Sua rota",
    oneAtATime: "Um por vez",
    notYet: (name) => `${name} ainda não está no carro. Faça o embarque primeiro.`,
    begin: "Toque em uma parada redonda para buscar alguém.",
    progress: (aboard, minutes) => {
      const names =
        aboard.length > 1
          ? `${aboard.slice(0, -1).join(", ")} e ${aboard[aboard.length - 1]} estão`
          : `${aboard[0]} está`;
      return `${aboard.length ? `${names} no carro.` : "O carro está vazio."} ${minutes} minutos até agora.`;
    },
    shorter: (minutes) => `Existe uma rota ${minutes} minutos mais curta.`,
    solved: "Essa é a rota mais curta que existe.",
    newTrips: "Novas corridas",
    showMine: "Ver minha rota",
    showBest: "Ver a melhor rota",
    again: "Tentar de novo",
    undo: "Desfazer",
    restart: "Recomeçar",
    note: "Fiz a versão de verdade no nosso painel de despacho em setembro de 2026.",
  },

  career: {
    title: "O caminho até aqui",
    intro:
      "Trabalho com React Native desde 2019. Entrei na Driver Systems em dezembro de 2022, onde já fiz 3.464 commits e abri 311 pull requests, e sou quem mais contribuiu nos cinco apps em que trabalho.",
    commits: "commits",
    pulls: "pull requests",
    asOf: "Números do GitHub, dezembro de 2026.",
    stops: {
      unesp: {
        when: "2018 a 2022",
        title: "Ciência da Computação na UNESP",
        body: "Universidade Estadual Paulista.",
      },
      infoJr: {
        when: "2019 a 2020",
        title: "Info Jr.",
        body: "A empresa júnior da UNESP. Trabalhei no iCampus, o app do campus, e aprendi React Native enquanto migrávamos de componentes de classe para funções.",
      },
      pecege: {
        when: "2020 a 2021",
        title: "Estágio no Pecege",
        body: "Move, o app do MBA da ESALQ, incluindo uma segunda versão pensada para funcionar por completo com leitores de tela.",
      },
      codexteam: {
        when: "2021 a 2022",
        title: "CodeXteam",
        body: "A primeira geração dos apps de motorista e passageiro da The Drivers Cooperative, em React Native.",
      },
      websolutions: {
        when: "2022 a 2023",
        title: "WebSolutionsFL",
        body: "Contrato de meio período em um app de carteira de criptomoedas, em React Native e TypeScript, para guardar e negociar NFTs.",
      },
      driverSystems: {
        when: "Dez 2022",
        title: "Driver Systems",
        body: "Entrei para ajudar a refazer a plataforma inteira, começando pelo app do passageiro: pedido, pagamento e acompanhamento ao vivo.",
      },
      driverApp: {
        when: "Nov 2023",
        title: "O app do motorista",
        body: "Navegação curva a curva, rotas compartilhadas, turnos, ganhos e cadastro para quem está ao volante.",
      },
      web: {
        when: "Nov 2024",
        title: "Rumo à web",
        body: "O painel de despacho em Next.js, onde a equipe aprova motoristas, acompanha corridas e age quando algo dá errado.",
      },
      coopRide: {
        when: "Mai 2025",
        title: "Um novo app do passageiro, do zero",
        body: "O CO-OP Ride substituiu o original. Início, pedido, corridas, conta e cadastro, refeitos em uma versão atual do React Native.",
      },
      portal: {
        when: "Jan 2026",
        title: "O portal de reservas",
        body: "Um app web para organizações que pedem corridas em nome das pessoas que atendem.",
      },
      backend: {
        when: "Set 2026",
        title: "Chegando ao backend",
        body: "Endpoints em Python, mudanças no Hasura e no Postgres e um serviço em Go, para levar uma funcionalidade do banco de dados até a tela bloqueada.",
      },
    },
    toolbox: "Com o que eu trabalho",
    tools: [
      { area: "Mobile", tools: "React Native, Expo, TypeScript, Swift para Live Activities" },
      { area: "Web", tools: "Next.js, React, Tailwind CSS" },
      { area: "Dados", tools: "GraphQL, Apollo Client, Hasura, PostgreSQL" },
      { area: "Backend", tools: "Python com FastAPI, um pouco de Go" },
      { area: "Mapas e pagamentos", tools: "Google Navigation SDK, Google Maps, Stripe" },
      { area: "Entrega", tools: "GitHub Actions, EAS, Sentry, Claude Code" },
    ],
  },

  projects: {
    title: "Projetos pessoais",
    intro: "Feitos em React, React Native e Flutter entre 2020 e 2021.",
    links: { open: "Abrir", code: "Código", mobile: "Código mobile" },
    of: (name) => `de ${name}`,
    items: {
      oraculo:
        "Consulte qualquer jogador de League of Legends: partidas, taxa de vitórias e elo em cada fila. Publiquei no Google Play.",
      pokedex:
        "Uma Pokédex para a web. Depois ganhou uma versão mobile com GraphQL e um jogo de adivinhação.",
      devquiz: "Quizzes rápidos para quem programa, em quatro níveis, do fácil ao expert.",
      rentx: "Aluguel de carros pelo celular: escolha as datas, escolha o carro, reserve.",
    },
  },

  pads: {
    title: "Um round nos aparadores",
    text: "Eu gosto de Muay Thai, então aqui está um treinador para você golpear. Cada golpe é gritado em tailandês: responda com o certo antes que o círculo feche. Teste os cinco e depois toque o gongo.",
    byEar:
      "Dá para jogar só de ouvido. Cada botão diz o nome do golpe em tailandês quando você testa. No round, responda com os botões ou com as teclas de 1 a 5. O ritmo lento dá mais tempo.",
    game: "Round nos aparadores. Responda com as teclas de 1 a 5.",
    start: "Tocar o gongo",
    again: "Mais um round",
    sound: { on: "Voz e som ligados", off: "Voz e som desligados" },
    pace: { slow: "Ritmo lento ligado", normal: "Ritmo lento desligado" },
    stop: "Parar o round",
    voice: "Voz:",
    handsUp: "Guarda alta.",
    landed: "acertos",
    inARow: "seguidos",
    controls: "Golpes",
    key: (n) => `tecla ${n}`,
    strikes: {
      mat: "Soco",
      sok: "Cotovelo",
      khao: "Joelho",
      te: "Chute",
      teep: "Frontal",
    },
    lesson: (call, strike, key) => `${call} é ${strike.toLowerCase()}, tecla ${key}.`,
    correction: (call, strike) => `${call} é ${strike.toLowerCase()}.`,
    score: (landed) => (landed === 1 ? "golpe certo" : "golpes certos"),
    ranks: {
      ajarn: "Ajarn: nível de mestre.",
      kru: "Kru: já pode dar aula.",
      nakMuay: "Nak muay: já pode lutar.",
      warmUp: "Bom aquecimento.",
    },
    bestStreak: "Melhor sequência",
    average: "Tempo médio",
    workOn: "Para treinar",
    oldRecord: "Recorde anterior",
    record: "Seu recorde",
  },

  islands: {
    title: "Também no meu mapa",
    zelda: {
      name: "Zelda",
      note: "Meu favorito da Nintendo",
      art: "Uma clareira na floresta com uma espada cravada na pedra, iluminada do alto.",
    },
    gym: {
      name: "Academia",
      note: "",
      art: "Uma barra carregada no suporte, ao lado de um banco.",
    },
    games: { name: "Games", note: "", art: "Dois fliperamas, um azul e um vermelho." },
    dogs: {
      name: "Cachorros",
      note: "",
      art: "Um cachorro sentado perto da casinha, com uma bola na grama.",
    },
    capybaras: {
      name: "Capivaras",
      note: "",
      art: "Uma capivara cochilando em uma fonte termal, com uma laranja na cabeça.",
    },
    girlfriend: {
      name: "Minha namorada",
      note: "Próxima parada: construir uma família",
      art: "Uma casinha com as luzes acesas e dois alfinetes de mapa lado a lado, sob um coração.",
    },
  },

  contact: {
    title: "Você chegou ao seu destino",
    text: "Perguntas sobre o trabalho, ou só quer conversar sobre mapas, mobilidade e apps? Diga oi.",
    linkedin: "Me chame no LinkedIn",
    github: "Veja meu GitHub",
  },

  access: {
    title: "Este site funciona com leitores de tela",
    text: "Dá para ler tudo e jogar os dois jogos sem enxergar a tela: o mapa informa as distâncias e o treinador fala cada golpe em voz alta. Também funciona só com o teclado e fica parado se o seu aparelho pede menos movimento.",
    help: "Algo atrapalhou? Me conte que eu corrijo.",
  },
};
