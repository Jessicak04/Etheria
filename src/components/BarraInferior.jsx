import '../estilos/cidadela/barra.css'

const recurso = nome => `${import.meta.env.BASE_URL}${nome}`

// Os SVGs foram exportados numa tela de 1671 x 941.
// Cada viewBox abaixo recorta apenas a parte desenhada.
export default function BarraInferior({ texto }) {
  return (
    <div className="barra-hud">
      <svg viewBox="24 844 1627 78" aria-hidden="true">
        <image href={recurso('barra-inferior.svg')} width="1671" height="941" />

        <defs>
          <linearGradient id="barra-degrade" gradientUnits="userSpaceOnUse" x1="27" y1="0" x2="1648" y2="0">
            <stop offset="0" stopColor="#00cfff" />
            <stop offset="0.5" stopColor="#637dff" />
            <stop offset="1" stopColor="#00cfff" />
          </linearGradient>
        </defs>

        <path
          className="barra-borda"
          stroke="url(#barra-degrade)"
          d="M51.1,855.2L27,879.3V904.8L40.7,918.7H760.5L779.9,901.2H1244.4L1264.2,918.7H1629.7L1648.1,901.2V869.1L1626.9,847H1407.5L1391.4,861.2H81.2L76.3,855.2Z"
        />

        <svg x="1420" y="866" width="50" height="40" viewBox="513 211 646 520">
          <image href={recurso('icone-grafico.svg')} width="1671" height="941" />
        </svg>

        <line x1="1515" y1="866" x2="1515" y2="906" />

        <image href={recurso('icone-globo.svg')} width="1671" height="941" />

        <foreignObject x="195" y="866" width="1180" height="48">
          <p>{texto}</p>
        </foreignObject>
      </svg>

      <p className="barra-texto">{texto}</p>
    </div>
  )
}