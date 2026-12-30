import { useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { universos } from '../../../dados/textos'
import { estadoAtual, estados } from '../dados/textos'
import { dataDoUniverso } from '../utils/formatar'
import emblema from '../assets/emblema.svg'
import '../estilos/fai.css'

export const BASE = '/fai'

const secoes = [
  { to: BASE, nome: 'Início', end: true },
  { to: `${BASE}/sobre`, nome: 'A F.A.I.' },
  { to: `${BASE}/procurados`, nome: 'Procurados' },
  { to: `${BASE}/contato`, nome: 'Fale conosco' },
]

export default function Layout({ children }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const estado = estados[estadoAtual]

  return (
    <div className="fx">
      <nav className="fx-universos" aria-label="Universos">
        {universos.map(u => <NavLink key={u.to} to={u.to}>{u.nome}</NavLink>)}
      </nav>

      <div className="fx-oficial">
        <span>Site oficial do Governo da Cidadela · Diretoria de Segurança</span>
        <span>{dataDoUniverso(null, { dateStyle: 'full' })}</span>
      </div>

      <header className="fx-topo">
        <Link to={BASE} className="fx-marca">
          <img src={emblema} alt="" />
          <span><b>F.A.I.</b>Força de Apoio à Integridade</span>
        </Link>
        <nav aria-label="Seções">
          {secoes.map(s => <NavLink key={s.to} to={s.to} end={s.end}>{s.nome}</NavLink>)}
        </nav>
      </header>

      <div className={`fx-estado ${estadoAtual}`} role="status">
        <b>{estado.nome}</b> {estado.texto}
      </div>

      <main>{children}</main>

      <footer>
        <img src={emblema} alt="" />
        <p>Segurança · Respeito · Proteção</p>
        <small>Governo da Cidadela – Diretoria de Segurança | Denúncias 24h</small>
      </footer>
    </div>
  )
}
