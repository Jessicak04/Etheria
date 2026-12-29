//Configurações do Rodapé do projeto
import '../../estilos/cidadela/rodape-hud.css'

const CONTORNO = 'M51,855L27,879V905L41,919H761L780,901H1244L1264,919H1630L1648,901V869L1627,847H1407L1391,861H81L76,855Z'
const LISTRA = 'M58.5,904.8L90.4,869.1H109.9L77.4,904.8Z'

export default function RodapeHud({ texto }) {
  return (
    <div className="barra-hud">
      <svg viewBox="18 838 1639 90">
        <defs>
          <linearGradient id="barra-borda-cor" gradientUnits="userSpaceOnUse" x1="0" y1="847" x2="0" y2="919">
            <stop offset="0" stopColor="#637dff" />
            <stop offset="1" stopColor="#00cfff" />
          </linearGradient>
          <linearGradient id="barra-fundo-cor" gradientUnits="userSpaceOnUse" x1="0" y1="847" x2="0" y2="919">
            <stop offset="0" stopColor="#1d2a66" />
            <stop offset="0.55" stopColor="#0c1438" />
            <stop offset="1" stopColor="#081a30" />
          </linearGradient>
        </defs>

        {/* Contorno deslocado e fraco, como no "Sistema Online" */}
        <path d={CONTORNO} fill="none" stroke="#637dff" strokeOpacity="0.28" strokeWidth="2" transform="translate(6 5)" />
        <path className="barra-caixa" d={CONTORNO} fill="url(#barra-fundo-cor)" stroke="url(#barra-borda-cor)" strokeWidth="3" />

       {/* Barras acendendo em sequência */}
        {[-28.7, 0, 29.1, 57.1].map((x, i) => (
        <path
            key={x}
            className="barra-listra"
            d={LISTRA}
            transform={`translate(${x} 0)`}
            opacity="0.25"
       >
            <animate
            attributeName="opacity"
            values="0.25;0.9;0.25;0.25"
            keyTimes="0;0.1;0.35;1"
            dur="4s"
            begin={`${i * 0.2}s`}
            repeatCount="indefinite"
        />
        </path>
        ))}

        <text x="195" y="892" className="barra-titulo">{texto}</text>

        {/* Gráfico */}
        {[[1420, 17], [1438, 28], [1456, 40]].map(([x, altura], i) => (
          <rect
            key={x}
            className="barra-coluna"
            x={x} y={906 - altura} width="13" height={altura}
            style={{ animationDelay: `${i * -0.6}s` }}
          />
        ))}

        <path className="barra-divisor" d="M1515,866V906" />

        {/* Globo: os meridianos mudam de largura, simulando o giro */}
        <g className="barra-globo">
          <circle cx="1587.5" cy="886.8" r="25.6" />
          <path d="M1562,886.8H1613M1567,872H1608M1567,901.5H1608" />
          {[0, 1, 2].map(i => (
            <ellipse
              key={i}
              cx="1587.5" cy="886.8" rx="25.6" ry="25.6"
              style={{ animationDelay: `${-i}s` }}
            />
          ))}
        </g>
      </svg>

      <p className="barra-texto">{texto}</p>
    </div>
  )
}