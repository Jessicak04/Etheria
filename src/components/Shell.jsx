
import { NavLink } from 'react-router-dom'
import { universos } from '../dados/textos'

export default function Shell({
  tema,
  nome,
  sub,
  menu,
  rodape,
  children
}) {
  const base = import.meta.env.BASE_URL

  // Data ficcional do sistema: data atual + 51 anos.
  const dataAtual = new Date()
  dataAtual.setFullYear(dataAtual.getFullYear() + 51)

  const dataSistema = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }).format(dataAtual)

  const nomesUniversos = {
    '/cidadela': 'Cidadela',
    '/jornal-oficial': 'Gazetta',
    '/resistencia': 'Resistência',
    '/fai': 'F.A.I.'
  }

  return (
    <div className={`site ${tema}`}>

      {/* =================================================
          CABEÇALHO
      ================================================= */}

      <header className="topo">

        {/* Identidade visual */}
        <div className="topo-identidade">

          {tema === 'cidadela' && (
            <img
              className="logo"
              src={`${base}logo_etheria.svg`}
              alt="Etheria"
            />
          )}

          <div className="topo-titulos">
            <h1>{nome}</h1>

            {sub && <p>{sub}</p>}
          </div>

        </div>


        {/* Menu gráfico exclusivo da Cidadela */}
        {tema === 'cidadela' && (
          <nav className="global" aria-label="Universos">

            <div className="menu-cidadela">

              <img
                className="menu-cidadela-moldura"
                src={`${base}menu-cidadela.svg`}
                alt=""
              />

              <div className="menu-cidadela-links">

                {universos.map(u => (
                  <NavLink
                    key={u.to}
                    to={u.to}
                    className="menu-cidadela-link"
                  >
                    {nomesUniversos[u.to] || u.nome}
                  </NavLink>
                ))}

              </div>

            </div>

          </nav>
        )}


        {/* Indicador do sistema */}
        {tema === 'cidadela' && (
          <div className="sistema-status">

            <img
              src={`${base}sistema-online.svg`}
              alt=""
            />

            <div className="sistema-informacoes">
              <span className="sistema-titulo">
                SISTEMA ONLINE
              </span>

              <span className="sistema-data">
                {dataSistema}
              </span>
            </div>

          </div>
        )}

      </header>


      {/* =================================================
          MENU DOS DEMAIS UNIVERSOS
      ================================================= */}

      {tema !== 'cidadela' && (
        <nav className="global" aria-label="Universos">

          {universos.map(u => (
            <NavLink
              key={u.to}
              to={u.to}
            >
              {u.nome}
            </NavLink>
          ))}

        </nav>
      )}


      {/* =================================================
          SUBMENU
      ================================================= */}

      {menu && (
        <nav className="sub" aria-label="Seções">

          {menu.map(m => (
            <NavLink
              key={m.to}
              to={m.to}
              end={m.end}
            >
              {m.nome}
            </NavLink>
          ))}

        </nav>
      )}


      {/* =================================================
          CONTEÚDO PRINCIPAL
      ================================================= */}

      <main className="conteudo-principal">
        {children}
      </main>


      {/* =================================================
          RODAPÉ
      ================================================= */}

      <footer className="rodape">
        {rodape}
      </footer>

    </div>
  )
}
