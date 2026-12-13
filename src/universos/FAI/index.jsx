// UNIVERSO: F.A.I. (agência governamental). Rotas: / , /historia , /procurados , /procurados/:slug , /contato
// Textos em dados/textos.js | procurados em dados/conteudo.js
import { Routes, Route, Link, useParams } from 'react-router-dom'
import Shell from '../../components/Shell'
import NaoEncontrada from '../../components/NaoEncontrada'
import { T } from '../../dados/textos'
import { procurados } from '../../dados/conteudo'

const B = '/fai'
const menu = [
  { to: B, nome: 'Início', end: true },
  { to: `${B}/historia`, nome: 'A F.A.I.' },
  { to: `${B}/procurados`, nome: 'Procurados' },
  { to: `${B}/contato`, nome: 'Fale conosco' },
]

// Lista de procurados (dados/conteudo.js > procurados)
function Procurados() {
  return (
    <section>
      <h2>Procurados</h2>
      <div className="grade">
        {procurados.map(p => (
          <Link key={p.slug} to={`${B}/procurados/${p.slug}`} className="card">
            <div className="img" role="img" aria-label={`Foto de ${p.nome}`} style={{ aspectRatio: '1' }}>Foto</div>
            <h3>{p.nome}</h3>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Dossiê: ficha de registro de um procurado
function Dossie() {
  const { slug } = useParams()
  const p = procurados.find(x => x.slug === slug)
  if (!p) return <NaoEncontrada />
  return (
    <article>
      <span className="selo">Procurado</span>
      <h2>{p.nome}</h2>
      <div className="img" role="img" aria-label={`Foto de ${p.nome}`} style={{ aspectRatio: '4/3' }}>Foto</div>
      {Object.entries(p.ficha).map(([k, v]) => (
        <div className="ficha" key={k}><span>{k}</span><strong>{v}</strong></div>
      ))}
      <p>{p.historia}</p>
    </article>
  )
}

// Página inicial: lema, texto de abertura, botão de denúncia e procurados
function Inicio() {
  return (
    <>
      <h2>{T.fai.lema}</h2>
      <p>{T.fai.intro}</p>
      <Link to={`${B}/contato`} className="btn">Denuncie</Link>
      <div style={{ marginTop: 48 }}><Procurados /></div>
    </>
  )
}

// Monta a moldura (Shell) e define as rotas do universo
export default function FAI() {
  const t = T.fai
  return (
    <Shell tema="fai" nome={t.nome} sub={t.sub} menu={menu} rodape={t.rodape}>
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="historia" element={<section><h2>História</h2><p>{t.historia}</p></section>} />
        <Route path="procurados" element={<Procurados />} />
        <Route path="procurados/:slug" element={<Dossie />} />
        <Route path="contato" element={
          <section>
            <h2>Fale conosco</h2><p>{t.contato}</p>
            <a className="btn" href="#">Denuncie</a>
            <h2 style={{ marginTop: 48 }}>Faça parte</h2><p>{t.candidatura}</p>
            <a className="btn" href="#">Baixar regulamento</a>
          </section>
        } />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Shell>
  )
}
