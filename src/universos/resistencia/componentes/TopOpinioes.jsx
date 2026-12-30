// Top 3 das opiniões mais acessadas (calculado a partir de dados/opinioes.js).
import { Link } from 'react-router-dom'
import { opinioes } from '../dados/opinioes'
import { BASE } from '../dados/textos'
import { numero } from '../utils/formatar'

const maisAcessadas = [...opinioes].sort((a, b) => b.leituras - a.leituras).slice(0, 3)

export default function TopOpinioes() {
  return (
    <div className="rs-top3">
      <section className="rs-ranking">
        <h3>Mais acessadas</h3>
        <ol>
          {maisAcessadas.map((o, i) => (
            <li key={o.id}>
              <Link to={`${BASE}/opiniao/${o.id}`}>
                <span className="rs-pos">{i + 1}</span>
                <span className="rs-rank-titulo">{o.titulo}</span>
                <span className="rs-rank-metrica">{numero(o.leituras)} acessos</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}