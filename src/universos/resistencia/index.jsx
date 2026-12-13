// UNIVERSO: Resistência (jornal independente). Rotas: / , /noticias , /noticias/:id , /opiniao , /opiniao/:id , /junte-se
// Textos em dados/textos.js | matérias, opiniões e comentários em dados/conteudo.js
import { Routes, Route, Link } from 'react-router-dom'
import Shell from '../../components/Shell'
import Lista from '../../components/Lista'
import Artigo from '../../components/Artigo'
import Comentarios from '../../components/Comentarios'
import NaoEncontrada from '../../components/NaoEncontrada'
import { T } from '../../dados/textos'
import { resistencia, opinioes, comentarios } from '../../dados/conteudo'

const B = '/resistencia'
const menu = [
  { to: B, nome: 'Início', end: true },
  { to: `${B}/noticias`, nome: 'Notícias' },
  { to: `${B}/opiniao`, nome: 'Opinião' },
  { to: `${B}/junte-se`, nome: 'Junte-se a nós' },
]

// Página inicial: matéria de destaque à esquerda, duas menores à direita
function Inicio() {
  const [destaque, ...outras] = resistencia
  return (
    <div className="duas-col">
      <Link to={`${B}/noticias/${destaque.id}`} className="card">
        <h2>{destaque.titulo}</h2><p>{destaque.sub}</p>
      </Link>
      <div style={{ display: 'grid', gap: 16 }}>
        {outras.slice(0, 2).map(n => (
          <Link key={n.id} to={`${B}/noticias/${n.id}`} className="card"><h3>{n.titulo}</h3><p>{n.sub}</p></Link>
        ))}
      </div>
    </div>
  )
}

// Matéria: texto à esquerda; últimas investigações, comentários e apoio na lateral
function Materia() {
  const a = T.resistencia.apoio
  return (
    <div className="duas-col">
      <Artigo itens={resistencia} />
      <aside>
        <section className="card">
          <h3>Últimas investigações</h3>
          {resistencia.map(n => <p key={n.id}><Link to={`${B}/noticias/${n.id}`}>{n.titulo}</Link></p>)}
        </section>
        <section className="card"><Comentarios itens={comentarios} /></section>
        <section className="card">
          <h3>{a.titulo}</h3><p>{a.texto}</p>
          <a className="btn" href="#">{a.botao}</a>
        </section>
      </aside>
    </div>
  )
}

// Monta a moldura (Shell), a faixa de últimas notícias e as rotas do universo
export default function Resistencia() {
  const t = T.resistencia
  return (
    <Shell tema="resistencia" nome={t.nome} sub={t.sub} menu={menu} rodape={t.rodape}>
      <div className="ticker" role="marquee" aria-label="Últimas notícias"><span>{t.ticker.repeat(4)}</span></div>
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="noticias" element={<><h2>Notícias</h2><Lista itens={resistencia} base={`${B}/noticias`} /></>} />
        <Route path="noticias/:id" element={<Materia />} />
        <Route path="opiniao" element={<><h2>Opinião</h2><Lista itens={opinioes} base={`${B}/opiniao`} /></>} />
        <Route path="opiniao/:id" element={<Artigo itens={opinioes}><Comentarios itens={comentarios} /></Artigo>} />
        <Route path="junte-se" element={<section><h2>{t.junte.titulo}</h2><p>{t.junte.texto}</p></section>} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Shell>
  )
}
