import { useParams, Link } from 'react-router-dom'
import { procurados } from '../dados/procurados'
import { classes } from '../dados/textos'
import { creditos } from '../utils/formatar'
import { BASE } from '../componentes/Layout'
import Retrato from '../componentes/Retrato'

export default function Dossie() {
  const { slug } = useParams()
  const p = procurados.find(x => x.slug === slug)
  if (!p) return <section className="fx-largura"><p>Registro não encontrado.</p></section>

  const classe = classes.find(c => c[0] === p.classe)?.[1]
  const ficha = [
    ['Codinome', p.nome],
    ['Classe', `${classe} (${p.classe})`],
    ['Nível', p.nivel ?? 'Em avaliação'],
    ['Periculosidade', p.periculosidade],
    ['Registro F.A.I.', 'Procurado'],
    ['Status', 'Ativo'],
    ['Último local', p.ultimaLocalizacao],
    ['Recompensa', creditos(p.recompensa)],
  ]

  return (
    <section className="fx-largura">
      <Link to={`${BASE}/procurados`} className="fx-voltar">‹ Voltar aos procurados</Link>
      <div className="fx-dossie">
        <div>
          <Retrato foto={p.foto} nome={p.nome} />
          <Link className="fx-botao cheio" to={`${BASE}/contato`}>Tenho informações</Link>
        </div>
        <article>
          <span className="fx-carimbo">Classificado</span>
          <h2>{p.nome}</h2>
          <dl>
            {ficha.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <h3>Descrição</h3><p>{p.descricao}</p>
          <h3>Habilidades conhecidas</h3><p>{p.habilidades}</p>
        </article>
      </div>
    </section>
  )
}
