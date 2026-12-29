// Caixas da coluna lateral, usadas nas páginas de matéria e de opinião.
import { Link } from 'react-router-dom'
import { materias } from '../dados/materias'
import { opinioes } from '../dados/opinioes'
import { textos, BASE } from '../dados/textos'

export function UltimasInvestigacoes() {
  return (
    <section className="rs-caixa-lateral">
      <h3>Últimas investigações</h3>
      <ul>
        {materias.slice(0, 4).map(m => (
          <li key={m.id}><Link to={`${BASE}/noticias/${m.id}`}>{m.titulo}</Link></li>
        ))}
      </ul>
    </section>
  )
}

// "excluir" tira da lista o post que já está aberto
export function VozDasRuas({ excluir }) {
  const lista = opinioes.filter(o => o.id !== excluir).slice(0, 4)
  return (
    <section className="rs-caixa-lateral">
      <h3>Voz das ruas</h3>
      <ul>
        {lista.map(o => (
          <li key={o.id}>
            <Link to={`${BASE}/opiniao/${o.id}`}>
              “{o.titulo}”
              <span className="rs-por">por {o.autor} · {o.bairro}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="rs-ver-todas" to={`${BASE}/opiniao`}>Ver todas as opiniões</Link>
    </section>
  )
}

export function Apoie() {
  const a = textos.apoio
  return (
    <section className="rs-tracejada">
      <h3>{a.titulo}</h3>
      <p>{a.texto}</p>
      <a className="rs-botao" href="#">{a.botao}</a>
    </section>
  )
}