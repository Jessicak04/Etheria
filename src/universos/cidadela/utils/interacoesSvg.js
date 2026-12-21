
const NS_SVG = 'http://www.w3.org/2000/svg'

// ======================================================
// CRIAR CADEADO SOBRE UM TERRITÓRIO DO SVG
// ======================================================

function adicionarCadeado(svg, elemento) {

  // Evita criar o mesmo cadeado mais de uma vez.
  if (elemento.dataset.cadeadoAdicionado === 'true') {
    return
  }

  const caixa = elemento.getBBox()

  if (!caixa.width || !caixa.height) return

  // Centro do território.
  const x = caixa.x + caixa.width / 2
  const y = caixa.y + caixa.height / 2

  // Tamanho proporcional ao território.
  const escala = Math.min(
    caixa.width,
    caixa.height
  ) * 0.075 / 30

  const grupo = svg.createElementNS(NS_SVG, 'g')

  grupo.setAttribute(
    'transform',
    `translate(${x} ${y}) scale(${escala}) translate(-15 -15)`
  )

  grupo.setAttribute('pointer-events', 'none')
  grupo.setAttribute('aria-hidden', 'true')
  grupo.setAttribute('class', 'cadeado-territorio')

  // Fundo escuro para destacar o símbolo.
  const fundo = svg.createElementNS(NS_SVG, 'circle')
  fundo.setAttribute('cx', '15')
  fundo.setAttribute('cy', '15')
  fundo.setAttribute('r', '21')
  fundo.setAttribute('fill', '#080d18')
  fundo.setAttribute('fill-opacity', '0.85')
  fundo.setAttribute('stroke', '#ffffff')
  fundo.setAttribute('stroke-opacity', '0.8')
  fundo.setAttribute('stroke-width', '1.5')

  // Arco superior do cadeado.
  const arco = svg.createElementNS(NS_SVG, 'path')
  arco.setAttribute('d', 'M9 13V9a6 6 0 0 1 12 0v4')
  arco.setAttribute('fill', 'none')
  arco.setAttribute('stroke', '#ffffff')
  arco.setAttribute('stroke-width', '3')
  arco.setAttribute('stroke-linecap', 'round')

  // Corpo do cadeado.
  const corpo = svg.createElementNS(NS_SVG, 'rect')
  corpo.setAttribute('x', '6')
  corpo.setAttribute('y', '12')
  corpo.setAttribute('width', '18')
  corpo.setAttribute('height', '15')
  corpo.setAttribute('rx', '2.5')
  corpo.setAttribute('fill', '#ffffff')

  // Fechadura.
  const fechadura = svg.createElementNS(NS_SVG, 'circle')
  fechadura.setAttribute('cx', '15')
  fechadura.setAttribute('cy', '19')
  fechadura.setAttribute('r', '2')
  fechadura.setAttribute('fill', '#263244')

  grupo.appendChild(fundo)
  grupo.appendChild(arco)
  grupo.appendChild(corpo)
  grupo.appendChild(fechadura)

  // Adiciona o cadeado por cima do desenho.
  svg.documentElement.appendChild(grupo)

  elemento.dataset.cadeadoAdicionado = 'true'
}


// ======================================================
// CONFIGURAR INTERAÇÕES DOS SVGs ORIGINAIS
//
// Recebe as informações do componente Cidadela
// e retorna a função utilizada no onLoad do <object>.
// ======================================================

export function criarConfiguradorMapa({
  nivel,
  abrir,
  abrirRegiao,
  setSel
}) {

  return function configurarMapa(event) {

    // Documento interno do SVG carregado.
    const svg = event.currentTarget.contentDocument

    // Interrompe caso o documento não esteja disponível.
    if (!svg) return

    // Identifica qual mapa está sendo exibido.
    const mapaPais = nivel === null

    // Relaciona os IDs internos do SVG aos IDs
    // utilizados em dados/mapas.js.
    const regioes = mapaPais
      ? {
          'layer14': 'ether',
          'layer17': 'zona-fria',
          'layer9': 'central',
          'g145': 'brook-west',
          'layer7': 'arkan',
          'layer8': 'cidadela',
          'layer2': 'porto-sombrio',
        }
      : {
          'g424': 'zonas-cinzentas',
          'g2411': 'colinas',
          'g893': 'centro',
          'g3176': 'vale',
        }

    // Cria os estilos de interação dentro do SVG.
    // Isso não altera o arquivo original.
    if (!svg.getElementById('estilos-interacao-etheria')) {

      const estilo = svg.createElementNS(NS_SVG, 'style')

      estilo.id = 'estilos-interacao-etheria'

      estilo.textContent = `
        .regiao-interativa {
          cursor: pointer;
          transition: filter 0.2s ease;
        }

        .regiao-interativa.regiao-hover {
          filter: brightness(1.2)
            drop-shadow(0 0 7px #ffffff);
        }

        .regiao-interativa.regiao-selecionada {
          filter: brightness(1.15)
            drop-shadow(0 0 5px #ffffff);
        }
      `

      svg.documentElement.appendChild(estilo)
    }

    // Configura cada território individualmente.
    Object.entries(regioes).forEach(([svgId, idRegiao]) => {

      // Localiza o grupo correspondente no SVG.
      const elemento = svg.getElementById(svgId)

      // Ignora grupos que não forem encontrados.
      if (!elemento) return

      // ----------------------------------------------
      // PRIMEIRO NÍVEL: REGIÕES BLOQUEADAS
      // ----------------------------------------------

      if (mapaPais && idRegiao !== 'cidadela') {

        adicionarCadeado(svg, elemento)

        elemento.style.cursor = 'pointer'

        elemento.setAttribute(
          'aria-label',
          `${idRegiao} (bloqueado)`
        )
      }

      // Evita adicionar os mesmos eventos mais de uma vez.
      if (elemento.dataset.interacaoConfigurada === 'true') {
        return
      }

      elemento.dataset.interacaoConfigurada = 'true'

      // Adiciona a classe responsável pelos estilos.
      elemento.classList.add('regiao-interativa')

      // Guarda o ID correspondente aos dados do mapa.
      elemento.setAttribute('data-regiao', idRegiao)

      // Efeito ao passar o mouse.
      elemento.addEventListener('pointerenter', () => {
        elemento.classList.add('regiao-hover')
      })

      // Remove o efeito ao retirar o mouse.
      elemento.addEventListener('pointerleave', () => {
        elemento.classList.remove('regiao-hover')
      })

      // Clique: seleciona a região.
      elemento.addEventListener('click', () => {

        // Remove a seleção visual anterior.
        svg.querySelectorAll('.regiao-selecionada').forEach(el => {
          el.classList.remove('regiao-selecionada')
        })

        // Destaca visualmente a região clicada.
        elemento.classList.add('regiao-selecionada')

        // Atualiza a seleção no React.
        setSel(idRegiao)
      })

      // Duplo clique: avança para o próximo nível.
      elemento.addEventListener('dblclick', e => {

        e.preventDefault()
        e.stopPropagation()

        if (mapaPais && idRegiao === 'cidadela') {
          abrir(idRegiao)
        }

        if (!mapaPais) {
          abrirRegiao(idRegiao)
        }
      })
    })
  }
}
