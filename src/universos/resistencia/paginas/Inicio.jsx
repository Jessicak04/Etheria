// Página inicial: matéria de destaque, Voz das ruas, duas matérias menores e chamada para enviar relato.
import { Link } from 'react-router-dom'
import { materias } from '../dados/materias'
import { opinioes } from '../dados/opinioes'
import { textos, BASE } from '../dados/textos'
import { noFuturo } from '../utils/formatar'
import Foto from '../componentes/Foto'

export default function Inicio() {
  const [destaque, ...outras] = materias
  const c = textos.chamada

  return (
    <div className="rs-grade-inicio">
      <div>
        <Link to={`${BASE}/noticias/${destaque.id}`} className="rs-hero">
          <Foto arquivo={destaque.imagem} className="rs-foto-fundo" />
          <div className="rs-hero-texto">
            <span className="rs-rotulo">{destaque.tipo} • {noFuturo(destaque.data)}</span>
            <h2>{destaque.titulo}</h2>
            <p>{destaque.abertura ?? destaque.resumo}</p>
          </div>
        </Link>

        <section className="rs-voz">
          <h2 className="rs-subtitulo">Voz das ruas</h2>
          <ul>
            {opinioes.slice(0, 3).map(o => (
              <li key={o.id}>
                <Link to={`${BASE}/opiniao/${o.id}`}>
                  <div>
                    <h3>“{o.titulo}”</h3>
                    <span className="rs-por">por {o.autor} · {o.bairro}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="rs-coluna">
        {outras.slice(0, 2).map(m => (
          <Link key={m.id} to={`${BASE}/noticias/${m.id}`} className="rs-cartao">
            <Foto arquivo={m.imagem} />
            <div className="rs-cartao-texto">
              <span className="rs-rotulo">{m.selo}</span>
              <h3>{m.titulo}</h3>
              <p>{m.resumo}</p>
            </div>
          </Link>
        ))}

        <section className="rs-tracejada">
          <h2>{c.titulo}</h2>
          <p>{c.texto}</p>
          <Link className="rs-botao" to={`${BASE}/junte-se`}>{c.botao}</Link>
        </section>
      </div>
    </div>
  )
}