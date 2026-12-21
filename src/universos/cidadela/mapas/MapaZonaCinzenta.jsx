export default function MapaZonaCinzenta({
  pinos,
  pinoSel,
  onPino
}) {

  const configurarMapa = event => {

    // Documento interno do SVG.
    const svg = event.currentTarget.contentDocument

    if (!svg) return

    // IDs reais dos grupos no SVG, associados à ordem
    // dos pontos de interesse.
    const grupos = {
      'g3-6-1': 0, // ponto1: Fábricas Abandonadas
      'g3-6-8': 1, // ponto2: Apartamentos do Subúrbio
      'g3-6-7': 2, // ponto3: Escola Comunitária
      'g3-6-6': 3, // ponto4: Clube Eclipse
      'g3-6-3': 4, // ponto5: Bar da Esquina
      'g3-6': 5,   // ponto6: Estação de Ônibus
    }

    // Estilos de interação dentro do SVG.
    if (!svg.getElementById('estilos-pontos-zc')) {

      const estilo = svg.createElementNS(
        'http://www.w3.org/2000/svg',
        'style'
      )

      estilo.id = 'estilos-pontos-zc'

      estilo.textContent = `
        .ponto-interativo {
          cursor: pointer;
          transition: filter 0.2s ease;
        }

        .ponto-interativo:hover {
          filter: brightness(1.25)
            drop-shadow(0 0 7px #ffffff);
        }

        .ponto-interativo.ponto-selecionado {
          filter: brightness(1.3)
            drop-shadow(0 0 9px #ffffff);
        }
      `

      svg.documentElement.appendChild(estilo)
    }

    // Configura os seis grupos.
    Object.entries(grupos).forEach(([id, indice]) => {

      const elemento = svg.getElementById(id)
      const ponto = pinos[indice]

      if (!elemento || !ponto) return

      // Evita adicionar os mesmos eventos mais de uma vez.
      if (elemento.dataset.interacaoConfigurada === 'true') {
        return
      }

      elemento.dataset.interacaoConfigurada = 'true'

      elemento.classList.add('ponto-interativo')

      elemento.setAttribute('tabindex', '0')
      elemento.setAttribute('role', 'button')
      elemento.setAttribute('aria-label', ponto.nome)

      // Clique no ponto.
      const selecionar = () => {

        // Remove o destaque dos demais pontos.
        Object.keys(grupos).forEach(outroId => {
          svg.getElementById(outroId)
            ?.classList.remove('ponto-selecionado')
        })

        // Destaca o ponto selecionado.
        elemento.classList.add('ponto-selecionado')

        // Atualiza as informações no React.
        onPino(indice)
      }

      elemento.addEventListener('click', selecionar)

      // Permite selecionar também pelo teclado.
      elemento.addEventListener('keydown', e => {

        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          selecionar()
        }
      })

    })

    // Restaura o destaque caso já exista uma seleção.
    if (pinoSel !== null) {

      const idSelecionado = Object.keys(grupos).find(
        id => grupos[id] === pinoSel
      )

      if (idSelecionado) {
        svg.getElementById(idSelecionado)
          ?.classList.add('ponto-selecionado')
      }
    }
  }

  return (
    <div className="mapa-original">

      <object
        type="image/svg+xml"
        data={`${import.meta.env.BASE_URL}mapa-zonacinzenta.svg`}
        aria-label="Mapa das Zonas Cinzentas"
        onLoad={configurarMapa}
      />

    </div>
  )
}