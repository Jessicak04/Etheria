
 // UNIVERSO: Cidadela (mapa).
// Três níveis: país > metrópole > regiões e pontos de interesse.
//
// MAPA DO PAÍS:
// - Utiliza diretamente o SVG original localizado na pasta public.
// - Preserva o desenho, as proporções, os contornos e as cores originais.
// - A Cidadela é a única região acessível.
// - As demais regiões recebem cadeados, mas continuam selecionáveis.
//
// MAPA DA CIDADE:
// - Utiliza diretamente o SVG original da Cidadela.
// - Permite selecionar os quatro territórios.
//
// MAPA DAS REGIÕES:
// - Zonas Cinzentas utiliza seu próprio SVG.
// - As demais regiões continuam utilizando o mapa simplificado.
// - Permite selecionar os pontos e consultar suas informações.
//
// Dados dos mapas: dados/mapas.js

import { useState } from 'react'
import Shell from '../../components/Shell'
import { T } from '../../dados/textos'
import { pais, estados, tiposPino } from '../../dados/mapas'


// ======================================================
// LEGENDA DOS PONTOS DE INTERESSE
// ======================================================

function Legenda() {
  return (
    <div className="card">
      <h3>Legenda</h3>

      <ul className="legenda">
        {Object.values(tiposPino).map(t => (
          <li key={t.nome}>
            <i style={{ background: t.cor }} />
            {t.nome}
          </li>
        ))}
      </ul>
    </div>
  )
}


// ======================================================
// PAINEL DA REGIÃO SELECIONADA
// Mostra nome, informações e botão para abrir o terceiro
// nível, quando a região permite avançar.
// ======================================================

function PainelRegiao({
  r,
  onAbrir,
  podeAbrir = true,
  textoAbrir = 'Abrir mapa da região'
}) {

  // Nenhuma região selecionada.
  if (!r) {
    return (
      <div className="card">
        <h3>Selecione uma região</h3>

        <p>
          Clique em uma região para consultar suas informações.
        </p>
      </div>
    )
  }

  // Região selecionada.
  return (
    <div className="card">
      <h3 style={{ color: r.cor }}>
        {r.nome}
      </h3>

      <p>{r.info}</p>

      <p>
        <small>População: {r.populacao}</small>
      </p>

      {/* Botão para abrir o mapa detalhado da região. */}
      {onAbrir && podeAbrir && (
        <button
          className="btn"
          onClick={() => onAbrir(r.id)}
        >
          {textoAbrir}
        </button>
      )}

      {/* Aviso para regiões que ainda não possuem mapa. */}
      {!podeAbrir && (
        <p>
          <small>
            🔒 Mapa desta região ainda não disponível.
          </small>
        </p>
      )}
    </div>
  )
}


// ======================================================
// CARD DE UM PONTO DE INTERESSE
// Mostra informações, curiosidades ou aviso de bloqueio.
// ======================================================

function CardPino({ p }) {
  if (!p) return null

  const tipo = tiposPino[p.tipo]

  return (
    <div className="card">

      <small style={{ color: tipo?.cor }}>
        {tipo?.nome || 'Local'}
      </small>

      <h3>{p.nome}</h3>

      {/* Locais bloqueados não exibem informações completas. */}
      {p.bloqueado ? (
        <p>
          <span aria-hidden="true">🔒 </span>
          Local bloqueado. Será liberado conforme a campanha avança.
        </p>
      ) : (
        <>
          <div
            className="img"
            role="img"
            aria-label={`Foto de ${p.nome}`}
          >
            Foto
          </div>

          <p>{p.texto}</p>

          <p>
            <strong>Curiosidade:</strong> {p.curiosidade}
          </p>
        </>
      )}

    </div>
  )
}


// ======================================================
// MAPA SIMPLIFICADO DOS PONTOS DE INTERESSE
//
// Terceiro nível das regiões que ainda não possuem
// um SVG próprio.
//
// Reaproveita as coordenadas originais dos pontos.
// ======================================================

