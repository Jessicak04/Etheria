// CONTEÚDO TEMPORÁRIO, baseado nas edições 7.842, 7.843 e 7.845.
// "data" é a data real de publicação; o site soma 51 anos ao exibir.
// A ordem é automática: as 3 mais novas vão para o destaque do Início.
// Sem "imagem", aparece a foto padrão (public/telaVazia.png).
export const editorias = {
  politica: 'Política',
  seguranca: 'Segurança',
  economia: 'Economia',
  cultura: 'Cultura',
}

const materia = (id, editoria, data, titulo, resumo, corpo, extra = {}) => ({
  id, editoria, data, titulo, resumo, corpo,
  autor: 'Redação', comentarios: [], ...extra,
})

export const materias = [
  materia('wilder-lidera', 'politica', '2026-12-29',
    'Wilder assume a liderança na corrida por Comissário da F.A.I.',
    'Comandante desponta como favorito nas pesquisas internas e externas para o cargo estratégico.', [
      'Levantamento exclusivo do Instituto VeriData mostra que o Comandante Wilder lidera com folga a corrida pelo cargo de Comissário da F.A.I., órgão máximo de segurança da Cidadela. A pesquisa ouviu 2.340 profissionais da segurança, líderes comunitários e cidadãos.',
      'Wilder obteve 52,4% das intenções de voto, seguido pelo Inspetor Rourke, com 18,7%, e pela Delegada Arlen Sykes, com 14,3%. Outros nomes somaram 14,6%.',
      'A escolha será feita em sessão extraordinária do Conselho de Segurança nas próximas semanas.',
    ], {
      citacao: 'Não busco o cargo por ambição pessoal, mas porque a Cidadela merece uma liderança firme.',
      comentarios: [
        { nome: 'Anônimo', tempo: 'há 42 min', texto: 'Finalmente alguém com pulso firme.' },
        { nome: 'Anônimo', tempo: 'há 30 min', texto: 'Firme com quem? É essa a pergunta.', resposta: true },
      ],
    }),
  materia('ataque-ponte', 'seguranca', '2026-12-29',
    'Ataque na ponte: confronto entre Desalmados e Vigilantes deixa caos na região central',
    'Tiroteio, explosões e perseguições marcaram a noite. Três Vigilantes conseguiram fugir.', [
      'Por volta das 2h47 da madrugada, um violento confronto tomou a Ponte da Cidadela, principal ligação entre os distritos Central e Sul. De um lado estava o grupo criminoso Os Desalmados; do outro, Vigilantes ainda não identificados.',
      'A F.A.I. enviou reforços táticos e conteve a situação em cerca de 40 minutos. Três Vigilantes atravessaram o rio e desapareceram nas áreas industriais.',
      'A corporação oferece 30 mil créditos por informações sobre os foragidos: um homem de pele acobreada, um de garras metálicas e um de máscara de gás.',
    ]),
  materia('inflacao-desacelera', 'economia', '2026-12-29',
    'Inflação desacelera e traz alívio para famílias da Zona Sul',
    'Entenda os fatores que influenciaram a queda no custo de vida.', [
      'Depois de meses de alta, o índice de preços da Cidadela perdeu força, com reflexo sentido primeiro nos mercados da Zona Sul.',
      'Analistas apontam a regularização das entregas pelo porto e a queda no preço do combustível como os principais motivos.',
      'O Banco Central de Etheria recomenda cautela: o alívio ainda precisa se confirmar nas próximas medições.',
    ]),
  materia('obras-centro', 'economia', '2026-12-29',
    'Obras no Centro Comercial entram na fase final',
    'Nova estrutura promete gerar 3 mil empregos diretos na região.', [
      'As equipes trabalham agora no acabamento das galerias e nos acessos ao transporte público.',
      'A administração estima 3 mil empregos diretos quando todas as lojas estiverem abertas.',
      'Comerciantes vizinhos esperam mais movimento, mas pedem segurança reforçada no entorno.',
    ]),
  materia('seguranca-dever', 'politica', '2026-12-29',
    'Opinião: segurança é dever de todos',
    'Artigo analisa como a colaboração da população é essencial para combater o crime organizado.', [
      'Nenhuma força de segurança enxerga cada beco da cidade. Quem vive no bairro percebe primeiro o que mudou.',
      'Denunciar pelos canais oficiais, sem agir por conta própria, encurta o tempo de resposta e evita novas vítimas.',
      'Colaborar também é cobrar: a população tem o direito de saber o que foi feito com cada denúncia.',
    ], { autor: 'Coluna de Opinião' }),
  materia('festival-porto', 'cultura', '2026-12-29',
    'Festival da Resistência promete agitar o Porto Sombrio neste fim de semana',
    'Shows, exposições e batalhas de rima marcam o evento gratuito.', [
      'Os antigos armazéns do cais vão virar palco, galeria e arena de rima durante o fim de semana.',
      'A programação é gratuita e reúne artistas independentes de vários distritos.',
      'A organização orienta o público a chegar cedo, já que a neblina costuma atrasar o transporte na região.',
    ]),
  materia('invasao-aphelia', 'seguranca', '2026-12-28',
    'Invasão à Penitenciária de Aphelia termina em batalha contra o Herói Nº 1',
    'Intervenção de Cyclo conteve a fuga em massa, mas alguns criminosos seguem em direção a Etheria.', [
      'Um grupo fortemente armado invadiu a Penitenciária Central de Aphelia para libertar criminosos de alta periculosidade. A ação durou quase quarenta minutos.',
      'Testemunhas afirmam que Cyclo, o Herói Nº 1 de Etheria, agiu sozinho, neutralizou os invasores e impediu que a maioria dos detentos deixasse a unidade. As autoridades o descrevem como um Titã, e sua identidade permanece em sigilo.',
      'Parte dos fugitivos foi vista seguindo para Etheria. A F.A.I. elevou o nível de alerta.',
    ]),
  materia('fai-fronteiras', 'seguranca', '2026-12-28',
    'F.A.I. reforça patrulhamento nas fronteiras de Etheria',
    'Postos avançados foram ativados após indícios de movimentação de fugitivos.', [
      'A medida responde à fuga registrada em Aphelia e concentra equipes nas principais vias de entrada.',
      'Veículos e cargas podem passar por inspeção, o que deve deixar o trânsito mais lento nas divisas.',
      'A corporação pede que a população não intervenha, mantenha distância de suspeitos e avise o canal oficial.',
    ]),
  materia('comercio-zona-cinzenta', 'economia', '2026-12-28',
    'Comércio da Zona Cinzenta reage às novas medidas',
    'Empresários cobram mais segurança e criticam falta de investimentos.', [
      'Donos de lojas dizem que as novas regras aumentaram os custos sem mudar a realidade das ruas.',
      'A principal queixa é o fechamento antecipado por medo de assaltos, que derruba as vendas da noite.',
      'Uma comissão de comerciantes pretende levar um pedido formal de investimentos ao Conselho.',
    ]),
  materia('setor-nobre', 'economia', '2026-12-28',
    'Etheria inicia expansão do setor nobre',
    'Investimentos privados na região central ultrapassam 42 bilhões de créditos.', [
      'Novos complexos residenciais, centros empresariais e espaços de luxo já estão em construção.',
      'Segundo a Prefeitura, o projeto deve gerar mais de 180 mil empregos diretos e indiretos em cinco anos.',
      'Críticos questionam por que o mesmo ritmo de obras não chega à parte baixa da cidade.',
    ]),
  materia('convocacao-herois', 'politica', '2026-12-28',
    'Convocação abre inscrições para novos Heróis Registrados',
    'Agência Nacional de Segurança anuncia novo ciclo de seleção para o Registro Oficial de Heróis.', [
      'O programa da A.N.S. busca identificar e treinar pessoas com habilidades especiais para atuar contra ameaças de alto risco.',
      'É preciso ter mais de 18 anos, conduta ilibada e passar por avaliação física, psicológica e testes de habilidade.',
      'As inscrições começam na próxima semana.',
    ]),
  materia('viver-com-medo', 'politica', '2026-12-28',
    'Opinião: até quando vamos viver com medo?',
    'Artigo analisa os impactos da violência e a invisibilidade dos problemas reais da população.', [
      'O medo mudou a rotina: horários, caminhos e até conversas passaram a ser calculados.',
      'Enquanto os grandes confrontos ganham manchetes, falta de luz, transporte e trabalho seguem sem resposta.',
      'Segurança que não olha para essas causas apenas adia o próximo susto.',
    ], { autor: 'Coluna de Opinião' }),
  materia('liga-cidadela', 'cultura', '2026-12-28',
    'Liga Cidadela tem rodada marcada por confusões e suspensões',
    'Três partidas foram interrompidas após brigas entre torcidas.', [
      'O que deveria ser uma noite de esporte terminou com arquibancadas esvaziadas e jogos parados.',
      'A organização da Liga suspendeu as partidas e avalia punições aos clubes envolvidos.',
      'As novas datas serão anunciadas depois de uma reunião com a segurança dos estádios.',
    ]),
  materia('wilder-comicio', 'politica', '2026-12-27',
    'Proposta de fortalecimento da F.A.I. é apresentada por Wilder em grande comício',
    'Wilder promete acabar com a “crise dos Vigilantes” e devolver a ordem à Cidadela.', [
      'Mais de 10 mil pessoas acompanharam o discurso nas Colinas Nebulosas, segundo a equipe de Wilder.',
      'A proposta prevê mais recursos, treinamento e presença da F.A.I. nos bairros. Líderes comunitários disseram que finalmente alguém ouve as vozes esquecidas.',
      'Críticos alertam que o plano pode ampliar o controle do Estado sobre comunidades já sufocadas pela desigualdade.',
    ], { citacao: 'Um herói sem registro não passa de um criminoso. A lei existe para todos.' }),
  materia('slasher', 'seguranca', '2026-12-27',
    'Vigilante Slasher é investigado após ataques a quadrilha no Distrito de Ferro',
    'Alvo foram armazéns e pontos de distribuição da organização Coroas de Lata.', [
      'Segundo a Polícia da Cidadela, Slasher deixou um rastro de feridos e prejuízos materiais nas ações contra a quadrilha.',
      'Parte dos moradores comemorou. Para a F.A.I., o Vigilante age fora da lei e deve ser tratado como criminoso.',
      'Slasher segue foragido.',
    ], { citacao: 'A justiça não pode ser feita com sangue nas mãos e máscara no rosto.' }),
  materia('inflacao-recorde', 'economia', '2026-12-27',
    'Inflação atinge maior índice dos últimos 7 anos',
    'Custo de vida nas zonas baixas pressiona ainda mais as famílias.', [
      'Alimentos, energia e aluguel puxaram o índice para o maior patamar em sete anos.',
      'O impacto é maior nas zonas baixas, onde quase toda a renda vai para despesas básicas.',
      'Feiras comunitárias e trocas entre vizinhos voltaram a crescer como forma de economizar.',
    ]),
  materia('linhas-onibus', 'economia', '2026-12-27',
    'Novas linhas de ônibus conectam Zona Fria ao Centro',
    'Medida visa melhorar a mobilidade, mas usuários ainda reclamam.', [
      'As novas rotas reduzem o número de baldeações para quem trabalha na região central.',
      'Passageiros relatam intervalos longos e veículos cheios nos horários de pico.',
      'A operadora afirma que vai ajustar a frota após os primeiros dias.',
    ]),
  materia('seguranca-autoritarismo', 'politica', '2026-12-27',
    'Opinião: segurança ou autoritarismo?',
    'Os limites entre proteção e controle na proposta da F.A.I.', [
      'Mais patrulhas podem salvar vidas. Sem fiscalização, também podem calar quem discorda.',
      'A proposta precisa dizer quem vigia os vigias e como um abuso será denunciado.',
      'A cidade não deveria ter de escolher entre viver segura e viver livre.',
    ], { autor: 'Coluna de Opinião' }),
  materia('festival-arte', 'cultura', '2026-12-27',
    'Festival da Resistência celebra a arte das ruas da Cidadela',
    'Música, grafite e dança tomam conta do Porto Sombrio neste fim de semana.', [
      'Muros do cais serão pintados ao vivo por artistas convidados e moradores.',
      'Rodas de dança e apresentações musicais ocupam as ruas do fim da tarde até a noite.',
      'Para os organizadores, o festival mostra que o distrito é mais do que aparece nas páginas policiais.',
    ]),
  materia('alerta-cidadao', 'seguranca', '2026-12-27',
    'Alerta da F.A.I.: criminosos perigosos estão foragidos',
    'Saiba como agir se avistar indivíduos suspeitos ou atividades incomuns.', [
      'Alguns dos criminosos mais perigosos do país não foram localizados.',
      'Não intervenha, mantenha distância e comunique imediatamente a F.A.I. pelo canal oficial.',
      'A corporação lembra que a segurança da cidade depende de todos.',
    ]),
].sort((a, b) => b.data.localeCompare(a.data))