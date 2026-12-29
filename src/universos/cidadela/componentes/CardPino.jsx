import { tiposPino } from '../../../dados/cidadela/mapas'

// Card de um ponto de interesse.
export default function CardPino({ p }) {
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
