import { useState } from 'react'
import { useParams } from 'react-router-dom'
import NaoEncontrada from '../../../components/NaoEncontrada'
import { materias, editorias } from '../../../dados/gazeta/materias'
import Cartao from '../componentes/Cartao'

export default function Editoria() {
  const { editoria } = useParams()
  if (!editorias[editoria]) return <NaoEncontrada />
  // "key" zera a busca ao trocar de editoria.
  return <Lista key={editoria} slug={editoria} />
}

function Lista({ slug }) {
  const [busca, setBusca] = useState('')
  const [limite, setLimite] = useState(7)

  const achadas = materias.filter(m =>
    m.editoria === slug && m.titulo.toLowerCase().includes(busca.toLowerCase())
  )
  const [primeira, ...demais] = achadas

  return (
    <>
      <div className="gz-cabeca">
        <h2>{editorias[slug]}</h2>
        <input
          type="search"
          value={busca}
          onChange={e => setBusca(e.target.value)}
          placeholder={`Pesquisar em ${editorias[slug]}…`}
          aria-label="Pesquisar"
        />
      </div>

      {primeira ? <Cartao materia={primeira} destaque /> : <p>Nenhuma matéria encontrada.</p>}

      <div className="gz-grade">
        {demais.slice(0, limite - 1).map(m => <Cartao key={m.id} materia={m} />)}
      </div>

      {achadas.length > limite && (
        <button className="gz-mais" onClick={() => setLimite(limite + 6)}>Carregar mais</button>
      )}
    </>
  )
}