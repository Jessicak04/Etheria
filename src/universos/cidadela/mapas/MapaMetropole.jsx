import { useEffect, useRef, useState } from 'react'
import { pais, estados, tiposPino } from '../../../dados/mapas'
import * as etheria from '../../../dados/contornosEtheria'
import * as cidadela from '../../../dados/contornosCidadela'
import * as zonaCinzenta from '../../../dados/contornosZonaCinzenta'
import Cadeado from '../../../components/cadeado'
import EscalaMapa from '../../../components/EscalaMapa'
import '../../../estilos/cidadela/metropole.css'

// Medidas em unidades de visor-mapa.svg.
const PALCO = { x: 40, y: 150, w: 1620, h: 718 }
const INTERIOR = 'M143,233H1141L1159,251H1584L1613,281V791L1583,823H1119L1102,817H225L214,806H123L92,777V278Z'
const EXTERIOR = 'M110,165H471L480,172H549L563,184H1277L1293,201H1613L1647,233V802L1608,838H1246L1228,853H452L436,838H90L51,798V224Z'
const FICHA = { x: 1190, y: 292, w: 385 }

// Números fictícios. Se preferir, mova-os para o dados/mapas.js.
const POPULACAO = {
  'ether': '12.400.000',
  'arkan': '5.240.000',
  'cidadela': '4.870.000',
  'central': '3.150.000',
  'zona-fria': '2.680.000',
  'brook-west': '1.420.000',
  'porto-sombrio': '440.000',
}

// As três listras inferiores do visor-mapa.svg.
const LISTRA = 'M1122.4,806.3H1137.8L1119.7,824.5H1103.5Z'

// Pontos de interesse com desenho no mapa da Zona Cinzenta.
const locais = zonaCinzenta.contornos.map(({ id }) => ({
  ...estados.cidadela.pinos.find(p => p.nome === id),
  id,
}))

// O que muda entre um nível e outro. O visor é o mesmo.
const MAPAS = {
  pais: {
    titulo: 'Mapa de Etheria',
    arquivo: 'mapa-etheria.svg',
    imagem: [1920, 1080],
    desenho: etheria,
    etiqueta: 'Região selecionada',
    regioes: pais.regioes,
    liberada: r => Boolean(r.estado),
  },
  cidadela: {
    titulo: 'Mapa da Cidadela',
    arquivo: 'mapa-cidadela.svg',
    imagem: [1920, 1080],
    desenho: cidadela,
    etiqueta: 'Região selecionada',
    voltar: 'Voltar a Etheria',
    regioes: estados.cidadela.regioes,
    // Só a Zona Cinzenta tem mapa pronto por enquanto.
    liberada: r => r.id === 'zonas-cinzentas',
    total: estados.cidadela.resumo?.find(([chave]) => chave === 'População total')?.[1],
  },
  pontos: {
    titulo: 'Zona Cinzenta',
    arquivo: 'mapa-zonacinzenta.svg',
    imagem: [1672, 941],
    desenho: zonaCinzenta,
    etiqueta: 'Local selecionado',
    voltar: 'Voltar à Cidadela',
    regioes: locais,
    liberada: r => !r.bloqueado,
  },
}

// Duração da transição entre mapas (ms).
const SAIDA = 750
const ENTRADA = 1400

const recurso = nome => `${import.meta.env.BASE_URL}${nome}`
const pct = (valor, total) => `${(valor / total) * 100}%`
const semMovimento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useTelaEstreita() {
  const consulta = '(max-width: 900px)'
  const [estreita, setEstreita] = useState(
    () => window.matchMedia(consulta).matches
  )

  useEffect(() => {
    const midia = window.matchMedia(consulta)
    const atualizar = () => setEstreita(midia.matches)
    midia.addEventListener('change', atualizar)
    return () => midia.removeEventListener('change', atualizar)
  }, [])

  return estreita
}

