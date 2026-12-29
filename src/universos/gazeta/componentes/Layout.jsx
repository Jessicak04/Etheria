import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { T, universos } from '../../../dados/textos'
import { editorias } from '../../../dados/gazeta/materias'
import '../../../estilos/gazeta/gazeta.css'

export const BASE = '/gazeta'

const secoes = [
  { to: BASE, nome: 'Início', end: true },
  ...Object.entries(editorias).map(([slug, nome]) => ({ to: `${BASE}/${slug}`, nome })),
  { to: `${BASE}/clima`, nome: 'Clima' },
]

export default function Layout({ children }) {
  const { pathname } = useLocation()

  // Cada página nova começa do topo.
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="gz">
      <nav className="gz-universos" aria-label="Universos">
        {universos.map(u => <NavLink key={u.to} to={u.to}>{u.nome}</NavLink>)}
      </nav>

      <header className="gz-topo">
        <div className="gz-cidade">Cidadela</div>
        <h1>{T.gazeta.nome}</h1>
        <p>Verdade • Independência • Compromisso com a cidadania</p>
      </header>

      <nav className="gz-secoes" aria-label="Seções">
        {secoes.map(s => <NavLink key={s.to} to={s.to} end={s.end}>{s.nome}</NavLink>)}
      </nav>

      <main className="gz-main">{children}</main>

      <footer className="gz-rodape">Verdade • Independência • Compromisso com a cidadania</footer>
    </div>
  )
}