import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { T } from '../../../dados/textos'
import BarraUniversos from '../../../components/BarraUniversos'
import { editorias } from '../dados/materias'
import '../estilos/gazeta.css'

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
      <BarraUniversos destaque="#c23b34" />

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