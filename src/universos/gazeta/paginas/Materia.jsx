import { useParams, Link } from 'react-router-dom'
import NaoEncontrada from '../../../components/NaoEncontrada'
import { materias, editorias } from '../../../dados/gazeta/materias'
import { noFuturo } from '../utils/dataFicticia'
import { BASE } from '../componentes/Layout'
import Foto from '../componentes/Foto'

export default function Materia() {
  const { id } = useParams()
  const m = materias.find(x => x.id === id)
  if (!m) return <NaoEncontrada />

  const outras = materias.filter(x => x.id !== id && x.editoria === m.editoria).slice(0, 3)

  return (
    <article className="gz-materia">
      <span className="gz-chapeu">{editorias[m.editoria]}</span>
      <h2>{m.titulo}</h2>
      <p className="gz-linha-fina">{m.resumo}</p>
      <div className="gz-assinatura">Por {m.autor} · {noFuturo(m.data)}</div>

      {/* Sem imagem cadastrada, o Foto mostra a tela padrão. */}
      <figure>
        <Foto arquivo={m.imagem} alt={m.legenda ?? m.titulo} />
        {m.legenda && <figcaption>{m.legenda}</figcaption>}
      </figure>

      {m.corpo.map((paragrafo, i) => <p key={i} className="gz-texto">{paragrafo}</p>)}
      {m.citacao && <blockquote>“{m.citacao}”</blockquote>}

      {m.comentarios.length > 0 && (
        <section className="gz-comentarios">
          <h3>Comentários ({m.comentarios.length})</h3>
          {m.comentarios.map((c, i) => (
            <div key={i} className={c.resposta ? 'resposta' : ''}>
              <strong>{c.nome}</strong> · {c.tempo}
              <br />
              {c.texto}
            </div>
          ))}
        </section>
      )}

      <aside className="gz-relacionadas">
        {outras.map(x => (
          <Link key={x.id} to={`${BASE}/materia/${x.id}`}>
            <span className="gz-chapeu">{editorias[x.editoria]}</span>
            <h3>{x.titulo}</h3>
          </Link>
        ))}
      </aside>
    </article>
  )
}