// Moldura da Resistência: barra de universos, cabeçalho com emblema, menu,
// faixa "última hora" e rodapé.
import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { universos } from '../../../dados/textos'
import { textos, BASE } from '../dados/textos'
import emblema from '../assets/emblema.svg'
import '../estilos/resistencia.css'

const secoes = [
  { to: BASE, nome: 'Início', end: true },
  { to: `${BASE}/noticias`, nome: 'Notícias' },
  { to: `${BASE}/opiniao`, nome: 'Opinião' },
]

export default function Layout({ children }) {
  const { pathname } = useLocation()

  // Cada página nova começa do topo.
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  const ultimaHora = textos.ultimaHora.join('  •  ') + '  •  '
  const [nome1, nome2] = textos.nome

  return (
    <div className="rs">
      <nav className="rs-universos" aria-label="Universos">
        <div className="rs-in">
          {universos.map(u => <NavLink key={u.to} to={u.to}>{u.nome}</NavLink>)}
        </div>
      </nav>

      <header className="rs-topo">
        <div className="rs-in rs-topo-in">
          <Link to={BASE} className="rs-marca">
            <img className="rs-emblema" src={emblema} alt="" />
            <div>
              <h1>{nome1} <span>{nome2}</span></h1>
              <p className="rs-sub">{textos.subtitulo}</p>
            </div>
          </Link>
          <p className="rs-selo"><span className="rs-ponto" aria-hidden="true" />{textos.selo}</p>
        </div>
      </header>

      <nav className="rs-menu" aria-label="Seções">
        <div className="rs-in rs-menu-in">
          <div className="rs-menu-links">
            {secoes.map(s => <NavLink key={s.to} to={s.to} end={s.end}>{s.nome}</NavLink>)}
          </div>
          <NavLink to={`${BASE}/junte-se`} className="rs-cta">Junte-se a nós</NavLink>
        </div>
      </nav>

      {/* Faixa rolando: o texto é repetido duas vezes para o loop não ter emenda */}
      <div className="rs-in">
        <div className="rs-faixa">
          <span className="rs-faixa-rotulo">Última hora</span>
          <div className="rs-faixa-janela">
            <p className="rs-faixa-texto">
              <span>{ultimaHora}</span>
              <span aria-hidden="true">{ultimaHora}</span>
            </p>
          </div>
        </div>
      </div>

      <main className="rs-in rs-main">{children}</main>

      <footer className="rs-rodape">{textos.rodape}</footer>
    </div>
  )
}