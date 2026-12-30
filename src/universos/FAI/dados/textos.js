// Textos fixos da F.A.I. (provisórios).

// Troque para 'amarelo' ou 'vermelho' conforme a campanha.
export const estadoAtual = 'amarelo'

export const estados = {
  verde: { nome: 'Estado Verde', texto: 'Rotina normal de patrulhamento.' },
  amarelo: { nome: 'Estado Amarelo', texto: 'Atenção redobrada: há fugitivos em direção a Etheria.' },
  vermelho: { nome: 'Estado Vermelho', texto: 'Ameaça de nível máximo. Busque abrigo e siga as ordens dos agentes.' },
}

export const comunicados = [
  { data: '2026-12-29', titulo: 'Recompensa por Vigilantes do confronto na ponte', texto: 'Informações que levem à captura dos três foragidos serão recompensadas.' },
  { data: '2026-12-28', titulo: 'Fronteiras com patrulhamento reforçado', texto: 'Após a invasão em Aphelia, veículos e cargas poderão ser inspecionados.' },
  { data: '2026-12-27', titulo: 'Abertura de cadastro para informantes', texto: 'Moradores podem colaborar com sigilo por meio do canal oficial.' },
]

export const numeros = [
  ['2.340', 'profissionais de segurança'],
  ['24h', 'central de denúncias'],
  ['4', 'divisões operacionais'],
  ['7', 'regiões atendidas'],
]

export const divisoes = [
  { sigla: 'PT', nome: 'Patrulha Tática', texto: 'Presença nas ruas, controle de divisas e primeira resposta.' },
  { sigla: 'CT', nome: 'Contenção', texto: 'Equipes blindadas treinadas para deter Inumanos com o menor dano possível.' },
  { sigla: 'IN', nome: 'Inteligência', texto: 'Monitoramento, investigação e classificação de ameaças.' },
  { sigla: 'EN', nome: 'Engenharia', texto: 'Desenvolve e mantém os equipamentos de contenção e os drones.' },
]

export const historia = [
  { marco: 'Antes dos heróis', titulo: 'Uma cidade esquecida', texto: 'Há mais de cinquenta anos, Etheria era uma das regiões mais pobres do país. Gangues controlavam bairros inteiros e a polícia não tinha meios para reagir.' },
  { marco: 'O Guardião', titulo: 'Titã', texto: 'Quando parte do Distrito de Ferro foi destruída, um homem passou três dias retirando pessoas dos escombros. Etheria voltou a ter esperança.' },
  { marco: 'Era dos Heróis', titulo: 'Programa Nacional de Heróis', texto: 'Registros, treinamentos e contratos trouxeram investimentos e crescimento. Trouxeram também disputas, fama e corrupção.' },
  { marco: 'A reação', titulo: 'Associação dos Vilões', texto: 'Criminosos se organizaram e a cidade virou campo de guerra.' },
  { marco: 'A fundação', titulo: 'Nasce a F.A.I.', texto: 'Após o Massacre da Força-Tarefa Antiterrorismo, no qual centenas de agentes morreram, o Governo criou uma força preparada para enfrentar qualquer Inumano.' },
  { marco: 'Hoje', titulo: 'Ordem em primeiro lugar', texto: 'Com equipes especializadas e tecnologia de contenção, a F.A.I. atua para que nenhum cidadão dependa de justiceiros para se sentir seguro.' },
]

export const escala = [
  [0, 'Humano comum', 'Nenhuma'], [1, 'Inumano menor', 'Individual'], [2, 'Operacional', 'Pequenas equipes'],
  [3, 'Tático', 'Bairro'], [4, 'Elite', 'Cidade pequena'], [5, 'Especial', 'Cidade grande'],
  [6, 'Catastrófico', 'Estado'], [7, 'Apocalíptico', 'País'], [8, 'Evento de extinção', 'Mundial'],
]

export const classes = [
  ['H', 'Herói Registrado'], ['V', 'Vigilante'], ['T', 'Terrorista'], ['N', 'Neutro'], ['E', 'Em observação'],
]

export const requisitos = [
  'Ter 18 anos ou mais',
  'Conduta moral ilibada',
  'Avaliação física e psicológica',
  'Teste de habilidades',
]
