import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { requisitos } from '../dados/textos'
import { publico } from '../utils/formatar'
import Titulo from '../componentes/Titulo'

export default function FaleConosco() {
  const [enviado, setEnviado] = useState(false)
  const { hash } = useLocation()

  // Permite abrir a página direto no alistamento.
  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 0)
  }, [hash])

  // Demonstração: nada é enviado nem guardado.
  const enviar = e => {
    e.preventDefault()
    e.target.reset()
    setEnviado(true)
  }

  return (
    <section className="fx-largura">
      <Titulo sobre="Central 24 horas">Denuncie</Titulo>
      <div className="fx-colunas dois">
        <form className="fx-form" onSubmit={enviar}>
          <label>Tipo de ocorrência
            <select required defaultValue="">
              <option value="" disabled>Selecione</option>
              <option>Atividade de Inumano</option>
              <option>Procurado avistado</option>
              <option>Outro</option>
            </select>
          </label>
          <label>Local<input required placeholder="Ex.: Distrito de Ferro" /></label>
          <label>O que você viu?<textarea required rows="5" /></label>
          <button className="fx-botao cheio">Enviar denúncia</button>
          {enviado && (
            <p className="fx-enviado" role="status">✓ Denúncia enviada corretamente.</p>
          )}
        </form>

        <div className="fx-orientacoes">
          <h3>Em caso de ameaça</h3>
          <ul>
            <li><b>Não intervenha.</b> Deixe a ação para as equipes treinadas.</li>
            <li><b>Mantenha distância.</b> Procure abrigo longe de janelas.</li>
            <li><b>Informe com precisão.</b> Local, horário e o que foi visto.</li>
          </ul>
        </div>
      </div>

      <div id="alistamento">
        <Titulo sobre="Faça parte">Alistamento</Titulo>
        <div className="fx-alistamento">
          <div>
            <p>O próximo ciclo de seleção será divulgado neste portal. Prepare sua documentação e conheça os requisitos.</p>
            <a className="fx-botao fx-baixar" href={publico('fai/regulamento.txt')} download>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
              </svg>
              Baixar regulamento
            </a>
          </div>
          <ul>{requisitos.map(r => <li key={r}>{r}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}