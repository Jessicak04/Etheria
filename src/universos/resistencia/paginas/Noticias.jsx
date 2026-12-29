// Lista de notícias com busca "nos arquivos".
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { materias } from '../dados/materias'
import { BASE } from '../dados/textos'
import { noFuturo } from '../utils/formatar'
import Foto from '../componentes/Foto'

export default function Noticias() {
  const [busca, setBusca] = useState('')
  const q = busca.trim().toLowerCase()
  const lista = materias.filter(m => (m.titulo + ' ' + m.resumo).toLowerCase().includes(q))

  return (
    <>
      <div className="rs-cabecalho-pagina">
        <h2>Notícias</h2>
        <input
          className="rs-busca" type="search" value={busca}
          onChange={e => setBusca(e.target.value)}
          placeholder="> pesquisar nos arquivos_" aria-label="Pesquisar nos arquivos"
        />
      </div>

      {lista.length === 0 && <p className="rs-vazio">Nenhum arquivo encontrado.</p>}

      <div className="rs-cartoes">
        {lista.map(m => (
          <Link key={m.id} to={`${BASE}/noticias/${m.id}`} className="rs-cartao">
            <Foto arquivo={m.imagem} />
            <div className="rs-cartao-texto">
              <span className="rs-rotulo">{m.tipo} · {noFuturo(m.data)}</span>
              <h3>{m.titulo}</h3>
              <p>{m.resumo}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}