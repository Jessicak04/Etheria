// UNIVERSO: Gazeta da Cidade (jornal impresso). Rotas: / , /noticias , /noticias/:id , /clima
// Textos em dados/textos.js | matérias e clima em dados/conteudo.js
import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Shell from '../../components/Shell'
import Lista from '../../components/Lista'
import Artigo from '../../components/Artigo'
import NaoEncontrada from '../../components/NaoEncontrada'
import { T } from '../../dados/textos'
import { gazeta, clima } from '../../dados/conteudo'

const B = '/jornal-oficial'
const menu = [
  { to: B, nome: 'Início', end: true },
  { to: `${B}/noticias`, nome: 'Notícias' },
  { to: `${B}/clima`, nome: 'Clima' },
]

// Página inicial: data e carrossel de destaques (as bolinhas trocam a matéria)
function Inicio() {
  const [i, setI] = useState(0)
  const n = gazeta[i]
  return (
    <section>
      <p>{T.gazeta.data}</p>
      <h2>Últimas notícias</h2>
      <Link to={`${B}/noticias/${n.id}`} className="destaque">
        <small>{n.cat}</small>
        <h3>{n.titulo}</h3>
        <p>{n.sub}</p>
      </Link>
      <div className="bolinhas">
        {gazeta.map((x, k) => <button key={x.id} aria-label={`Destaque ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />)}
      </div>
    </section>
  )
}

// Previsão do tempo (valores fictícios em dados/conteudo.js > clima)
function Clima() {
  return (
    <section>
      <h2>Previsão do tempo</h2>
      <div className="card">
        <h3>{clima.temp} | {clima.estado}</h3>
        <p>{clima.hora} | Mín {clima.min} | Máx {clima.max} | Chuva {clima.chuva} | Vento {clima.vento}</p>
      </div>
      <div className="grade" style={{ marginTop: 16 }}>
        {clima.proximos.map(d => (
          <div key={d.dia} className="card"><strong>{d.dia}</strong><p>Mín {d.min} | Máx {d.max} | {d.nota}</p></div>
        ))}
      </div>
      <div className="img" role="img" aria-label="Patrocínio">Patrocínio</div>
    </section>
  )
}

// Monta a moldura (Shell) e define as rotas do universo
export default function JornalOficial() {
  const t = T.gazeta
  return (
    <Shell tema="gazeta" nome={t.nome} sub={t.sub} menu={menu} rodape={t.rodape}>
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="noticias" element={<><h2>Notícias</h2><Lista itens={gazeta} base={`${B}/noticias`} destaque /></>} />
        <Route path="noticias/:id" element={<Artigo itens={gazeta}><div className="img" role="img" aria-label="Patrocínio">Patrocínio</div></Artigo>} />
        <Route path="clima" element={<Clima />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Shell>
  )
}
