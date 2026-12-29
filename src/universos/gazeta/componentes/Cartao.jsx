import { Link } from 'react-router-dom'
import { editorias } from '../../../dados/gazeta/materias'
import { noFuturo } from '../utils/dataFicticia'
import { BASE } from './Layout'
import Foto from './Foto'

export default function Cartao({ materia: m, destaque = false }) {
  return (
    <Link to={`${BASE}/materia/${m.id}`} className={destaque ? 'gz-destaque' : 'gz-cartao'}>
      <Foto arquivo={m.imagem} loading="lazy" />
      <div>
        <span className="gz-chapeu">{editorias[m.editoria]}</span>
        <h3>{m.titulo}</h3>
        <p>{m.resumo}</p>
        <small>Por {m.autor} · {noFuturo(m.data)}</small>
      </div>
    </Link>
  )
}