// DADOS DOS MAPAS.
// Três níveis: Etheria > Cidadela > Zona Cinzenta.
//
// - "pontos": contorno de cada região em coordenadas (x,y).
// - "visualizacao": define como o mapa será renderizado.
// - "estado": chave de "estados" que abre com duplo clique (ou botão).
// - "bloqueado": true mostra cadeado. Mude para false quando a campanha liberar o local.

import { lorem } from '../../../dados/textos'

// Tipos de ponto: nome e cor na legenda e nos pinos
export const tiposPino = {
  saude: { nome: 'Saúde', cor: '#ff4d6d' },
  educacao: { nome: 'Educação', cor: '#ffd84d' },
  comercio: { nome: 'Comércio', cor: '#ff9f43' },
  lazer: { nome: 'Lazer e comunidade', cor: '#c084fc' },
  transporte: { nome: 'Transporte', cor: '#4dd2ff' },
  seguranca: { nome: 'Segurança', cor: '#f1f5f9' },
  industria: { nome: 'Indústria', cor: '#94a3b8' },
  moradia: { nome: 'Moradia', cor: '#a3e635' },
}

// Atalho para criar um ponto de interesse
const P = (nome, tipo, x, y, bloqueado = false) => ({
  nome,
  tipo,
  x,
  y,
  bloqueado,
  texto: lorem,
  curiosidade: 'Algo que aconteceu ou uma curiosidade do lugar.',
})

// ---------- NÍVEL 1: ETHERIA (imagem 1054 x 1492) ----------

export const pais = {
  titulo: 'Cidadela',
  subtitulo: 'Mapa oficial metropolitano',
  texto: 'Colônia fechada do Três Mundos, Sector 7. A Cidadela é o maior centro administrativo, econômico e industrial da colônia, conectando ilhas estratégicas e regiões metropolitanas sob um único sistema de governança.',
  largura: 1054,
  altura: 1492,
  regioes: [
    {
      id: 'ether',
      nome: 'Ether',
      cor: '#8fcc5a',
      populacao: 'Muito alto',
      info: 'Metrópole continental, centro cultural e administrativo do continente de Ether.',
      pontos: '540,200 545,130 600,70 670,35 760,30 850,75 940,90 1005,110 1030,170 1020,250 985,330 1000,385 945,440 860,465 800,430 745,340 665,295 590,255'
    },
    {
      id: 'zona-fria',
      nome: 'Zona Fria',
      cor: '#6b8fe0',
      populacao: 'Alto',
      info: 'Região industrial e logística, marcada por clima rigoroso e infraestrutura pesada.',
      pontos: '365,395 385,310 425,245 470,240 515,285 565,335 610,405 570,470 560,560 520,585 455,570 425,520 430,450'
    },
    {
      id: 'central',
      nome: 'Central de Etheria',
      cor: '#2fb89d',
      populacao: 'Alto',
      info: 'Distrito tecnológico e de pesquisa, sede das principais corporações e centros de inovação.',
      pontos: '560,455 615,420 700,415 790,425 845,465 835,570 785,640 750,705 690,745 635,790 545,760 500,700 480,620 520,525'
    },
    {
      id: 'brook-west',
      nome: 'Brook West',
      cor: '#e0b84a',
      populacao: 'Médio',
      info: 'Zona residencial e comercial de média densidade, com foco em comércio e serviços.',
      pontos: '300,520 350,510 405,560 435,640 430,705 380,780 345,805 305,765 270,690 260,625 275,560'
    },
    {
      id: 'arkan',
      nome: 'Arkan',
      cor: '#ee8a2a',
      populacao: 'Muito alto',
      info: 'Região militarizada e estratégica, lar de bases avançadas e instalações de defesa.',
      pontos: '790,705 850,665 935,690 1005,740 1035,830 1010,920 940,990 870,990 805,945 770,860'
    },
    {
      id: 'cidadela',
      nome: 'Cidadela',
      cor: '#7a8fe8',
      populacao: 'Muito alto',
      estado: 'cidadela',
      info: 'Centro financeiro, político, administrativo e industrial. Coração da colônia e principal polo populacional.',
      pontos: '480,745 560,765 640,795 720,880 725,1000 685,1070 600,1105 565,1165 560,1240 520,1275 430,1305 380,1290 340,1225 320,1100 350,1005 330,960 380,880 430,800'
    },
    {
      id: 'porto-sombrio',
      nome: 'Porto Sombrio',
      cor: '#a07be0',
      populacao: '—',
      info: 'Mercado negro, contrabando e tecnologia ilegal.',
      pontos: '555,1000 640,995 685,1030 660,1090 600,1115 550,1085'
    },
  ],
}

// ---------- NÍVEL 2: CIDADELA (imagem 1536 x 1024) ----------

