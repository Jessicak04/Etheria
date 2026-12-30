import { historia, escala, classes } from '../dados/textos'
import Titulo from '../componentes/Titulo'

export default function Sobre() {
  return (
    <section className="fx-largura">
      <Titulo sobre="Quem somos">Nossa história</Titulo>
      <ol className="fx-linha">
        {historia.map(h => (
          <li key={h.titulo}>
            <span>{h.marco}</span>
            <div><h3>{h.titulo}</h3><p>{h.texto}</p></div>
          </li>
        ))}
      </ol>

      <Titulo sobre="Informação ao cidadão">Escala Inumana</Titulo>
      <table className="fx-tabela">
        <thead><tr><th>Nível</th><th>Classificação</th><th>Alcance da ameaça</th></tr></thead>
        <tbody>
          {escala.map(([n, nome, ameaca]) => (
            <tr key={n} className={n >= 6 ? 'critico' : ''}><td>{n}</td><td>{nome}</td><td>{ameaca}</td></tr>
          ))}
        </tbody>
      </table>

      <Titulo sobre="Registro">Classes sociais</Titulo>
      <ul className="fx-classes">
        {classes.map(([letra, nome]) => <li key={letra}><b>{letra}</b>{nome}</li>)}
      </ul>
    </section>
  )
}
