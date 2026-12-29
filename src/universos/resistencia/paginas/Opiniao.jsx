// Voz das ruas: Top 3 (mais lidas e mais comentadas) e os posts dos leitores, com busca.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { opinioes, totalComentarios } from '../dados/opinioes'
import { BASE } from '../dados/textos'
import { noFuturo, numero } from '../utils/formatar'
import Autor from '../componentes/Autor'
import TopOpinioes from '../componentes/TopOpinioes'

export default function Opiniao() {
  const [busca, setBusca] = useState('')
  const q = busca.trim().toLowerCase()
  const lista = opinioes.filter(o =>
    [o.titulo, o.autor, o.bairro, ...o.tags].join(' ').toLowerCase().includes(q))

  return (
    <>
      <div className="rs-cabecalho-pagina">
        <h2>Voz das ruas</h2>
        <input
          className="rs-busca" type="search" value={busca}
          onChange={e => setBusca(e.target.value)}
          placeholder="> pesquisar nos arquivos_" aria-label="Pesquisar nos arquivos"
        />
      </div>

      {/* O Top 3 some durante a busca, para não confundir com os resultados */}
      {!q && <TopOpinioes />}

      {lista.length === 0 && <p className="rs-vazio">Nenhum arquivo encontrado.</p>}

      <ul className="rs-posts">
        {lista.map(o => (
          <li key={o.id}>
            <Link to={`${BASE}/opiniao/${o.id}`} className="rs-post">
              <Autor nome={o.autor} bairro={o.bairro} />
              <h3>“{o.titulo}”</h3>
              <p className="rs-post-trecho">{o.corpo[0].texto}</p>
              <span className="rs-post-meta">{noFuturo(o.data)} · {numero(totalComentarios(o))} comentários</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}