export const estados = {
  cidadela: {
    titulo: 'Cidadela',
    subtitulo: 'Mapa oficial da metrópole',
    texto: 'O coração econômico e social da nação. Uma cidade de contrastes, oportunidades e perigos. A força que mantém Etheria em movimento.',

    resumo: [
      ['População total', '4.870.000'],
      ['Área total', '67,4 km²'],
      ['Densidade média', '72.289 hab/km²'],
    ],

    largura: 1536,
    altura: 1024,
    visualizacao: 'plana',

    regioes: [
      {
        id: 'centro',
        nome: 'Centro',
        cor: '#3b9be0',
        populacao: '1.120.000',
        info: 'Centro administrativo, financeiro e comercial. Foco de serviços e negócios da metrópole.',
        pontos: '640,420 700,370 800,340 920,330 1050,350 1160,420 1225,520 1195,640 1100,705 950,715 790,695 680,620 640,520'
      },
      {
        id: 'zonas-cinzentas',
        nome: 'As Zonas Cinzentas',
        cor: '#9a6be0',
        populacao: '980.000',
        info: 'Bairro degradado e perigoso. Fábricas abandonadas e violência constante.',
        pontos: '290,265 385,235 505,275 620,360 675,445 645,545 600,625 520,705 405,725 295,645 270,480'
      },
      {
        id: 'colinas',
        nome: 'Colinas Nebulosas',
        cor: '#a3c23a',
        populacao: '1.450.000',
        info: 'Bairro extremamente populoso. Casas empilhadas, vielas e cultura de rua. Berço de diversos Vigilantes.',
        pontos: '400,170 440,100 540,40 650,20 780,25 900,50 990,100 1010,170 960,240 860,285 740,300 620,305 520,290 440,240'
      },
      {
        id: 'vale',
        nome: 'Vale Escarlate',
        cor: '#e8503a',
        populacao: '880.000',
        info: 'Região industrial e de refinarias. Fábricas ativas sob proteção da F.A.I.',
        pontos: '1015,290 1020,190 1060,110 1150,65 1290,55 1420,95 1515,190 1525,350 1470,470 1350,560 1215,550 1110,490 1040,410'
      },
      {
        id: 'porto',
        nome: 'Porto Sombrio',
        cor: '#2fb8c8',
        populacao: '440.000',
        info: 'Porto, mercado negro e contrabando. Refúgio de criminosos e informantes.',
        pontos: '480,745 600,735 760,760 960,765 1120,790 1175,880 1085,960 900,975 700,985 525,955 465,860'
      },
    ],

    // Pontos de interesse (x,y no espaço plano).
    // Libere trocando bloqueado para false.
    pinos: [
      P('Escola Pública das Colinas', 'educacao', 643, 58),
      P('Metrô Colinas', 'transporte', 792, 42),
      P('Igreja de Santa Luzia', 'lazer', 527, 125),
      P('Mercado das Colinas', 'comercio', 920, 92),
      P('Hospital Santa Luzia', 'saude', 591, 237),
      P('Estação de Ônibus Colinas', 'transporte', 820, 200),
      P('Refinaria Escarlate', 'industria', 1213, 187),
      P('Fábricas Ativas', 'industria', 1115, 223),
      P('Complexo Industrial', 'industria', 1085, 282),
      P('Estação de Ônibus Vale Escarlate', 'transporte', 1135, 345),
      P('Posto da F.A.I. Vale Escarlate', 'seguranca', 1405, 373, true),
      P('Posto Médico Vale', 'saude', 1233, 427),
      P('Fábricas Abandonadas', 'industria', 325, 305, true),
      P('Apartamentos do Subúrbio', 'moradia', 488, 365),
      P('Escola Comunitária', 'educacao', 365, 443),
      P('Clube Eclipse', 'lazer', 541, 458, true),
      P('Bar da Esquina', 'lazer', 581, 583),
      P('Estação de Ônibus Zonas Cinzentas', 'transporte', 391, 698),
      P('Faculdade da Cidadela', 'educacao', 857, 391),
      P('Banco Central da Cidadela', 'comercio', 988, 457),
      P('Hospital Central', 'saude', 724, 491),
      P('Estação de Ônibus Central', 'transporte', 682, 539),
      P('Praça da Harmonia', 'lazer', 883, 563),
      P('Oficina Mecânica', 'industria', 1061, 548),
      P('Posto Policial Central', 'seguranca', 866, 623),
      P('Biblioteca Municipal', 'educacao', 703, 639),
      P('Terminal de Ônibus Porto Sombrio', 'transporte', 606, 770),
      P('Mercado Negro', 'comercio', 559, 825),
      P('Bar do Doca', 'lazer', 545, 880),
      P('Estaleiro', 'industria', 942, 822),
      P('Ponto de Contrabando', 'comercio', 738, 930, true),
    ],
  },
}
