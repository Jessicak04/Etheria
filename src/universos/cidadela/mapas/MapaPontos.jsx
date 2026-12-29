import { tiposPino } from '../../../dados/cidadela/mapas'

// Mapa simplificado dos pontos de interesse.
// Utilizado nas regiões que ainda não possuem SVG próprio.
export default function MapaPontos({
  regiao,
  pinos,
  pinoSel,
  onPino
}) {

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
        /*style={{
          width: '100%',
          maxHeight: '80vh',
          background: '#101827',
          borderRadius: '12px',
        }}*/
        style={{
          width: '100%',
          maxHeight: '80vh',
          height: 'auto',
        }}
      >

        //tava aq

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