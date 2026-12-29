import { tiposPino } from '../../../.../cidadela/mapas'

// Legenda dos pontos de interesse.
export default function Legenda() {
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