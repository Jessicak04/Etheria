// UNIVERSO: Gazeta da Cidade.
// Endereço: /gazeta. Rotas: /  |  /politica /seguranca /economia /cultura  |  /materia/:id  |  /clima
import { Routes, Route } from 'react-router-dom'
import NaoEncontrada from '../../components/NaoEncontrada'
import Layout from './componentes/Layout'
import Inicio from './paginas/Inicio'
import Editoria from './paginas/Editoria'
import Materia from './paginas/Materia'
import Clima from './paginas/Clima'

export default function JornalOficial() {
  return (
    <Layout>
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="materia/:id" element={<Materia />} />
        <Route path="clima" element={<Clima />} />
        <Route path=":editoria" element={<Editoria />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Layout>
  )
}