import '../estilos/cidadela/escala.css'

// Escalas fictícias: uma para cada nível do mapa.
const ESCALAS = {
  pais: [0, 50, 100],
  cidadela: [0, 5, 10],
  pontos: [0, 250, 500],
}

export default function EscalaMapa({ nivel }) {
  const marcas = ESCALAS[nivel ?? 'pais']

  return (
    <svg className="escala" viewBox="0 0 200 34" role="img" aria-label="Escala do mapa">
      {/* Cada número fica centralizado no seu traço */}
      <path d="M20,30H180M20,20V31M100,23V31M180,20V31" />
      {marcas.map((m, i) => (
        <text key={m} x={20 + i * 80} y="14">{m}</text>
      ))}
    </svg>
  )
}