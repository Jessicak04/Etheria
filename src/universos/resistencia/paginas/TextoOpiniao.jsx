// Um post de opinião: autor, texto, hashtags e comentários embaixo; lateral com investigações e outras opiniões.
import { useParams } from 'react-router-dom'
import NaoEncontrada from '../../../components/NaoEncontrada'
import { opinioes, totalComentarios } from '../dados/opinioes'
import { noFuturo, numero } from '../utils/formatar'
import Foto from '../componentes/Foto'
import Autor from '../componentes/Autor'
import BlocosMateria from '../componentes/BlocosMateria'
import Comentarios from '../componentes/Comentarios'
import { UltimasInvestigacoes, VozDasRuas, Apoie } from '../componentes/Lateral'

export default function TextoOpiniao() {
  const { id } = useParams()
  const o = opinioes.find(x => x.id === id)
  if (!o) return <NaoEncontrada />

  return (
    <div className="rs-duas">
      <article className="rs-materia rs-post-aberto">
        <span className="rs-rotulo">Voz das ruas · Opinião</span>
        <h2>“{o.titulo}”</h2>

        <div className="rs-post-cabeca">
          <Autor nome={o.autor} bairro={o.bairro} />
          <p className="rs-post-info">
            {noFuturo(o.data)} · {numero(o.leituras)} leituras · {numero(totalComentarios(o))} comentários
          </p>
        </div>

        {o.imagem && <figure><Foto arquivo={o.imagem} /></figure>}
        <BlocosMateria blocos={o.corpo} />

        <ul className="rs-tags">
          {o.tags.map(t => <li key={t}>#{t}</li>)}
        </ul>

        <Comentarios itens={o.comentarios} total={o.totalComentarios} />
      </article>

      <aside className="rs-lateral">
        <UltimasInvestigacoes />
        <VozDasRuas excluir={o.id} />
        <Apoie />
      </aside>
    </div>
  )
}