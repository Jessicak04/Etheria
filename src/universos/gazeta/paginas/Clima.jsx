import { useState } from 'react'
import { locais, previsao } from '../../../dados/gazeta/clima'
import { noFuturo } from '../utils/dataFicticia'
import IconeClima from '../componentes/IconeClima'

// Data daqui a "n" dias (0 = hoje).
function emDias(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d
}

// AAAA-MM-DD no horário local, para somar os 51 anos.
function texto(d) {
  const dois = v => String(v).padStart(2, '0')
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`
}

export default function Clima() {
  const [id, setId] = useState(locais[0].id)
  const local = locais.find(l => l.id === id)
  const hoje = previsao(local, new Date())

  const dados = [
    ['temp', 'Mínima / Máxima', `${hoje.min}° / ${hoje.max}°`],
    ['gota', 'Chance de chuva', `${hoje.chuva}%`],
    ['vento', 'Vento', `${hoje.vento} km/h`],
    ['umidade', 'Umidade', `${hoje.umidade}%`],
  ]

  return (
    <>
      <div className="gz-cabeca">
        <h2>Clima</h2>
        <p className="gz-data">
          {noFuturo(null, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
        </p>
      </div>

      <div className="gz-locais">
        {locais.map(l => (
          <button key={l.id} aria-pressed={l.id === id} onClick={() => setId(l.id)}>{l.nome}</button>
        ))}
      </div>

      <section className="gz-hoje" aria-live="polite">
        <div>
          <span className="gz-chapeu">{local.nome} · Hoje</span>
          <div className="gz-agora">
            <IconeClima nome={hoje.icone} tamanho={130} />
            <div>
              <div className="gz-graus">{hoje.temp}°</div>
              <h3>{hoje.texto}</h3>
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
        {[1, 2, 3, 4].map(n => {
          const data = emDias(n)
          const d = previsao(local, data)

          return (
            <div key={n}>
              <span className="gz-chapeu">
                {noFuturo(texto(data), { weekday: 'short', day: '2-digit' })}
              </span>
              <IconeClima nome={d.icone} tamanho={56} />
              <p>{d.texto}</p>
              <strong>{d.max}°</strong> <em>{d.min}°</em>
            </div>
          )
        })}
      </div>

      <h3 className="gz-sub">Em outros lugares</h3>
      <div className="gz-outros">
        {locais.filter(l => l.id !== id).map(l => {
          const p = previsao(l, new Date())

          return (
            <button key={l.id} onClick={() => { setId(l.id); window.scrollTo(0, 0) }}>
              <IconeClima nome={p.icone} />
              <span><b>{l.nome}</b>{p.texto}</span>
              <strong>{p.temp}°</strong>
            </button>
          )
        })}
      </div>
    </>
  )
}