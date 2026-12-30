import { Link } from 'react-router-dom'
import { numeros, comunicados, divisoes } from '../dados/textos'
import { procurados } from '../dados/procurados'
import { dataDoUniverso } from '../utils/formatar'
import { BASE } from '../componentes/Layout'
import CartaoProcurado from '../componentes/CartaoProcurado'
import Titulo from '../componentes/Titulo'

export default function Inicio() {
  return (
    <>
      <section className="fx-capa">
        <div className="fx-largura">
          <span className="fx-etiqueta">Força de Apoio à Integridade</span>
          <h1>Segurança.<br />Respeito.<br /><em>Proteção.</em></h1>
          <p>Quando a ameaça está além do que um policial comum pode enfrentar, a F.A.I. está pronta para agir.</p>
          <Link className="fx-botao cheio" to={`${BASE}/contato`}>Denunciar agora</Link>
          <Link className="fx-botao" to={`${BASE}/contato#alistamento`}>Aliste-se</Link>
        </div>
      </section>

      <ul className="fx-numeros">
        {numeros.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}
      </ul>

      <section className="fx-largura">
        <Titulo sobre="Boletim oficial">Comunicados</Titulo>
        <div className="fx-colunas tres">
          {comunicados.map(c => (
            <article key={c.titulo} className="fx-comunicado">
              <time>{dataDoUniverso(c.data)}</time>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </article>
          ))}
        </div>

        <Titulo sobre="Colabore">Mais procurados</Titulo>
        <div className="fx-colunas quatro">
          {procurados.map(p => <CartaoProcurado key={p.slug} p={p} />)}
        </div>

        <Titulo sobre="Estrutura">Nossas divisões</Titulo>
        <div className="fx-colunas quatro">
          {divisoes.map(d => (
            <article key={d.sigla} className="fx-divisao">
              <b>{d.sigla}</b><h3>{d.nome}</h3><p>{d.texto}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
