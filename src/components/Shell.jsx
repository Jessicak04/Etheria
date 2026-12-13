// Moldura comum: logo + título, menu entre universos, submenu e rodapé.
// Cada universo só passa o tema (cores no index.css), os textos e o submenu.
import { NavLink } from 'react-router-dom'
import { universos } from '../dados/textos'

export default function Shell({ tema, nome, sub, menu, rodape, children }) {
  return (
    <div className={`site ${tema}`}>
      <header className="topo">
        <div className="logo" role="img" aria-label="Logo (trocar)" />
        <div><h1>{nome}</h1>{sub && <p>{sub}</p>}</div>
      </header>
      <nav className="global" aria-label="Universos">
        {universos.map(u => <NavLink key={u.to} to={u.to}>{u.nome}</NavLink>)}
      </nav>
      {menu && (
        <nav className="sub" aria-label="Seções">
          {menu.map(m => <NavLink key={m.to} to={m.to} end={m.end}>{m.nome}</NavLink>)}
        </nav>
      )}
      <main>{children}</main>
      <footer className="rodape">{rodape}</footer>
    </div>
  )
}
