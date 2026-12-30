import { Link } from 'react-router-dom'
import { creditos } from '../utils/formatar'
import { BASE } from './Layout'
import Retrato from './Retrato'

export default function CartaoProcurado({ p }) {
  return (
    <Link to={`${BASE}/procurados/${p.slug}`} className="fx-cartao">
      <span className="fx-faixa">Procurado</span>
      <Retrato foto={p.foto} nome={p.nome} />
      <div>
        <h3>{p.nome}</h3>
        <p>Periculosidade <b className={p.periculosidade.toLowerCase()}>{p.periculosidade}</b></p>
        <p>Recompensa <b>{creditos(p.recompensa)}</b></p>
      </div>
    </Link>
  )
}
