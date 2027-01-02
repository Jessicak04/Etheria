// Menu que troca de universo. Usado pela Gazeta, Resistência e F.A.I.
import { NavLink } from 'react-router-dom'
import { universos } from '../dados/textos'
import './barra-universos.css'

// "destaque" é a cor da linha do universo atual.
export default function BarraUniversos({ destaque }) {
  return (
    <nav className="barra-universos" aria-label="Universos" style={{ '--destaque': destaque }}>
      {universos.map(u => <NavLink key={u.to} to={u.to}>{u.nome}</NavLink>)}
    </nav>
  )
}