// CONTEÚDO QUE CRESCE COM A CAMPANHA (matérias, clima, comentários, procurados).
// Depois, é aqui que o Sanity entra no lugar. Os mapas ficam em dados/mapas.js.
import { lorem } from './textos'
const corpo = [lorem, lorem] // parágrafos de exemplo

// Matérias da Gazeta
export const gazeta = [
  { id: 1, cat: 'Economia', titulo: 'Título da matéria 1', sub: 'Subtítulo da matéria', autor: 'Fulano', data: '14/09/2077', corpo },
  { id: 2, cat: 'Cidade', titulo: 'Título da matéria 2', sub: 'Subtítulo da matéria', autor: 'Fulano', data: '14/09/2077', corpo },
  { id: 3, cat: 'Segurança', titulo: 'Título da matéria 3', sub: 'Subtítulo da matéria', autor: 'Fulano', data: '14/09/2077', corpo },
]

// Clima fictício da Gazeta (preencha à mão)
export const clima = {
  hora: '11:00h', temp: '26°C', estado: 'Ensolarado', min: '15°', max: '27°', chuva: '12%', vento: '3 km/h',
  proximos: [
    { dia: '15 Qui', min: '17°', max: '23°', nota: 'Chuva fraca' },
    { dia: '16 Sex', min: '17°', max: '23°', nota: 'Chuva fraca' },
  ],
}

// Investigações da Resistência
export const resistencia = [
  { id: 1, cat: 'Investigações', titulo: 'Título da investigação 1', sub: 'Subtítulo', autor: 'Notícia Real – Cidadela', data: '14/09/2077', corpo },
  { id: 2, cat: 'Investigações', titulo: 'Título da investigação 2', sub: 'Subtítulo', autor: 'Notícia Real – Cidadela', data: '13/09/2077', corpo },
  { id: 3, cat: 'Investigações', titulo: 'Título da investigação 3', sub: 'Subtítulo', autor: 'Notícia Real – Cidadela', data: '12/09/2077', corpo },
]

// Opiniões da Resistência (o "sub" mostra visualizações e curtidas)
export const opinioes = [
  { id: 1, titulo: 'Título da opinião 1', sub: '6.986 visualizações | 1.689 curtidas', autor: 'Nickname', data: '14/09/2077', corpo },
  { id: 2, titulo: 'Título da opinião 2', sub: '3.685 visualizações | 685 curtidas', autor: 'Nickname', data: '13/09/2077', corpo },
]

// Comentários fictícios; "respostas" é opcional e pode aninhar
export const comentarios = [
  { nome: 'Anônimo', tempo: 'há 42 min', texto: 'Comentário de leitor fictício.',
    respostas: [{ nome: 'Anônimo', tempo: 'há 30 min', texto: 'Resposta a esse comentário.' }] },
  { nome: 'Anônimo', tempo: 'há 35 min', texto: 'Outro comentário de leitor fictício.' },
]

// Procurados da F.A.I. (cada um tem dossiê em /fai/procurados/<slug>)
export const procurados = [
  { slug: 'pele-de-cobre', nome: 'Pele de Cobre', ficha: { Codinome: 'Pele de Cobre', Classe: 'Vigilante (V)', Nível: '—', Status: 'Ativo' }, historia: lorem },
  { slug: 'garras-de-urso', nome: 'Garras de Urso', ficha: { Codinome: 'Garras de Urso', Classe: 'Vigilante (V)', Nível: '—', Status: 'Ativo' }, historia: lorem },
  { slug: 'mascara-de-gas', nome: 'Máscara de Gás', ficha: { Codinome: 'Máscara de Gás', Classe: 'Vigilante (V)', Nível: '—', Status: 'Ativo' }, historia: lorem },
]
