// Top 3 de opiniões: mais lidas e mais comentadas (calculado a partir de dados/opinioes.js).
import { Link } from 'react-router-dom'
import { opinioes, totalComentarios } from '../dados/opinioes'
import { BASE } from '../dados/textos'
import { numero } from '../utils/formatar'

const maisLidas = [...opinioes].sort((a, b) => b.leituras - a.leituras).slice(0, 3)
const maisComentadas = [...opinioes].sort((a, b) => totalComentarios(b) - totalComentarios(a)).slice(0, 3)

function Ranking({ titulo, itens, metrica }) {
  return (
    <section className="rs-ranking">
      <h3>{titulo}</h3>
      <ol>
        {itens.map((o, i) => (
          <li key={o.id}>
            <Link to={`${BASE}/opiniao/${o.id}`}>
              <span className="rs-pos">{i + 1}</span>
              <span className="rs-rank-titulo">{o.titulo}</span>
              <span className="rs-rank-metrica">{metrica(o)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function TopOpinioes() {
  return (
    <div className="rs-top3">
      <Ranking titulo="Top 3 · Mais lidas" itens={maisLidas} metrica={o => `${numero(o.leituras)} leituras`} />
      <Ranking titulo="Top 3 · Mais comentadas" itens={maisComentadas} metrica={o => `${numero(totalComentarios(o))} comentários`} />
    </div>
  )
}