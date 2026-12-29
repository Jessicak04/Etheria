import { useState } from 'react'
import { materias } from '../../../dados/gazeta/materias'
import { noFuturo } from '../utils/dataFicticia'
import Cartao from '../componentes/Cartao'

export default function Inicio() {
  const [atual, setAtual] = useState(0)
  const destaques = materias.slice(0, 3)

  return (
    <>
      <p className="gz-data">
        {noFuturo(null, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
      </p>
      <h2 className="gz-titulo">Últimas notícias</h2>

      <Cartao materia={destaques[atual]} destaque />

      <div className="gz-pontos">
        {destaques.map((m, i) => (
          <button
            key={m.id}
            aria-label={`Destaque ${i + 1}: ${m.titulo}`}
            aria-current={i === atual}
            onClick={() => setAtual(i)}
          />
        ))}
      </div>

      <div className="gz-grade">
        {materias.slice(3, 6).map(m => <Cartao key={m.id} materia={m} />)}
      </div>
    </>
  )
}