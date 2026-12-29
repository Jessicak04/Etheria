// VOZ DAS RUAS: posts de opinião dos leitores.
// "totalComentarios" é o número exibido; "comentarios" são só os que aparecem na tela.
// "imagem" é opcional (nem todo post tem foto).
const com = (tempo, texto, resposta = false) => ({ nome: 'Anônimo', tempo, texto, ...(resposta ? { resposta: true } : {}) })

// Total de comentários de um post (usa o número fictício, se existir)
export const totalComentarios = o => o.totalComentarios ?? o.comentarios.length

export const opinioes = [
  {
    id: 'seguranca-para-quem',
    titulo: 'Segurança para quem?',
    autor: 'luz_de_vela',
    bairro: 'Zonas Cinzentas',
    data: '2026-12-27',
    leituras: 6986,
    totalComentarios: 1689,
    tags: ['segurança', 'patrulhas'],
    imagem: 'faixa.jpg',
    corpo: [
      { tipo: 'p', texto: 'Prometem ordem, mas quem mora longe do centro só conhece a sirene. Cada patrulha nova chega com mais perguntas e menos respostas. Na minha rua, a última vez que alguém da F.A.I. desceu do carro foi para pedir documento, não para perguntar se estava tudo bem.' },
      { tipo: 'p', texto: 'Eu cresci ouvindo que segurança era sinônimo de dormir tranquilo. Hoje eu durmo com a luz apagada de propósito, porque luz acesa chama atenção, e atenção aqui nunca trouxe ajuda.' },
      { tipo: 'citacao', texto: 'Ordem sem resposta é só silêncio.' },
      { tipo: 'p', texto: 'Não pedimos favor. Pedimos que contem o que aconteceu, com nomes, horários e responsáveis. Se a história é tão limpa quanto dizem, ela aguenta ser contada de novo.' },
    ],
    comentarios: [
      com('há 42 min', 'Eu estava lá. A primeira sirene veio antes dos tiros.'),
      com('há 30 min', 'Confirmo. Vi da minha janela.', true),
      com('há 35 min', 'Cuidado ao falar disso por aqui.'),
    ],
  },
  {
    id: 'silencio-zonas-cinzentas',
    titulo: 'O silêncio das Zonas Cinzentas',
    autor: 'zeladora_cinza',
    bairro: 'Zonas Cinzentas',
    data: '2026-12-26',
    leituras: 3685,
    totalComentarios: 685,
    tags: ['apagão', 'zonas cinzentas'],
    corpo: [
      { tipo: 'p', texto: 'Nas Zonas Cinzentas, o apagão dura mais que a notícia. Quando a luz volta, ninguém explica por que ela foi embora, e na manhã seguinte o jornal oficial já fala de outra coisa.' },
      { tipo: 'p', texto: 'Trabalho na limpeza de um prédio onde metade dos elevadores não funciona desde o ano passado. Os moradores aprenderam a subir de escada com sacola de mercado, a carregar vela na bolsa e a não perguntar muito.' },
      { tipo: 'p', texto: 'Quem vive aqui aprendeu a não perguntar. Aprendeu também que o silêncio costuma ser a resposta oficial. Mas silêncio também é uma escolha, e a gente está cansada de que escolham por nós.' },
    ],
    comentarios: [
      com('há 2 h', 'Aqui no bloco D também. Faz quatro dias.'),
      com('há 1 h', 'Anota o protocolo do chamado, mesmo que não adiante.', true),
    ],
  },
  {
    id: 'sirene-antes-do-tiro',
    titulo: 'Eu vi a sirene antes do tiro',
    autor: 'ronda_noturna',
    bairro: 'Colinas Nebulosas',
    data: '2026-12-25',
    leituras: 5120,
    totalComentarios: 904,
    tags: ['ponte', 'testemunho'],
    corpo: [
      { tipo: 'p', texto: 'Eu estava na ponte naquela noite, voltando do turno. A primeira sirene tocou antes de qualquer tiro. Eu sei porque estava olhando para o relógio, pensando que ia perder o último ônibus.' },
      { tipo: 'p', texto: 'Depois vieram os tiros, o fogo, a correria. O que ninguém conta é o intervalo: quase uma hora em que ficamos escondidos atrás de um carro, esperando alguém chegar. Quem chegou primeiro não vestia farda.' },
      { tipo: 'p', texto: 'Não estou dizendo isso para brigar com ninguém. Estou dizendo porque, se eu ficar calado, a versão deles vira a única.' },
    ],
    comentarios: [
      com('há 3 h', 'Eu estava no mesmo ônibus. Confirmo o horário.'),
      com('há 2 h', 'Obrigada por escrever. Muita gente tem medo.'),
    ],
  },
  {
    id: 'herois-de-comercial',
    titulo: 'Herói de comercial, vigilante de rua',
    autor: 'pedro.vale',
    bairro: 'Vale Escarlate',
    data: '2026-12-24',
    leituras: 4210,
    totalComentarios: 531,
    tags: ['heróis', 'propaganda'],
    imagem: 'heroi.jpg',
    corpo: [
      { tipo: 'p', texto: 'Cresci vendo herói em outdoor. Hoje, quando um deles passa por aqui, é porque tem câmera junto. Na refinaria, onde meu pai trabalha, nunca apareceu nenhum.' },
      { tipo: 'p', texto: 'Vigilante, pelo menos, aparece quando ninguém está filmando. Foi um deles que tirou meu vizinho de dentro de um galpão em chamas no mês passado. Não deu entrevista, não pediu patrocínio, não deixou nome.' },
      { tipo: 'citacao', texto: 'Herói de comercial tem contrato. Vigilante tem rua.' },
      { tipo: 'p', texto: 'Podem chamar de criminoso. Eu chamo de gente que aparece.' },
    ],
    comentarios: [
      com('há 5 h', 'Meu pai também nunca viu herói nenhum por aí.'),
      com('há 4 h', 'Vigilante nenhum me ajudou. Não generaliza.'),
      com('há 3 h', 'Então conta o que aconteceu com você.', true),
    ],
  },
  {
    id: 'filha-e-a-farda',
    titulo: 'Minha filha tem medo da farda',
    autor: 'dona_nair',
    bairro: 'Centro',
    data: '2026-12-23',
    leituras: 2890,
    totalComentarios: 318,
    tags: ['família', 'farda'],
    corpo: [
      { tipo: 'p', texto: 'Minha filha tem sete anos e já sabe diferenciar o barulho do carro da F.A.I. do carro do lixo. Quando ouve o primeiro, entra debaixo da mesa.' },
      { tipo: 'p', texto: 'Eu tento explicar que eles estão ali para proteger. Ela pergunta: proteger quem, mãe? Eu não sei responder sem mentir.' },
      { tipo: 'p', texto: 'Moro no Centro, a vitrine da cidade. Se aqui já é assim, imagino como seja onde ninguém tira foto.' },
    ],
    comentarios: [
      com('há 6 h', 'Minha sobrinha faz igual. Parte o coração.'),
      com('há 5 h', 'Abraço, dona Nair.', true),
    ],
  },
  {
    id: 'servi-na-fai',
    titulo: 'Servi na F.A.I. e saí calado',
    autor: 'ex_agente_k',
    bairro: 'Porto Sombrio',
    data: '2026-12-22',
    leituras: 7340,
    totalComentarios: 1120,
    tags: ['F.A.I.', 'ex-agente'],
    corpo: [
      { tipo: 'p', texto: 'Servi por seis anos. Não vou dizer onde, nem em qual divisão, mas vou dizer que acreditei no que fazíamos. Até o dia em que recebi ordem para esperar.' },
      { tipo: 'p', texto: 'Esperar enquanto o chamado ainda estava aberto. Esperar enquanto o rádio pedia reforço. A justificativa vinha sempre pronta: protocolo, avaliação de risco, janela operacional.' },
      { tipo: 'p', texto: 'Saí sem escândalo e sem rescisão. Escrevo aqui porque ninguém lá dentro vai escrever. Se alguém ainda estiver ouvindo, saiba que dá para sair.' },
    ],
    comentarios: [
      com('há 8 h', 'Coragem não falta pra quem escreve isso.'),
      com('há 7 h', 'Prova nenhuma. Qualquer um escreve qualquer coisa aqui.'),
      com('há 6 h', 'Quem tem medo de nome é quem tem o que esconder.', true),
    ],
  },
  {
    id: 'refinaria-nao-dorme',
    titulo: 'A refinaria não dorme, a gente também não',
    autor: 'ferro_velho_88',
    bairro: 'Vale Escarlate',
    data: '2026-12-21',
    leituras: 3120,
    totalComentarios: 402,
    tags: ['vale escarlate', 'saúde'],
    imagem: 'refinaria.jpg',
    corpo: [
      { tipo: 'p', texto: 'A refinaria não dorme, e a gente também não. O ar do Vale tem gosto de metal desde que me entendo por gente, e todo ano prometem filtro novo.' },
      { tipo: 'p', texto: 'Dizem que a F.A.I. protege as fábricas. Protege, sim. Já vi viatura parada quatro horas na porta de um galpão e nenhuma na porta do posto de saúde.' },
      { tipo: 'p', texto: 'Não quero esmola. Quero ar limpo e um posto médico que funcione de madrugada.' },
    ],
    comentarios: [
      com('há 9 h', 'Meu filho tem asma desde que nos mudamos pro Vale.'),
      com('há 8 h', 'Posto de madrugada seria o mínimo.', true),
    ],
  },
  {
    id: 'quem-paga-a-ordem',
    titulo: 'Quem paga a conta da ordem?',
    autor: 'lia_do_porto',
    bairro: 'Porto Sombrio',
    data: '2026-12-20',
    leituras: 2540,
    totalComentarios: 276,
    tags: ['porto sombrio', 'dinheiro'],
    corpo: [
      { tipo: 'p', texto: 'Toda vez que anunciam reforço de patrulha, o aluguel das barracas do cais sobe. Ninguém explica a relação, mas ela existe.' },
      { tipo: 'p', texto: 'A ordem custa dinheiro. Quem paga é quem tem barraca, quem vende café, quem não tem advogado. Quem lucra é quem nunca precisou abrir a carteira para ver o preço.' },
      { tipo: 'citacao', texto: 'A conta da ordem sempre chega primeiro para quem tem menos.' },
      { tipo: 'p', texto: 'Se vão reforçar a segurança, que mostrem também para onde vai o dinheiro. A gente só quer saber.' },
    ],
    comentarios: [
      com('há 10 h', 'O aluguel da minha banca subiu duas vezes este ano.'),
      com('há 9 h', 'Aqui também. Ninguém explica.', true),
    ],
  },
]