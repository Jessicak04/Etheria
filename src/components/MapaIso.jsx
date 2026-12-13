// Mapa isométrico em SVG, gerado a partir de contornos "planos" (dados/mapas.js).
// Cada ponto (x, y) é projetado em perspectiva isométrica. Cada região vira um bloco com
// espessura, contorno escuro grosso e brilho neon ao passar o mouse ou selecionar.
const COS = 0.866, SIN = 0.5, TINTA = '#070b14'

// Projeção isométrica de um ponto plano
const iso = (x, y) => [(x - y) * COS, (x + y) * SIN]
const pares = s => s.split(' ').map(p => p.split(',').map(Number))
const projetar = s => pares(s).map(([x, y]) => iso(x, y).join(',')).join(' ')
const centro = s => {
  const p = pares(s)
  return [p.reduce((a, b) => a + b[0], 0) / p.length, p.reduce((a, b) => a + b[1], 0) / p.length]
}

// Clareia (f > 1) ou escurece (f < 1) uma cor "#rrggbb"
function tom(hex, f) {
  const n = parseInt(hex.slice(1), 16)
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))))
  return `rgb(${c.join(',')})`
}

// Bloco com espessura: contorno escuro, parede lateral e topo colorido
function Bloco({ pontos, cor, espessura, destaque }) {
  const topo = projetar(pontos)
  const camadas = []
  for (let k = espessura; k >= 4; k -= 4) camadas.push(k)
  return (
    <>
      {camadas.map(k => <polygon key={`c${k}`} points={topo} transform={`translate(0 ${k})`} fill={TINTA} stroke={TINTA} strokeWidth="7" strokeLinejoin="round" />)}
      {camadas.map(k => <polygon key={`p${k}`} points={topo} transform={`translate(0 ${k})`} fill={tom(cor, 0.45)} />)}
      <polygon points={topo} fill={tom(cor, destaque ? 1.3 : 1)} stroke={destaque ? tom(cor, 1.9) : TINTA} strokeWidth="7" strokeLinejoin="round" />
    </>
  )
}

function Cadeado({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-6 -8)`} aria-hidden="true">
      <path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" strokeWidth="1.5" />
      <rect y="6" width="12" height="9" rx="1.5" fill="#fff" />
    </g>
  )
}

// Pino de ponto de interesse: sombra no chão, haste e bolinha colorida (cadeado se bloqueado)
function Pino({ p, cor, elev, u, ativo, onClick }) {
  const [x, y0] = iso(p.x, p.y)
  const y = y0 - elev, topo = y - u * 2
  return (
    <g className="pino" tabIndex={0} role="button" aria-label={p.bloqueado ? `${p.nome} (bloqueado)` : p.nome}
      onClick={onClick} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() } }}>
      <title>{p.nome}</title>
      <ellipse cx={x} cy={y} rx={u} ry={u / 2} fill="#000" opacity=".45" />
      <line x1={x} y1={y} x2={x} y2={topo} stroke={TINTA} strokeWidth={u / 3} />
      <circle cx={x} cy={topo} r={u} fill={p.bloqueado ? '#64748b' : cor} stroke={ativo ? '#fff' : TINTA} strokeWidth={u / 3} />
      {p.bloqueado && <Cadeado x={x} y={topo} s={u / 13} />}
    </g>
  )
}

// Props: mapa (dados/mapas.js), sel/onSel (região selecionada), onAbrir (duplo clique ou Enter),
// pinos/pinoSel/onPino (pontos de interesse), cores (tiposPino), rotulo (texto de acessibilidade)
export default function MapaIso({ mapa, sel, onSel, onAbrir, pinos = [], pinoSel, onPino, cores = {}, rotulo }) {
  const { largura: W, altura: H, regioes } = mapa
  const M = 40, E = 36, EB = 60 // margem da base, espessura das regiões, espessura da base

  // Base (a "plataforma" isométrica) e área visível do SVG
  const base = `${-M},${-M} ${W + M},${-M} ${W + M},${H + M} ${-M},${H + M}`
  const cantos = pares(base).map(([x, y]) => iso(x, y))
  const xs = cantos.map(c => c[0]), ys = cantos.map(c => c[1])
  const pad = 30
  const vx = Math.min(...xs) - pad, vy = Math.min(...ys) - pad - 90
  const vw = Math.max(...xs) - Math.min(...xs) + pad * 2
  const vh = Math.max(...ys) - Math.min(...ys) + EB + pad * 2 + 90
  const fs = vw / 60, u = vw / 90 // tamanho do rótulo e dos pinos

  // Desenha de trás para frente (quem está mais "ao fundo" primeiro)
  const ordem = [...regioes].sort((a, b) => {
    const [ax, ay] = centro(a.pontos), [bx, by] = centro(b.pontos)
    return ax + ay - (bx + by)
  })

  return (
    <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} role="group" aria-label={rotulo} style={{ width: '100%', maxHeight: '80vh' }}>
      <Bloco pontos={base} cor="#13203a" espessura={EB} />
      {ordem.map(r => {
        const [cx, cy] = iso(...centro(r.pontos))
        const ativo = sel === r.id
        return (
          <g key={r.id} className={`regiao${ativo ? ' ativa' : ''}`} style={{ '--neon': r.cor }}
            tabIndex={0} role="button" aria-pressed={ativo} aria-label={r.nome}
            onClick={() => onSel(r.id)} onDoubleClick={() => onAbrir && onAbrir(r.id)}
            onKeyDown={e => {
              if (e.key === 'Enter' && onAbrir) onAbrir(r.id)
              if (e.key === ' ') { e.preventDefault(); onSel(r.id) }
            }}>
            <g transform={`translate(0 ${-E})`}>
              <Bloco pontos={r.pontos} cor={r.cor} espessura={E} destaque={ativo} />
              <text x={cx} y={cy} textAnchor="middle" fontSize={fs} fontWeight="700" fill="#fff"
                stroke={TINTA} strokeWidth={fs / 4} paintOrder="stroke" strokeLinejoin="round" pointerEvents="none">{r.nome}</text>
            </g>
          </g>
        )
      })}
      {pinos.map((p, i) => (
        <Pino key={p.nome} p={p} cor={cores[p.tipo] ? cores[p.tipo].cor : '#fff'} elev={E} u={u}
          ativo={pinoSel === i} onClick={() => onPino && onPino(i)} />
      ))}
    </svg>
  )
}
