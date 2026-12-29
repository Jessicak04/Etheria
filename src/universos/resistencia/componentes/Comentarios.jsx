// Comentários, exibidos ABAIXO do post. Itens com "resposta: true" ficam recuados.
// "total" é o número do título; se faltar, usa a quantidade de itens exibidos.
import { numero } from '../utils/formatar'

export default function Comentarios({ itens, total }) {
  if (!itens || itens.length === 0) return null
  const quantos = total ?? itens.length
  return (
    <section className="rs-comentarios">
      <h3>Comentários ({numero(quantos)})</h3>
      {itens.map((c, i) => (
        <div key={i} className={`rs-comentario${c.resposta ? ' resposta' : ''}`}>
          <p className="rs-com-topo"><strong>{c.nome}</strong> · {c.tempo}</p>
          <p>{c.texto}</p>
        </div>
      ))}
      {quantos > itens.length && <p className="rs-mais">Mostrando os {itens.length} mais recentes.</p>}
    </section>
  )
}