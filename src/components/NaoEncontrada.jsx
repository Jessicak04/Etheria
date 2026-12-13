// Mostrada quando o endereço dentro de um universo não existe.
import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <section>
      <h2>Página não encontrada</h2>
      <p>Esse endereço não existe. Use o menu acima ou volte ao <Link to="/cidadela">mapa da Cidadela</Link>.</p>
    </section>
  )
}