function MapaPontos({ regiao, pinos, pinoSel, onPino }) {

  // Recupera as coordenadas do contorno da região.
  const pontosRegiao = regiao.pontos
    .split(' ')
    .map(p => p.split(',').map(Number))

  // Junta as coordenadas do contorno e dos pontos.
  const coordenadas = [
    ...pontosRegiao,
    ...pinos.map(p => [p.x, p.y]),
  ]

  // Calcula os limites do mapa.
  const xs = coordenadas.map(p => p[0])
  const ys = coordenadas.map(p => p[1])

  const margem = 65

  const minX = Math.min(...xs) - margem
  const minY = Math.min(...ys) - margem
  const maxX = Math.max(...xs) + margem
  const maxY = Math.max(...ys) + margem

  const largura = maxX - minX
  const altura = maxY - minY

  return (
    <div className="mapa-original">

      <svg
        viewBox={`${minX} ${minY} ${largura} ${altura}`}
        role="group"
        aria-label={`Pontos de interesse de ${regiao.nome}`}
        style={{
          width: '100%',
          maxHeight: '80vh',
          background: '#101827',
          borderRadius: '12px',
        }}
      >

        {/* Fundo do mapa. */}
        <rect
          x={minX}
          y={minY}
          width={largura}
          height={altura}
          fill="#101827"
        />

        {/* Contorno simplificado do território. */}
        <polygon
          points={regiao.pontos}
          fill={regiao.cor}
          fillOpacity="0.18"
          stroke={regiao.cor}
          strokeWidth="8"
          strokeLinejoin="round"
        />

        {/* Nome do território. */}
        <text
          x={minX + largura / 2}
          y={minY + 32}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="25"
          fontWeight="700"
        >
          {regiao.nome}
        </text>

        {/* Pontos de interesse. */}
        {pinos.map((p, i) => {

          const tipo = tiposPino[p.tipo]
          const ativo = pinoSel === i
          const cor = p.bloqueado
            ? '#64748b'
            : tipo?.cor || '#ffffff'

          return (
            <g
              key={p.nome}
              className="pino"
              tabIndex={0}
              role="button"
              aria-label={
                p.bloqueado
                  ? `${p.nome} (bloqueado)`
                  : p.nome
              }
              aria-pressed={ativo}
              onClick={() => onPino(i)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onPino(i)
                }
              }}
              style={{ cursor: 'pointer' }}
            >

              <title>{p.nome}</title>

              {/* Área de destaque do ponto selecionado. */}
              {ativo && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="31"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="5"
                />
              )}

              {/* Marcador do ponto. */}
              <circle
                cx={p.x}
                cy={p.y}
                r="19"
                fill={cor}
                stroke="#070b14"
                strokeWidth="5"
              />

              {/* Cadeado dos pontos bloqueados. */}
              {p.bloqueado && (
                <g
                  transform={`translate(${p.x - 9} ${p.y - 11})`}
                  pointerEvents="none"
                >
                  <path
                    d="M4 9V6a5 5 0 0 1 10 0v3"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />

                  <rect
                    x="2"
                    y="9"
                    width="14"
                    height="12"
                    rx="2"
                    fill="#ffffff"
                  />

                  <circle
                    cx="9"
                    cy="14"
                    r="1.5"
                    fill="#64748b"
                  />
                </g>
              )}

            </g>
          )
        })}

      </svg>
    </div>
  )
}


// ======================================================
// MAPA DAS ZONAS CINZENTAS
//
// Utiliza o SVG original da região.
// Os seis grupos do desenho são interativos e cada um
// representa um ponto de interesse.
//
// A posição dos pontos é provisória neste primeiro modelo.
// ======================================================

