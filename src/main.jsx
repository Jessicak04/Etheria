import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Estilos globais compartilhados entre os universos.
import './index.css'

// Estilos exclusivos da Cidadela.
import './universos/cidadela/estilos/index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
