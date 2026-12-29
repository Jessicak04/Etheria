import { useState } from 'react'
import { locais } from '../../../dados/gazeta/clima'
import { noFuturo } from '../utils/dataFicticia'
import IconeClima from '../componentes/IconeClima'

// Data real daqui a "n" dias, no formato AAAA-MM-DD.
function emDias(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  const dois = v => String(v).padStart(2, '0')
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`
}

export default function Clima() {
  const [id, setId] = useState(locais[0].id)
  const local = locais.find(l => l.id === id)

  const dados = [
    ['temp', 'Mínima / Máxima', `${local.min}° / ${local.max}°`],
    ['gota', 'Chance de chuva', `${local.chuva}%`],
    ['vento', 'Vento', `${local.vento} km/h`],
    ['umidade', 'Umidade', `${local.umidade}%`],
  ]

  return (
    <>
      <div className="gz-cabeca"><h2>Clima</h2></div>

      <div className="gz-locais">
        {locais.map(l => (
          <button key={l.id} aria-pressed={l.id === id} onClick={() => setId(l.id)}>{l.nome}</button>
        ))}
      </div>

      <section className="gz-hoje" aria-live="polite">
        <div>
          <span className="gz-chapeu">{local.nome} · Hoje</span>
          <div className="gz-agora">
            <IconeClima nome={local.icone} tamanho={130} />
            <div>
              <div className="gz-graus">{local.temp}°</div>
              <h3>{local.texto}</h3>
            </div>
          </div>
        </div>
        <div className="gz-dados">
          {dados.map(([icone, rotulo, valor]) => (
            <div key={rotulo}>
              <IconeClima nome={icone} />
              <span>{rotulo}<b>{valor}</b></span>
            </div>
          ))}
        </div>
      </section>

      <h3 className="gz-sub">Próximos dias</h3>
      <div className="gz-dias">
        {local.proximos.map((d, i) => (
          <div key={i}>
            <span className="gz-chapeu">
              {noFuturo(emDias(i + 1), { weekday: 'short', day: '2-digit' })}
            </span>
            <IconeClima nome={d.icone} tamanho={56} />
            <p>{d.texto}</p>
            <strong>{d.max}°</strong> <em>{d.min}°</em>
          </div>
        ))}
      </div>

      <h3 className="gz-sub">Em outros lugares</h3>
      <div className="gz-outros">
        {locais.filter(l => l.id !== id).map(l => (
          <button key={l.id} onClick={() => { setId(l.id); window.scrollTo(0, 0) }}>
            <IconeClima nome={l.icone} />
            <span><b>{l.nome}</b>{l.texto}</span>
            <strong>{l.temp}°</strong>
          </button>
        ))}
      </div>
    </>
  )
}