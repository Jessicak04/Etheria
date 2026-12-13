// Página de uma matéria. "children" entra no fim (comentários, patrocínio...).
import { useParams } from 'react-router-dom'

export default function Artigo({ itens, children }) {
  const { id } = useParams()
  const n = itens.find(i => String(i.id) === id)
  if (!n) return <p>Matéria não encontrada.</p>
  return (
    <article>
      <h2>{n.titulo}</h2>
      <p><strong>{n.sub}</strong></p>
      <small>Por {n.autor} | {n.data}{n.cat && ` | ${n.cat}`}</small>
      <div className="img" role="img" aria-label="Imagem da matéria">Imagem</div>
      {n.corpo.map((p, k) => <p key={k}>{p}</p>)}
      {children}
    </article>
  )
}
