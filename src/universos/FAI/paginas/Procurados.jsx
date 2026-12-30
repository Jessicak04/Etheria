import { useState } from 'react'
import { procurados } from '../dados/procurados'
import CartaoProcurado from '../componentes/CartaoProcurado'
import Titulo from '../componentes/Titulo'

export default function Procurados() {
  const [busca, setBusca] = useState('')
  const lista = procurados.filter(p => p.nome.toLowerCase().includes(busca.toLowerCase()))

  return (
    <section className="fx-largura">
      <Titulo sobre="Banco de dados">Procurados</Titulo>
      <p className="fx-aviso">Não intervenha. Mantenha distância e comunique a F.A.I.</p>
      <input type="search" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar por codinome" aria-label="Buscar por codinome" />
      <div className="fx-colunas quatro">
        {lista.map(p => <CartaoProcurado key={p.slug} p={p} />)}
      </div>
      {lista.length === 0 && <p>Nenhum registro encontrado.</p>}
    </section>
  )
}
