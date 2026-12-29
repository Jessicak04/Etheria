// UNIVERSO: Resistência (Notícia Real). Endereço: /resistencia
// Rotas: /  |  /noticias  |  /noticias/:id  |  /opiniao  |  /opiniao/:id  |  /junte-se
import { Routes, Route } from 'react-router-dom'
import NaoEncontrada from '../../components/NaoEncontrada'
import Layout from './componentes/Layout'
import Inicio from './paginas/Inicio'
import Noticias from './paginas/Noticias'
import Materia from './paginas/Materia'
import Opiniao from './paginas/Opiniao'
import TextoOpiniao from './paginas/TextoOpiniao'
import JunteSe from './paginas/JunteSe'

export default function Resistencia() {
  return (
    <Layout>
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="noticias" element={<Noticias />} />
        <Route path="noticias/:id" element={<Materia />} />
        <Route path="opiniao" element={<Opiniao />} />
        <Route path="opiniao/:id" element={<TextoOpiniao />} />
        <Route path="junte-se" element={<JunteSe />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Layout>
  )
}