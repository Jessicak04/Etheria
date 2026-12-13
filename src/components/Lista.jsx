// Lista de matérias com busca. base = caminho do detalhe. destaque = 1º item em largura total.
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Lista({ itens, base, destaque = false }) {
  const [q, setQ] = useState('')
  const vis = itens.filter(i => i.titulo.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <input type="search" aria-label="Pesquisar" placeholder="Pesquisar" value={q} onChange={e => setQ(e.target.value)} />
      <div className="grade" style={{ marginTop: 16 }}>
        {vis.map((i, k) => (
          <Link key={i.id} to={`${base}/${i.id}`} className="card"
            style={destaque && k === 0 ? { gridColumn: '1 / -1', padding: '64px 20px' } : undefined}>
            <small>{[i.cat, i.autor, i.data].filter(Boolean).join(' | ')}</small>
            <h3>{i.titulo}</h3>
            <p>{i.sub}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
