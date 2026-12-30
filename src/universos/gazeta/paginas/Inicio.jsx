import { useState } from 'react'
import { materias } from '../../../dados/gazeta/materias'
import { noFuturo } from '../utils/dataFicticia'
import Cartao from '../componentes/Cartao'

export default function Inicio() {
  const [atual, setAtual] = useState(0)
  const [limite, setLimite] = useState(6)

  // Sempre as 3 mais recentes; o restante fica abaixo.
  const destaques = materias.slice(0, 3)
  const demais = materias.slice(3)

  const proximo = () => setAtual(i => (i + 1) % destaques.length)

  return (
    <>
      <div className="gz-cabeca">
        <h2>Últimas notícias</h2>
        <p className="gz-data">
          {noFuturo(null, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* O carrossel pausa enquanto o mouse está em cima. */}
      <div className="gz-carrossel">
        {/* As três ficam sobrepostas; uma se dissolve na outra. */}
        <div className="gz-slides">
          {destaques.map((m, i) => (
            <div key={m.id} className={i === atual ? 'gz-slide ativo' : 'gz-slide'}>
              <Cartao materia={m} destaque />
            </div>
          ))}
        </div>

        <div className="gz-pontos">
          {destaques.map((m, i) => (
            <button
              key={m.id}
              aria-label={`Destaque ${i + 1}: ${m.titulo}`}
              aria-current={i === atual}
              onClick={() => setAtual(i)}
            >
              {/* Quando a barra enche, passa para a próxima notícia. */}
              {i === atual && <i onAnimationEnd={proximo} />}
            </button>
          ))}
        </div>
      </div>

      <div className="gz-grade">
        {demais.slice(0, limite).map(m => <Cartao key={m.id} materia={m} />)}
      </div>

      {demais.length > limite && (
        <button className="gz-mais" onClick={() => setLimite(limite + 6)}>Mostrar mais</button>
      )}
    </>
  )
}