function MapaZonaCinzenta({ pinos, pinoSel, onPino }) {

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


// ======================================================
// VERIFICA SE UM PONTO ESTÁ DENTRO DE UM TERRITÓRIO
//
// Utiliza os polígonos antigos de mapas.js para separar
// automaticamente os pontos de interesse por região.
// ======================================================

function pontoDentroRegiao(p, regiao) {

  const pontos = regiao.pontos
    .split(' ')
    .map(par => par.split(',').map(Number))

  let dentro = false

  for (
    let i = 0, j = pontos.length - 1;
    i < pontos.length;
    j = i++
  ) {

    const [xi, yi] = pontos[i]
    const [xj, yj] = pontos[j]

    const cruza = (
      (yi > p.y) !== (yj > p.y)
    ) && (
      p.x < (xj - xi) * (p.y - yi) / (yj - yi) + xi
    )

    if (cruza) dentro = !dentro
  }

  return dentro
}


// ======================================================
// CRIAR CADEADO SOBRE UM TERRITÓRIO DO SVG
//
// O cadeado é criado diretamente no documento SVG.
// Não modifica o arquivo original.
// ======================================================

function adicionarCadeado(svg, elemento) {

  // Evita criar o mesmo cadeado mais de uma vez.
  if (elemento.dataset.cadeadoAdicionado === 'true') {
    return
  }

  const caixa = elemento.getBBox()

  if (!caixa.width || !caixa.height) return

  const ns = 'http://www.w3.org/2000/svg'

  // Centro do território.
  const x = caixa.x + caixa.width / 2
  const y = caixa.y + caixa.height / 2

  // Tamanho proporcional ao território.
  const escala = Math.min(
    caixa.width,
    caixa.height
  ) * 0.075 / 30

  const grupo = svg.createElementNS(ns, 'g')

  grupo.setAttribute(
    'transform',
    `translate(${x} ${y}) scale(${escala}) translate(-15 -15)`
  )

  grupo.setAttribute('pointer-events', 'none')
  grupo.setAttribute('aria-hidden', 'true')
  grupo.setAttribute('class', 'cadeado-territorio')

  // Fundo escuro para destacar o símbolo.
  const fundo = svg.createElementNS(ns, 'circle')
  fundo.setAttribute('cx', '15')
  fundo.setAttribute('cy', '15')
  fundo.setAttribute('r', '21')
  fundo.setAttribute('fill', '#080d18')
  fundo.setAttribute('fill-opacity', '0.85')
  fundo.setAttribute('stroke', '#ffffff')
  fundo.setAttribute('stroke-opacity', '0.8')
  fundo.setAttribute('stroke-width', '1.5')

  // Arco superior do cadeado.
  const arco = svg.createElementNS(ns, 'path')
  arco.setAttribute('d', 'M9 13V9a6 6 0 0 1 12 0v4')
  arco.setAttribute('fill', 'none')
  arco.setAttribute('stroke', '#ffffff')
  arco.setAttribute('stroke-width', '3')
  arco.setAttribute('stroke-linecap', 'round')

  // Corpo do cadeado.
  const corpo = svg.createElementNS(ns, 'rect')
  corpo.setAttribute('x', '6')
  corpo.setAttribute('y', '12')
  corpo.setAttribute('width', '18')
  corpo.setAttribute('height', '15')
  corpo.setAttribute('rx', '2.5')
  corpo.setAttribute('fill', '#ffffff')

  // Fechadura.
  const fechadura = svg.createElementNS(ns, 'circle')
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
// PÁGINA PRINCIPAL DA CIDADELA
// Controla a navegação entre os três níveis.
// ======================================================

export default function Cidadela() {

  // Informações gerais da página.
  const t = T.cidadela

  // null = mapa do país.
  // "cidadela" = mapa da metrópole.
  // "pontos" = mapa detalhado de uma região.
  const [nivel, setNivel] = useState(null)

  // Região selecionada no mapa do país ou da Cidadela.
  const [sel, setSel] = useState(null)

  // Região aberta no terceiro nível.
  const [regiaoNivel3, setRegiaoNivel3] = useState(null)

  // Índice do ponto de interesse selecionado.
  const [pino, setPino] = useState(null)


  // Dados do mapa atual.
  const mapa = nivel === null ? pais : estados.cidadela

  // Regiões disponíveis no terceiro nível.
  // Porto Sombrio fica de fora por enquanto.
  const regioesDisponiveis = estados.cidadela.regioes
    .filter(r => r.id !== 'porto')


  // Recupera a região selecionada no mapa atual.
  const regiao = nivel === 'pontos'
    ? regioesDisponiveis.find(r => r.id === regiaoNivel3)
    : mapa.regioes.find(r => r.id === sel)


  // Recupera os pontos de interesse da região aberta.
  const pinosRegiao = nivel === 'pontos' && regiao
    ? regiao.id === 'zonas-cinzentas'

      // Nas Zonas Cinzentas, utiliza uma ordem fixa
      // correspondente aos seis grupos do SVG.
      ? [
          'Fábricas Abandonadas',
          'Apartamentos do Subúrbio',
          'Escola Comunitária',
          'Clube Eclipse',
          'Bar da Esquina',
          'Estação de Ônibus Zonas Cinzentas',
        ]
          .map(nome => mapa.pinos.find(p => p.nome === nome))
          .filter(Boolean)

      // Nas demais regiões, mantém a separação
      // original pelas coordenadas dos polígonos.
      : mapa.pinos.filter(p => {

          const pertence = pontoDentroRegiao(p, regiao)

          // Ajuste para a Biblioteca Municipal, cuja posição
          // fica ligeiramente fora do contorno antigo do Centro.
          const bibliotecaCentro =
            p.nome === 'Biblioteca Municipal' &&
            regiao.id === 'centro'

          return pertence || bibliotecaCentro
        })

    : []


  // ====================================================
  // ABRIR MAPA DA CIDADELA
  // ====================================================

  const abrir = id => {

    const r = pais.regioes.find(x => x.id === id)

    // Somente regiões com estado podem avançar.
    if (r && r.estado) {
      setNivel('cidadela')
      setSel(null)
      setRegiaoNivel3(null)
      setPino(null)
    }
  }


  // ====================================================
  // ABRIR MAPA DETALHADO DE UMA REGIÃO
  // ====================================================

  const abrirRegiao = id => {

    const r = regioesDisponiveis.find(x => x.id === id)

    if (!r) return

    setRegiaoNivel3(id)
    setNivel('pontos')
    setPino(null)
  }


  // ====================================================
  // CONFIGURAR INTERAÇÕES DOS SVGs ORIGINAIS
  //
  // O SVG é carregado por meio de <object>.
  // Conseguimos acessar seus grupos internos sem modificar
  // os arquivos originais.
  // ====================================================

  const configurarMapa = event => {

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

      const estilo = svg.createElementNS(
        'http://www.w3.org/2000/svg',
        'style'
      )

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
      //
      // Todas as regiões, exceto Cidadela, recebem
      // um cadeado, mas continuam clicáveis.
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


      // ----------------------------------------------
      // EFEITO AO PASSAR O MOUSE
      // ----------------------------------------------

      elemento.addEventListener('pointerenter', () => {
        elemento.classList.add('regiao-hover')
      })


      // ----------------------------------------------
      // REMOVE O EFEITO AO RETIRAR O MOUSE
      // ----------------------------------------------

      elemento.addEventListener('pointerleave', () => {
        elemento.classList.remove('regiao-hover')
      })


      // ----------------------------------------------
      // CLIQUE: SELECIONA A REGIÃO
      // Atualiza também o painel lateral do React.
      // ----------------------------------------------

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


      // ----------------------------------------------
      // DUPLO CLIQUE: AVANÇA PARA O PRÓXIMO NÍVEL
      //
      // No país, abre somente a Cidadela.
      // Na Cidadela, abre o mapa detalhado do território.
      // ----------------------------------------------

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


  // ====================================================
  // VOLTAR UM NÍVEL
  // ====================================================

  const voltar = () => {

    // Do terceiro nível, volta para o mapa da Cidadela.
    if (nivel === 'pontos') {
      setNivel('cidadela')
      setRegiaoNivel3(null)
      setPino(null)
      setSel(null)
      return
    }

    // Do segundo nível, volta para o mapa do país.
    setNivel(null)
    setSel(null)
    setRegiaoNivel3(null)
    setPino(null)
  }


  // ====================================================
  // RENDERIZAÇÃO DA PÁGINA
  // ====================================================

  return (
    <Shell
      tema="cidadela"
      nome={t.nome}
      sub={t.sub}
      rodape={t.rodape}
    >

      {/* Botão de retorno: aparece nos níveis 2 e 3. */}
      {nivel !== null && (
        <button className="btn" onClick={voltar}>
          {nivel === 'pontos'
            ? 'Voltar ao mapa da Cidadela'
            : 'Voltar ao mapa da colônia'}
        </button>
      )}


      {/* Título e descrição do mapa atual. */}
      <h2>
        {nivel === 'pontos' && regiao
          ? regiao.nome
          : mapa.subtitulo}
      </h2>

      <p>
        {nivel === 'pontos' && regiao
          ? `Pontos de interesse de ${regiao.nome}.`
          : mapa.texto}
      </p>


      {/* Resumo estatístico: utilizado no mapa da metrópole. */}
      {nivel === 'cidadela' && mapa.resumo && (
        <ul className="legenda">
          {mapa.resumo.map(([k, v]) => (
            <li key={k}>
              <strong>{k}:</strong>&nbsp;{v}
            </li>
          ))}
        </ul>
      )}


      {/* Área principal do mapa e painel lateral. */}
      <div className="mapa-col">


        {/* ==============================================
            PRIMEIRO NÍVEL: PAÍS (ETHERIA)

            Carrega o SVG original por meio de <object>.
            Somente a Cidadela pode ser aberta.
            As demais regiões recebem cadeados, mas
            continuam selecionáveis para consulta.
        ============================================== */}

        {nivel === null && (

          <div className="mapa-original">
            <object
              type="image/svg+xml"
              data={`${import.meta.env.BASE_URL}mapa-etheria.svg`}
              aria-label="Mapa de Etheria"
              onLoad={configurarMapa}
            />
          </div>

        )}


        {/* ==============================================
            SEGUNDO NÍVEL: METRÓPOLE (CIDADELA)

            Carrega o SVG original da Cidadela.
            Permite selecionar e abrir os quatro territórios.
        ============================================== */}

        {nivel === 'cidadela' && (

          <div className="mapa-original">
            <object
              type="image/svg+xml"
              data={`${import.meta.env.BASE_URL}mapa-cidadela.svg`}
              aria-label="Mapa da Cidadela"
              onLoad={configurarMapa}
            />
          </div>

        )}


        {/* ==============================================
            TERCEIRO NÍVEL: PONTOS DE INTERESSE

            Zonas Cinzentas utiliza seu SVG próprio.
            As demais regiões continuam com o mapa atual.
        ============================================== */}

        {nivel === 'pontos' && regiao && (

          regiao.id === 'zonas-cinzentas' ? (

            <MapaZonaCinzenta
              pinos={pinosRegiao}
              pinoSel={pino}
              onPino={setPino}
            />

          ) : (

            <MapaPontos
              regiao={regiao}
              pinos={pinosRegiao}
              pinoSel={pino}
              onPino={setPino}
            />

          )

        )}


        {/* ==============================================
            PAINEL LATERAL

            No primeiro nível, apresenta informações
            da região selecionada.

            No segundo nível, apresenta informações
            do território e permite abrir seu mapa.

            No terceiro nível, apresenta somente as
            informações do ponto selecionado e a legenda.
        ============================================== */}

        <aside>

          {/* Informações da região selecionada. */}
          {nivel !== 'pontos' && (
            <PainelRegiao
              r={regiao}
              onAbrir={
                nivel === null
                  ? abrir
                  : abrirRegiao
              }
              podeAbrir={
                nivel === 'cidadela' ||
                Boolean(regiao?.estado)
              }
              textoAbrir={
                nivel === null
                  ? 'Abrir mapa'
                  : 'Abrir mapa da região'
              }
            />
          )}


          {/* Informações do ponto de interesse selecionado. */}
          {nivel === 'pontos' && pino !== null && (
            <CardPino p={pinosRegiao[pino]} />
          )}


          {/* Legenda dos pontos de interesse. */}
          {nivel === 'pontos' && <Legenda />}

        </aside>

      </div>

    </Shell>
  )
}