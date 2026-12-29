// Junte-se a nós: passos + canal seguro.
// POR ENQUANTO O FORMULÁRIO É SÓ VISUAL: mostra "enviado", mas nada é enviado.
import { useState } from 'react'
import { textos } from '../dados/textos'

export default function JunteSe() {
  const j = textos.junte
  const [enviado, setEnviado] = useState(false)

  function transmitir(e) {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <div className="rs-junte">
      <div>
        <h2 className="rs-titulo-grande">{j.titulo[0]} <span>{j.titulo[1]}</span></h2>
        <p className="rs-linha-fina">{j.texto}</p>
        <ol className="rs-passos">
          {j.passos.map(([titulo, texto], i) => (
            <li key={titulo}>
              <span className="rs-num-passo">{String(i + 1).padStart(2, '0')}</span>
              <p><strong>{titulo}</strong> {texto}</p>
            </li>
          ))}
        </ol>
      </div>

      <section className="rs-tracejada">
        <h2>{j.canal}</h2>
        {enviado ? (
          <>
            <p role="status">{j.enviado}</p>
            <button type="button" className="rs-botao" onClick={() => setEnviado(false)}>Enviar outro</button>
          </>
        ) : (
          <form onSubmit={transmitir}>
            <label className="rs-sr" htmlFor="rs-codinome">Codinome</label>
            <input id="rs-codinome" className="rs-campo" placeholder={j.campos.codinome} autoComplete="off" />
            <label className="rs-sr" htmlFor="rs-local">Local do ocorrido</label>
            <input id="rs-local" className="rs-campo" placeholder={j.campos.local} autoComplete="off" />
            <label className="rs-sr" htmlFor="rs-relato">Seu relato</label>
            <textarea id="rs-relato" className="rs-campo" rows="6" placeholder={j.campos.relato} />
            <button type="submit" className="rs-botao">{j.botao}</button>
          </form>
        )}
      </section>
    </div>
  )
}