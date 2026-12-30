// UNIVERSO: F.A.I. Rotas: /  /sobre  /procurados  /procurados/:slug  /contato
import { Routes, Route } from 'react-router-dom'
import NaoEncontrada from '../../components/NaoEncontrada'
import Layout from './componentes/Layout'
import Inicio from './paginas/Inicio'
import Sobre from './paginas/Sobre'
import Procurados from './paginas/Procurados'
import Dossie from './paginas/Dossie'
import FaleConosco from './paginas/FaleConosco'

export default function FAI() {
  return (
    <Layout>
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="procurados" element={<Procurados />} />
        <Route path="procurados/:slug" element={<Dossie />} />
        <Route path="contato" element={<FaleConosco />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Layout>
  )
}
