// UNIVERSO: Cidadela (mapa).
// Três níveis: Etheria > Cidadela > pontos de interesse de uma região.
//
// Os três níveis usam o mesmo visor: mapas/MapaMetropole.jsx.
// No nível 3, só a Zona Cinzenta tem mapa por enquanto.
// Dados dos mapas: dados/mapas.js

import { useState } from 'react'
import Shell from '../../components/Shell'
import BarraInferior from '../../components/RodapeHud'
import { T } from '../../dados/textos'

import MapaMetropole from './mapas/MapaMetropole'

export default function Cidadela() {
  const t = T.cidadela

  // null = Etheria | "cidadela" = metrópole | "pontos" = região.
  const [nivel, setNivel] = useState(null)

  // Região ou local selecionado no mapa atual.
  const [sel, setSel] = useState(null)

  const ir = destino => {
    setNivel(destino)
    setSel(null)
  }

  // Etheria > Cidadela > Zona Cinzenta.
  // O visor já impede abrir áreas bloqueadas.
  const abrir = () => ir(nivel === null ? 'cidadela' : 'pontos')

  const voltar = () => ir(nivel === 'pontos' ? 'cidadela' : null)

  return (
    <Shell
      tema="cidadela"
      nome={t.nome}
      sub={t.sub}
      rodape={<BarraInferior texto={t.rodape} />}
    >
      <MapaMetropole
        key={nivel ?? 'pais'}
        nivel={nivel}
        sel={sel}
        onSel={setSel}
        onAbrir={abrir}
        onVoltar={nivel === null ? undefined : voltar}
      />
    </Shell>
  )
}