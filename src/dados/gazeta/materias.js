// CONTEÚDO TEMPORÁRIO. Os campos já imitam o que virá do Sanity.
// "data" é a data real de publicação; o site soma 51 anos ao exibir.
export const editorias = {
  politica: 'Política',
  seguranca: 'Segurança',
  economia: 'Economia',
  cultura: 'Cultura',
}

const materia = (id, editoria, data, titulo, resumo, imagem, extra = {}) => ({
  id, editoria, data, titulo, resumo, imagem,
  autor: 'Redação',
  corpo: [resumo, 'Texto de exemplo. A reportagem completa será publicada pela redação.'],
  comentarios: [],
  ...extra,
})

export const materias = [
  materia('wilder-lidera', 'politica', '2026-12-27',
    'Wilder assume a liderança na corrida por Comissário da F.A.I.',
    'Comandante desponta como favorito nas pesquisas para o cargo estratégico.',
    'wilder.jpg', {
      legenda: 'Wilder durante discurso oficial na Praça da Unidade.',
      corpo: [
        'Levantamento do Instituto VeriData mostra o Comandante Wilder com 52,4% das intenções de voto, seguido pelo Inspetor Rourke e pela Delegada Arlen Sykes.',
        'A votação para a escolha do novo Comissário será realizada em sessão extraordinária do Conselho de Segurança nas próximas semanas.',
      ],
      citacao: 'Não busco o cargo por ambição pessoal, mas porque a Cidadela merece uma liderança firme.',
      comentarios: [
        { nome: 'Anônimo', tempo: 'há 42 min', texto: 'Comentário de leitor fictício.' },
        { nome: 'Anônimo', tempo: 'há 30 min', texto: 'Resposta a esse comentário.', resposta: true },
      ],
    }),
  materia('ataque-ponte', 'seguranca', '2026-12-26',
    'Ataque na ponte deixa caos na região central',
    'Três Vigilantes conseguiram fugir durante o confronto.', 'ponte.jpg'),
  materia('inflacao', 'economia', '2026-12-25',
    'Inflação desacelera e traz alívio à Zona Sul',
    'Entenda o que influenciou a queda no custo de vida.'),
  materia('festival', 'cultura', '2026-12-24',
    'Festival promete agitar o Porto Sombrio',
    'Shows, exposições e batalhas de rima no fim de semana.'),
  materia('sessao-conselho', 'politica', '2026-12-23',
    'Conselho de Segurança marca sessão extraordinária',
    'Votação para o novo Comissário deve ocorrer nas próximas semanas.', 'wilder-rosto.jpg'),
  materia('faixas-praca', 'politica', '2026-12-22',
    'Faixas tomam a Praça da Unidade',
    'Apoiadores e críticos acompanham a disputa pelo cargo.', 'faixas.jpg'),
].sort((a, b) => b.data.localeCompare(a.data))