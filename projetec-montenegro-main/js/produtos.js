/* ==========================================================
   Produtos da Projetec Montenegro.
   - id:           usado na URL (produto.html?id=e210)
   - uso:          alimenta o filtro "Todos os usos"
   - imagens:      lista de fotos; a primeira aparece no catálogo
   - resumo:       texto curto do card
   - descricao:    lista de parágrafos (página de detalhe)
   - aplicacoes, tecnicas, vantagens: opcionais; seções vazias
                   não são exibidas
   ========================================================== */
(function () {
  const foto = (...nomes) => nomes.map((n) => `assets/produtos/${n}.jpeg`);

  // n = número do modelo; fotos = números das imagens garra-pneumatica-N.jpeg
  const garra = (n, ...fotos) => ({
    id: `garra-${n}`,
    nome: `Garra pneumática — Modelo ${n}`,
    uso: "Garras pneumáticas",
    imagens: foto(...fotos.map((f) => `garra-pneumatica-${f}`)),
    resumo: "Dispositivo pneumático com aplicação em diversos processos de automação.",
    descricao: [
      "Dispositivo pneumático com aplicação em diversos processos de automação. Pode ser modificado conforme o formato das peças a serem fixadas.",
      "Garante uniformidade do produto a ser industrializado, pois sua repetitividade é extremamente confiável."
    ],
    aplicacoes: [
      "Fixação rápida em robôs de asperação de bordas em injetoras de solados",
      "Processo de injeção direta de solados"
    ]
  });

  const vantagensComuns = [
    "Quadro de comando metálico",
    "Posicionamento do cilindro de deslocamento do carrinho alinhado com o movimento, impossibilitando torções",
    "Sistema de trilho do carrinho intercambiável, possibilitando maior estabilidade e impedindo travamento",
    "Estrutura da máquina reforçada com nervuras internas",
    "Braço suporte das castanhas de ½” duplo",
    "Sistema de giro com transmissão por engrenagem e redutor, diminuindo o impacto e proporcionando maior durabilidade",
    "Mancal do eixo com rolamentos, otimizando o torque de giro"
  ];

  window.PRODUTOS = [
    {
      id: "e210",
      nome: "Máquina E210",
      uso: "Máquinas para pneus",
      imagens: foto("maquina-e210"),
      resumo: "Monta e desmonta pneus de caminhões, tratores e máquinas fora de estrada.",
      descricao: [
        "A máquina E210 monta e desmonta pneus de caminhões, tratores e máquinas fora de estrada.",
        "Está sendo muito utilizada em usinas de açúcar e álcool, por atender toda a linha de equipamentos desta indústria, bem como em pontos de serviço que atendem as linhas de transporte e agrícola e em empresas de construção de estradas."
      ],
      aplicacoes: ["Usinas de açúcar e álcool", "Linha de transporte", "Linha agrícola", "Construção de estradas"],
      tecnicas: [
        ["Peso", "800 kg"],
        ["Altura", "1400 mm"],
        ["Largura", "1410 mm"],
        ["Comprimento", "1840 mm"],
        ["Pressão de trabalho", "150 bar"],
        ["Diâmetro de roda", "14\" a 46\""],
        ["Peso máximo da roda", "1500 kg"],
        ["Largura máxima do pneu", "1100 mm"],
        ["Diâmetro máximo do pneu", "2300 mm"]
      ],
      vantagens: vantagensComuns
    },
    {
      id: "e215",
      nome: "Máquina E215",
      uso: "Máquinas para pneus",
      imagens: foto("maquina-e215-1", "maquina-e215-2"),
      resumo: "Dois cilindros de posicionamento do braço do chassi para prender a roda com precisão.",
      descricao: [
        "A máquina E215 monta e desmonta pneus de caminhões, tratores e máquinas fora de estrada.",
        "Apresenta como vantagem crucial a utilização de dois cilindros de posicionamento do braço do chassi, proporcionando ao operador maior facilidade e precisão no momento de prender a roda."
      ],
      aplicacoes: ["Caminhões", "Tratores", "Máquinas fora de estrada"],
      vantagens: vantagensComuns.concat([
        "Movimento duplo do braço do chassi, com cilindros, proporcionando maior precisão ao centrar a roda, com ajuste vertical e horizontal",
        "Posicionamento horizontal do conjunto da roda"
      ])
    },
    {
      id: "e240",
      nome: "Máquina E240",
      uso: "Máquinas para pneus",
      imagens: foto("maquina-e240"),
      resumo: "Desenvolvida para atender as demandas de mineradoras e construção pesada.",
      descricao: [
        "A máquina E240 monta e desmonta pneus de caminhões, tratores e máquinas fora de estrada.",
        "Desenvolvida para atender as demandas de mineradoras e construção pesada, a máquina vem sendo usada por clientes como Anglo American, AngloGold Ashanti e Votorantim Metais, entre outros, além das montadoras Caterpillar, John Deere e New Holland."
      ],
      aplicacoes: ["Mineradoras", "Construção pesada"],
      tecnicas: [
        ["Diâmetro da roda", "24\" até 48\" (com adaptador, até aro 56\")"],
        ["Peso máximo da roda", "3000 kg"],
        ["Largura máxima do pneu", "1460 mm"],
        ["Diâmetro máximo do pneu", "2800 mm"],
        ["Pressão de trabalho", "150 bar"],
        ["Peso da máquina", "1500 kg"]
      ],
      vantagens: [
        "Operação com botões em braço móvel",
        "Plataforma móvel para posicionamento do pneu na máquina",
        "Cabeçote de montagem regulável automaticamente para operar tanto com o prato de deslocamento como com a espátula",
        "Deslocamento automático do braço da espátula",
        "Duplo deslocamento por cilindro do braço descolador",
        "Sistema de giro das castanhas acionado por motor hidráulico com seleção automática de velocidade"
      ]
    },
    garra(1, 1, 2), // modelos 1 e 2 eram a mesma garra: um produto, duas fotos
    garra(2, 3),
    {
      id: "engrenagem-nylon",
      nome: "Engrenagem de nylon com anel metálico",
      uso: "Peças e componentes",
      imagens: foto("engrenagem-nylon-1", "engrenagem-nylon-2"),
      resumo: "Engrenagem em nylon com anel metálico central.",
      descricao: ["Engrenagem em nylon com anel metálico central."]
    },
    {
      id: "corpo-tesoura",
      nome: "Conjunto de corpo para tesoura industrial",
      uso: "Peças e componentes",
      imagens: foto("tesoura-corpo-1", "tesoura-corpo-3", "tesoura-corpo-2"),
      resumo: "Conjunto de peças que formam o corpo de uma tesoura industrial.",
      descricao: ["Conjunto de corpo para tesoura industrial."]
    }
  ];
})();
