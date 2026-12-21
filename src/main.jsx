/*import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './index.css'
import './estilos/cidadela/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Estilos globais compartilhados entre os universos.
import './index.css'

// Estilos exclusivos da Cidadela.
import './estilos/cidadela/index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)