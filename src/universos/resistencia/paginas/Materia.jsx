// Página de uma matéria: texto e comentários à esquerda; investigações, opiniões e apoio na lateral.
import { useParams } from 'react-router-dom'
import NaoEncontrada from '../../../components/NaoEncontrada'
import { materias } from '../dados/materias'
import { noFuturo } from '../utils/formatar'
import Foto from '../componentes/Foto'
import BlocosMateria from '../componentes/BlocosMateria'
import Comentarios from '../componentes/Comentarios'
import { UltimasInvestigacoes, VozDasRuas, Apoie } from '../componentes/Lateral'

export default function Materia() {
  const { id } = useParams()
  const m = materias.find(x => x.id === id)
  if (!m) return <NaoEncontrada />

  return (
    <div className="rs-duas">
      <article className="rs-materia">
        <span className="rs-rotulo">{m.tipo} · Arquivo {m.arquivo}</span>
        <h2>{m.titulo}</h2>
        <p className="rs-linha-fina">{m.resumo}</p>
        <p className="rs-assinatura">por {m.autor} · {noFuturo(m.data)}</p>
        <figure><Foto arquivo={m.imagem} alt={m.legenda ?? ''} /></figure>
        <BlocosMateria blocos={m.corpo} />
        <Comentarios itens={m.comentarios} total={m.totalComentarios} />
      </article>

      <aside className="rs-lateral">
        <UltimasInvestigacoes />
        <VozDasRuas />
        <Apoie />
      </aside>
    </div>
  )
}