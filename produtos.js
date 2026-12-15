/* ============================================================
   CATÁLOGO BECKMANN — EDITE AQUI
   ------------------------------------------------------------
   Para adicionar um produto, copie um bloco { ... } e altere os campos:

     id          identificador único (sem espaços, use hífens)
     name        nome do produto
     line        linha da marca (ex.: "Beckmann Light", "Beckmann Prime")
     category    mesas | gaveteiros | balcoes | armarios | acessorios
     description texto curto exibido nos detalhes
     specs       array de características (aparecem no card e nos detalhes)
     price       preço em reais (número, ex.: 1334.32)
     pixPrice    preço no Pix (número ou null)
     image       caminho da foto em assets/produtos/ ou uma URL completa
     link        link do produto na loja online (opcional)
     badge       selo opcional (ex.: "Mais vendido", "Novo")

   Fotos novas: coloque o arquivo em assets/produtos/ e informe o caminho.
   Prefira WebP/PNG com fundo transparente para manter o acabamento premium.
   O catálogo na página é gerado automaticamente a partir deste arquivo.
   ============================================================ */

window.BECKMANN_PRODUCTS = [
  {
    "id": "mesa-auxiliar-3-gavetas",
    "name": "Mesa Auxiliar 3 Gavetas",
    "line": "Beckmann Light",
    "category": "mesas",
    "description": "Mesa auxiliar em MDF BP com três gavetas e nicho inferior para equipamentos. Acabamento branco TX, corrediças telescópicas e rodízios PU para circular pelo consultório.",
    "specs": [
      "51 × 76 × 53 cm",
      "3 gavetas",
      "Nicho inferior",
      "4 rodízios",
      "MDF BP"
    ],
    "price": 1334.32,
    "pixPrice": 1240.92,
    "image": "assets/produtos/mesa-auxiliar-3-gavetas.webp",
    "link": "https://www.magaluempresas.com.br/mesa-auxiliar-com-rodinhas-3-gavetas-e-nicho-inferior-nova-beckmann-moveis-para-consultorios-e-clinicas/p/jhdk56a72e/pf/cpsz/",
    "badge": "Mais vendido"
  },
  {
    "id": "mesa-kart-4-gavetas",
    "name": "Mesa Kart 4 Gavetas",
    "line": "Beckmann Light",
    "category": "mesas",
    "description": "Mesa auxiliar compacta com quatro gavetas e puxadores em metal maciço. Pensada para manter instrumentais e acessórios ao alcance, com a mobilidade de um kart.",
    "specs": [
      "51 × 76 × 53 cm",
      "4 gavetas",
      "4 rodízios",
      "Puxadores em metal",
      "MDF BP"
    ],
    "price": 1501.3,
    "pixPrice": 1396.21,
    "image": "assets/produtos/mesa-kart-4-gavetas.webp",
    "link": "https://www.magaluempresas.com.br/mesa-kart-carrinho-mesinha-auxiliar-dentista-4-gavetas-nova-beckmann-moveis-para-consultorios-e-clinicas/p/fe5b4jkc5d/mo/moal/"
  },
  {
    "id": "carrinho-7-gavetas",
    "name": "Carrinho 7 Gavetas",
    "line": "Beckmann Light",
    "category": "gaveteiros",
    "description": "Gaveteiro móvel com sete gavetas e corrediças telescópicas. Organiza instrumentais, materiais e equipamentos em um só lugar, com acabamento branco de limpeza fácil.",
    "specs": [
      "51 × 76 × 53 cm",
      "7 gavetas",
      "4 rodízios",
      "Puxadores em metal",
      "MDF BP"
    ],
    "price": 2002.21,
    "pixPrice": 1862.06,
    "image": "assets/produtos/carrinho-7-gavetas.webp",
    "link": "https://www.magaluempresas.com.br/com-7-gavetas-carrinho-movel-gaveteiro-odontologico-clinico-beckmann-moveis-para-consultorios-e-clinicas/p/gae3hf0ea7/mo/otmo/",
    "badge": "Mais vendido"
  },
  {
    "id": "gaveteiro-6-gavetas",
    "name": "Gaveteiro 6 Gavetas com Abas Retráteis",
    "line": "Beckmann Light",
    "category": "gaveteiros",
    "description": "Gaveteiro com seis gavetas e abas retráteis que ampliam a superfície de trabalho. Versátil para procedimentos que pedem mais espaço e organização.",
    "specs": [
      "111 × 76 × 53 cm",
      "6 gavetas",
      "Abas retráteis",
      "4 rodízios",
      "MDF BP"
    ],
    "price": 2169.22,
    "pixPrice": 2017.37,
    "image": "assets/produtos/gaveteiro-6-gavetas.webp",
    "link": "https://www.magaluempresas.com.br/gaveteiro-6-gavetas-com-abas-retrateis-medico-odontologico-beckmann-moveis-para-consultorios-e-clinicas/p/hee64j9030/mo/gvto/"
  },
  {
    "id": "balcao-2-portas",
    "name": "Balcão 2 Portas",
    "line": "Beckmann Light",
    "category": "balcoes",
    "description": "Balcão em MDF BP com duas portas e prateleiras internas. Fecha o ambiente com discrição e mantém o que é essencial fora da vista.",
    "specs": [
      "105 × 85 × 53 cm",
      "2 portas",
      "Prateleiras internas",
      "MDF BP"
    ],
    "price": 2137.34,
    "pixPrice": 1987.73,
    "image": "assets/produtos/balcao-2-portas.webp",
    "link": "https://www.magaluempresas.com.br/balcao-para-clinicas-de-odontologia-com-2-portas-beckmann-moveis-para-consultorios-e-clinicas/p/dkkfjcd97f/mo/otmo/"
  },
  {
    "id": "balcao-5-gavetas",
    "name": "Balcão 5 Gavetas e Porta",
    "line": "Beckmann Light",
    "category": "balcoes",
    "description": "Balcão com cinco gavetas e um módulo com porta. Combina armazenamento visível e fechado para a rotina de dentistas, podólogos e clínicas médicas.",
    "specs": [
      "105 × 85 × 53 cm",
      "5 gavetas + porta",
      "Puxadores em metal",
      "MDF BP"
    ],
    "price": 2419.69,
    "pixPrice": 2250.31,
    "image": "assets/produtos/balcao-5-gavetas.webp",
    "link": "https://www.magaluempresas.com.br/balcao-com-5-gavetas-e-porta-para-dentistas-podologia-medico-beckmann-moveis-para-consultorios-e-clinicas/p/ka707438h1/mo/buff/"
  },
  {
    "id": "armario-com-pia-basculantes",
    "name": "Armário com Pia e Basculantes",
    "line": "Beckmann Light",
    "category": "armarios",
    "description": "Armário com pia e dois basculantes, pensado para manter o essencial à mão. Acabamento branco e ferragens importadas para a rotina clínica.",
    "specs": [
      "105 × 85 × 53 cm",
      "Pia com cuba inox",
      "2 basculantes",
      "MDF BP"
    ],
    "price": 2538.1,
    "pixPrice": 2360.43,
    "image": "assets/produtos/armario-com-pia-basculantes.webp",
    "link": "https://www.magaluempresas.com.br/armario-odontologico-com-pia-do-lado-esquerdo-e-basculantes-beckmann-moveis-para-consultorios-e-clinicas/p/kh1cgkk1ab/mo/moac/"
  },
  {
    "id": "armario-tecnico-com-pia",
    "name": "Armário Técnico com Pia",
    "line": "Beckmann Light",
    "category": "armarios",
    "description": "Armário técnico com pia e dois basculantes, com estrutura em MDF BP. Para consultórios que precisam de função e presença em uma única peça.",
    "specs": [
      "105 × 85 × 53 cm",
      "Pia com cuba inox",
      "2 basculantes",
      "MDF BP"
    ],
    "price": 2538.1,
    "pixPrice": 2360.43,
    "image": "assets/produtos/armario-tecnico-com-pia.webp",
    "link": "https://www.magaluempresas.com.br/armario-tecnico-odontologico-dentista-pia-e-2-basculantes-beckmann-moveis-para-consultorios-e-clinicas/p/kh6d3713c4/mo/otmo/"
  },
  {
    "id": "armario-com-pia",
    "name": "Armário Odontológico com Pia",
    "line": "Beckmann Light",
    "category": "armarios",
    "description": "Armário com pia, cuba em inox e torneira cromada. Reúne bancada, gavetas e ponto de água em uma peça única, com acabamento branco TX.",
    "specs": [
      "155 × 85 × 53 cm",
      "5 gavetas",
      "Pia com cuba inox",
      "MDF BP"
    ],
    "price": 3451.93,
    "pixPrice": 3210.29,
    "image": "assets/produtos/armario-com-pia.webp",
    "link": "https://www.magaluempresas.com.br/armario-odontologico-com-pia-beckmann-moveis-para-consultorios-e-clinicas/p/ek3d5h4gfd/mo/momu/",
    "badge": "Mais vendido"
  },
  {
    "id": "armario-triplo-com-pia",
    "name": "Armário Triplo com Pia",
    "line": "Beckmann Light",
    "category": "armarios",
    "description": "Conjunto com módulo de pia, gaveteiro e armário de portas. Uma estação completa para clínicas odontológicas e médicas, com instalação simplificada.",
    "specs": [
      "155 × 85 × 53 cm",
      "3 módulos",
      "Pia com cuba inox",
      "MDF BP"
    ],
    "price": 3606.74,
    "pixPrice": 3354.27,
    "image": "assets/produtos/armario-triplo-com-pia.webp",
    "link": "https://www.magaluempresas.com.br/armario-triplo-com-pia-para-clinicas-odontologicas-e-medicas-beckmann-moveis-para-consultorios-e-clinicas/p/hg241cfk98/mo/moac/"
  },
  {
    "id": "balcao-estetica-com-pia",
    "name": "Balcão Estética com Pia e Gavetas",
    "line": "Beckmann Light",
    "category": "armarios",
    "description": "Balcão para clínicas de estética com pia, cinco gavetas e módulo de portas. Organização e higiene para o atendimento, em um desenho compacto.",
    "specs": [
      "155 × 85 × 53 cm",
      "5 gavetas + portas",
      "Pia com cuba inox",
      "MDF BP"
    ],
    "price": 3770.63,
    "pixPrice": 3506.69,
    "image": "assets/produtos/balcao-estetica-com-pia.webp",
    "link": "https://www.magaluempresas.com.br/moveis-para-estetica-balcao-bancada-clinicas-com-pia-gavetas-beckmann-moveis-para-consultorios-e-clinicas/p/he8ge0k596/mo/gcbc/"
  },
  {
    "id": "movel-triplo-com-pia",
    "name": "Móvel Triplo com Pia",
    "line": "Beckmann Light",
    "category": "armarios",
    "description": "Móvel com pia, gavetas e basculantes para otimizar o espaço vertical. Uma solução completa para consultórios que precisam de armazenamento e bancada.",
    "specs": [
      "155 × 85 × 53 cm",
      "5 gavetas + basculantes",
      "Pia com cuba inox",
      "MDF BP"
    ],
    "price": 3898.18,
    "pixPrice": 3625.31,
    "image": "assets/produtos/movel-triplo-com-pia.webp",
    "link": "https://www.magaluempresas.com.br/movel-odontologico-triplo-com-pia-gavetas-e-basculantes-beckmann-moveis-para-consultorios-e-clinicas/p/cke003c75j/mo/otmo/"
  }
];