// Faz o texto "se formar" como um código sendo decifrado.
function Decodificar({ texto, atraso = 0 }) {
  const [visivel, setVisivel] = useState(() => (semMovimento() ? texto : ''))

  useEffect(() => {
    if (semMovimento()) {
      setVisivel(texto)
      return
    }

    const sinais = '01<>/[]{}#=+*_'
    let quadro
    let inicio

    const passo = agora => {
      inicio ??= agora
      const t = Math.max(0, Math.min(1, (agora - inicio - atraso) / 800))
      const prontas = Math.floor(texto.length * t)
      const ruido = [...texto.slice(prontas, prontas + 6)]
        .map(c => (c === ' ' ? ' ' : sinais[Math.floor(Math.random() * sinais.length)]))
        .join('')

      setVisivel(t === 0 ? '' : texto.slice(0, prontas) + ruido)
      if (t < 1) quadro = requestAnimationFrame(passo)
    }

    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [texto, atraso])

  // O texto invisível reserva o espaço, então o card não "pula".
  return (
    <span className="codigo">
      <span className="codigo-reserva">{texto}</span>
      <span className="codigo-tela" aria-hidden="true">{visivel}</span>
    </span>
  )
}

function Ficha({ r, etiqueta, liberada, onAbrir, style }) {
  const tipo = tiposPino[r.tipo]
  // Local bloqueado não mostra detalhes.
  const oculto = tipo && !liberada
  const texto = oculto
    ? 'Será liberado conforme a campanha avança.'
    : r.info ?? r.texto

  return (
    <aside className="metro-ficha" style={style} aria-live="polite">
      <div className="metro-ficha-corpo">
        <p className="metro-etiqueta">{etiqueta}</p>
        {tipo && (
          <p className="metro-tipo" style={{ color: tipo.cor }}>{tipo.nome}</p>
        )}
        <h3><Decodificar texto={r.nome} /></h3>
        <p><Decodificar texto={texto} atraso={250} /></p>

        {tipo && !oculto && (
          <>
            <div className="metro-foto" role="img" aria-label={`Foto de ${r.nome}`}>Foto</div>
            <p><strong>Curiosidade:</strong> {r.curiosidade}</p>
          </>
        )}

        {r.populacao && (
          <div className="metro-populacao">
            <svg viewBox="0 0 48 36" aria-hidden="true">
              <circle cx="24" cy="9" r="8" />
              <path d="M10 36v-5c0-8 6-12 14-12s14 4 14 12v5Z" />
              <circle cx="7" cy="13" r="5" />
              <path d="M0 32v-3c0-6 3-8 9-8-2 3-3 6-3 11Z" />
              <circle cx="41" cy="13" r="5" />
              <path d="M48 32v-3c0-6-3-8-9-8 2 3 3 6 3 11Z" />
            </svg>
            <span>População</span>
            <strong><Decodificar texto={POPULACAO[r.id] ?? r.populacao} atraso={600} /></strong>
          </div>
        )}

        {/* Mesmo lugar e formato para liberado e bloqueado */}
        {!liberada && (
          <p className="metro-acao bloqueada" role="status">
            <Cadeado tamanho={18} />
            Área bloqueada
          </p>
        )}
        {liberada && onAbrir && (
          <button className="btn metro-acao" onClick={() => onAbrir(r.id)}>
            Abrir mapa
          </button>
        )}
      </div>
    </aside>
  )
}

export default function MapaMetropole({ nivel, sel, onSel, onAbrir, onVoltar }) {
  const config = MAPAS[nivel ?? 'pais']
  const { regioes, liberada } = config
  const { areaMapa, contornos } = config.desenho

  const [vx, vy, vw, vh] = areaMapa
  const meio = [vx + vw / 2, vy + vh / 2]
  const ESCALA_BASE = Math.min(1150 / vw, 480 / vh)

  const estreita = useTelaEstreita()
  const regiao = regioes.find(r => r.id === sel)
  const contorno = contornos.find(c => c.id === sel)

  // "montando" ao entrar no mapa, "saindo" antes de trocar.
  const [fase, setFase] = useState(() => (semMovimento() ? null : 'montando'))
  const saindo = fase === 'saindo'
  const montando = fase === 'montando'
  const esperaClique = useRef(null)
  const esperaTroca = useRef(null)

  useEffect(() => {
    if (!montando) return
    const fim = setTimeout(() => setFase(null), ENTRADA)
    return () => clearTimeout(fim)
  }, [montando])

  useEffect(() => () => {
    clearTimeout(esperaClique.current)
    clearTimeout(esperaTroca.current)
  }, [])

  // Posição e tamanho do mapa: centralizado, ou à esquerda e ampliado.
  let escala = ESCALA_BASE
  let centro = [856, 518]

  if (contorno && !estreita) {
    escala = ESCALA_BASE * 1.14
    centro = [
      660 + (meio[0] - contorno.ancora[0]) * escala * 0.12,
      512 + (meio[1] - contorno.ancora[1]) * escala * 0.12,
    ]
  }

  const paraPalco = ([x, y]) => [
    centro[0] + (x - meio[0]) * escala,
    centro[1] + (y - meio[1]) * escala,
  ]

  // O desenho da Zona Cinzenta é largo: não amplia, só abre espaço.
  if (nivel === 'pontos' && contorno && !estreita) {
    escala = ESCALA_BASE * 1.02
    centro = [620, 518]
  }

  const tx = centro[0] - meio[0] * escala
  const ty = centro[1] - meio[1] * escala

  // Desintegra o mapa atual e só então troca.
  function trocar(acao) {
    if (saindo) return

    if (semMovimento()) {
      acao()
      return
    }

    setFase('saindo')
    esperaTroca.current = setTimeout(acao, SAIDA)
  }

  function abrir(id) {
    const r = regioes.find(x => x.id === id)
    if (!r || !liberada(r)) return

    trocar(() => onAbrir(id))
  }

  // 1 clique mostra, outro clique esconde, duplo clique abre.
  function clique(e, id) {
    if (e.detail > 1) return
    clearTimeout(esperaClique.current)

    if (sel !== id) onSel(id)
    else esperaClique.current = setTimeout(() => onSel(null), 280)
  }

  function cliqueDuplo(id) {
    clearTimeout(esperaClique.current)
    onSel(id)
    abrir(id)
  }

  function teclado(e, id) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSel(sel === id ? null : id)
    }
  }

  const ancora = contorno && !estreita && paraPalco(contorno.ancora)
  const caixa = estreita
    ? '92 233 1521 590'
    : `${PALCO.x} ${PALCO.y} ${PALCO.w} ${PALCO.h}`

  // Entre dois trajetos até a ficha, usa o que passa mais longe dos cadeados.
  let rota = ''
  if (ancora) {
    const curva = FICHA.x - 55
    const cadeados = contornos
      .filter(c => c.id !== sel)
      .map(c => paraPalco(c.ancora))
    const distancia = ([ax, ay], [bx, by]) => Math.min(...cadeados.map(([px, py]) => {
      const dx = bx - ax
      const dy = by - ay
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)))
      return Math.hypot(px - ax - t * dx, py - ay - t * dy)
    }))
    const caminhos = [
      [ancora, [curva, 345], [FICHA.x, 345]],
      [ancora, [curva - 60, ancora[1]], [curva, 345], [FICHA.x, 345]],
    ]
    const folga = p => Math.min(...p.slice(1).map((ponto, i) => distancia(p[i], ponto)))
    const [melhor] = caminhos.sort((a, b) => folga(b) - folga(a))
    rota = `M${melhor.map(p => p.join(',')).join('L')}`
  }

  return (
    <div className="metro">
      <div className="metro-cena">
        {onVoltar && (
          <button className="btn metro-voltar" onClick={() => trocar(onVoltar)}>
            ‹ {config.voltar}
          </button>
        )}

        {estreita && <h2 className="metro-titulo">{config.titulo}</h2>}

        <svg viewBox={caixa} className="metro-palco">
          <defs>
            <linearGradient id="metro-cores" gradientUnits="userSpaceOnUse" x1="0" y1="165" x2="0" y2="853">
              <stop offset="0" stopColor="#637dff" />
              <stop offset="1" stopColor="#00cfff" />
            </linearGradient>
            <radialGradient id="metro-luz">
              <stop offset="0" stopColor="#00cfff" stopOpacity="0.1" />
              <stop offset="1" stopColor="#00cfff" stopOpacity="0" />
            </radialGradient>
            <pattern id="metro-grade" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M30 0H0V30" fill="none" stroke="#00cfff" strokeOpacity="0.09" />
            </pattern>
            <clipPath id="metro-recorte">
              <path d={INTERIOR} />
            </clipPath>
            <mask id="metro-mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="1671" height="941" style={{ maskType: 'alpha' }}>
              <image href={recurso('visor-mapa.svg')} width="1671" height="941" />
            </mask>
          </defs>

          <path className="metro-fundo" d={EXTERIOR} />
          <path d={INTERIOR} fill="url(#metro-grade)" />

          {/* O visor recebe o degradê ciano e violeta do menu */}
          <rect className="metro-moldura" width="1671" height="941" fill="url(#metro-cores)" mask="url(#metro-mascara)" />
          <path className="metro-cometa" pathLength="100" d={EXTERIOR} />

          {[0, 22.3, 45.7].map((x, i) => (
            <path
              key={x}
              d={LISTRA}
              transform={`translate(${x} 0)`}
              className="metro-listra"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}

          <g clipPath="url(#metro-recorte)">
            <ellipse cx="750" cy="270" rx="560" ry="50" fill="url(#metro-luz)" className="metro-scan">
              {!semMovimento() && (
                <animate attributeName="cy" values="260;800" dur="8s" repeatCount="indefinite" />
              )}
            </ellipse>

            <g
              className={`metro-mapa${fase ? ` ${fase}` : ''}`}
              style={{ '--posicao': `translate(${tx}px, ${ty}px) scale(${escala})` }}
            >
              <image
                href={recurso(config.arquivo)}
                width={config.imagem[0]} height={config.imagem[1]}
                className="metro-linhas"
              />

              {fase && (config.desenho.tracos ?? contornos).map((c, i) => (
                <path
                  key={`${fase}-${c.id}`}
                  d={c.d}
                  pathLength="1"
                  className={`metro-traco ${fase}`}
                  style={{ animationDelay: `${saindo ? 0 : 0.1 + Math.min(i, 8) * 0.05}s` }}
                />
              ))}

              {contornos.map(c => {
                const r = regioes.find(x => x.id === c.id)
                const [cx, cy] = c.ancora

                return (
                  <g key={c.id}>
                    <path
                      d={c.d}
                      className={`metro-regiao${sel === c.id ? ' ativa' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={sel === c.id}
                      aria-label={liberada(r) ? r.nome : `${r.nome} (bloqueado)`}
                      onClick={e => clique(e, c.id)}
                      onDoubleClick={() => cliqueDuplo(c.id)}
                      onKeyDown={e => teclado(e, c.id)}
                    >
                      <title>{r.nome}</title>
                    </path>

                    {!liberada(r) && (
                      <Cadeado x={cx - 24} y={cy - 24} tamanho={48} />
                    )}
                    {nivel === 'pontos' && liberada(r) && (
                      <circle
                        cx={cx} cy={cy} r="17"
                        className="metro-marcador"
                        stroke={tiposPino[r.tipo].cor}
                      />
                    )}
                  </g>
                )
              })}
            </g>
          </g>

          {ancora && !fase && (
            <g className="metro-ligacao" key={sel}>
              <path pathLength="1" d={rota} />
              <circle cx={ancora[0]} cy={ancora[1]} r="6" />
            </g>
          )}

          {!estreita && (
            <>
              <foreignObject x="200" y="189" width="700" height="44">
                <h2 className="metro-titulo">{config.titulo}</h2>
              </foreignObject>

              {/* Seta do norte */}
              <svg x="134" y="262" width="34" height="48" viewBox="673 237 326 467">
                <image href={recurso('icone-seta.svg')} width="1671" height="941" />
              </svg>
              <text x="151" y="338" className="metro-norte">N</text>
            </>
          )}
        </svg>

        {!estreita && (
          <div className="metro-escala">
            <EscalaMapa nivel={nivel} />
          </div>
        )}

        {config.total && (
          <p className="metro-total">
            <span>População total</span>
            <strong>{config.total}</strong>
          </p>
        )}

        {nivel === 'pontos' && !regiao && !fase && (
          <ul className="metro-legenda">
            {[...new Set(regioes.map(r => r.tipo))].map(t => (
              <li key={t}>
                <i style={{ background: tiposPino[t].cor }} />
                {tiposPino[t].nome}
              </li>
            ))}
          </ul>
        )}

        {regiao && !fase && (
          <Ficha
            key={`ficha-${regiao.id}`}
            r={regiao}
            etiqueta={config.etiqueta}
            liberada={liberada(regiao)}
            onAbrir={nivel === 'pontos' ? null : abrir}
            style={estreita ? undefined : {
              left: pct(FICHA.x - PALCO.x, PALCO.w),
              top: pct(FICHA.y - PALCO.y, PALCO.h),
              width: pct(FICHA.w, PALCO.w),
            }}
          />
        )}
      </div>
    </div>
  )
}