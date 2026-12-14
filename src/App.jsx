// Rotas do site: cada universo vive em /<nome>/* e cuida das próprias subpáginas.
/*import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Cidadela from './universos/cidadela'
import JornalOficial from './universos/jornal-oficial'
import Resistencia from './universos/resistencia'
import FAI from './universos/FAI'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/cidadela" replace />} />
        <Route path="/cidadela/*" element={<Cidadela />} />
        <Route path="/jornal-oficial/*" element={<JornalOficial />} />
        <Route path="/resistencia/*" element={<Resistencia />} />
        <Route path="/fai/*" element={<FAI />} />
        <Route path="*" element={<Navigate to="/cidadela" replace />} />
      </Routes>
    </BrowserRouter>
  )
}*/


// Rotas do site: cada universo vive em /<nome>/* e cuida das próprias subpáginas.
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Cidadela from './universos/cidadela'
import JornalOficial from './universos/jornal-oficial'
import Resistencia from './universos/resistencia'
import FAI from './universos/FAI'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Navigate to="/cidadela" replace />} />
        <Route path="/cidadela/*" element={<Cidadela />} />
        <Route path="/jornal-oficial/*" element={<JornalOficial />} />
        <Route path="/resistencia/*" element={<Resistencia />} />
        <Route path="/fai/*" element={<FAI />} />
        <Route path="*" element={<Navigate to="/cidadela" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

