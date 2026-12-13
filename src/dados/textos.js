// TODOS OS TEXTOS FIXOS DO SITE. Edite aqui, sem mexer nos componentes.
export const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.'

// Menu entre universos (aparece em todas as páginas)
export const universos = [
  { to: '/cidadela', nome: 'Cidadela' },
  { to: '/jornal-oficial', nome: 'Gazeta' },
  { to: '/resistencia', nome: 'Resistência' },
  { to: '/fai', nome: 'F.A.I' },
]

export const T = {
  gazeta: {
    nome: 'Gazeta da Cidade',
    sub: 'Verdade – Independência – Compromisso com a cidadania',
    rodape: 'Verdade – Independência – Compromisso com a cidadania',
    data: 'Quarta-feira, 14 de setembro de 2077',
  },
  resistencia: {
    nome: 'Notícia Real – Cidadela',
    sub: 'A verdade não precisa de autorização',
    rodape: 'A verdade é resistência. Não aceitamos narrativas impostas. Apoie o jornalismo independente.',
    ticker: 'Texto de última hora passando aqui   •   Outro texto de última hora   •   ',
    junte: { titulo: 'A verdade é resistência', texto: lorem },
    apoio: { titulo: 'Apoie o jornalismo livre', texto: 'Sem censura. Só a verdade.', botao: 'Apoie agora' },
  },
  fai: {
    nome: 'F.A.I',
    sub: 'Força de Apoio à Integridade',
    rodape: 'Governo da Cidadela – Diretoria de Segurança | Denúncias 24h',
    lema: 'Segurança – Respeito – Proteção',
    intro: lorem,
    historia: lorem,
    contato: lorem,
    candidatura: 'As próximas datas para se candidatar serão divulgadas aqui. ' + lorem,
  },
  cidadela: {
    nome: 'Cidadela',
    sub: 'Governo da Cidadela | Departamento de planejamento urbano | Mapa oficial da metrópole',
    rodape: 'Governo da Cidadela',
  },
}
