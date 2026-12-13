// UNIVERSO: Cidadela (mapa). Dois níveis: país (colônia) > estado (metrópole).
// Clique seleciona uma região; duplo clique (ou o botão) abre o mapa dela, se existir.
// Dados em dados/mapas.js | Desenho do mapa em components/MapaIso.jsx
import { useState } from 'react'
import Shell from '../../components/Shell'
import MapaIso from '../../components/MapaIso'
import { T } from '../../dados/textos'
import { pais, estados, tiposPino } from '../../dados/mapas'

// Legenda dos pontos (só aparece no mapa da metrópole)
function Legenda() {
  return (
    <div className="card">
      <h3>Legenda</h3>
      <ul className="legenda">
        {Object.values(tiposPino).map(t => <li key={t.nome}><i style={{ background: t.cor }} />{t.nome}</li>)}
      </ul>
    </div>
  )
}

// Painel da região selecionada (nome, informações e botão de abrir)
function PainelRegiao({ r, onAbrir }) {
  if (!r) {
    return (
      <div className="card">
        <h3>Selecione uma região</h3>
        <p>Clique para ver as informações. No mapa da colônia, clique duas vezes (ou use o botão) para abrir o mapa da região.</p>
      </div>
    )
  }
  return (
    <div className="card">
      <h3 style={{ color: r.cor }}>{r.nome}</h3>
      <p>{r.info}</p>
      <p><small>População: {r.populacao}</small></p>
      {onAbrir && r.estado && <button className="btn" onClick={() => onAbrir(r.id)}>Abrir mapa</button>}
      {onAbrir && !r.estado && <p><small>Mapa desta região ainda não disponível.</small></p>}
    </div>
  )
}

// Card de um ponto de interesse (foto, descrição e curiosidade; ou aviso de bloqueio)
function CardPino({ p }) {
  const tipo = tiposPino[p.tipo]
  return (
    <div className="card">
      <small style={{ color: tipo.cor }}>{tipo.nome}</small>
      <h3>{p.nome}</h3>
      {p.bloqueado ? (
        <p>Local bloqueado. Será liberado conforme a campanha avança.</p>
      ) : (
        <>
          <div className="img" role="img" aria-label={`Foto de ${p.nome}`}>Foto</div>
          <p>{p.texto}</p>
          <p><strong>Curiosidade:</strong> {p.curiosidade}</p>
        </>
      )}
    </div>
  )
}

export default function Cidadela() {
  const t = T.cidadela
  const [nivel, setNivel] = useState(null) // null = mapa da colônia; senão, chave de "estados"
  const [sel, setSel] = useState(null)     // região selecionada
  const [pino, setPino] = useState(null)   // ponto de interesse aberto
  const mapa = nivel ? estados[nivel] : pais
  const regiao = mapa.regioes.find(r => r.id === sel)

  // Abre o mapa de uma região do país (se ela tiver "estado" em dados/mapas.js)
  const abrir = id => {
    const r = pais.regioes.find(x => x.id === id)
    if (r && r.estado) { setNivel(r.estado); setSel(null); setPino(null) }
  }
  const voltar = () => { setNivel(null); setSel(null); setPino(null) }

  return (
    <Shell tema="cidadela" nome={t.nome} sub={t.sub} rodape={t.rodape}>
      {nivel && <button className="btn" onClick={voltar}>Voltar ao mapa da colônia</button>}
      <h2>{mapa.subtitulo}</h2>
      <p>{mapa.texto}</p>
      {mapa.resumo && (
        <ul className="legenda">
          {mapa.resumo.map(([k, v]) => <li key={k}><strong>{k}:</strong>&nbsp;{v}</li>)}
        </ul>
      )}
      <div className="mapa-col">
        <MapaIso mapa={mapa} sel={sel} onSel={setSel} onAbrir={nivel ? null : abrir}
          pinos={mapa.pinos} pinoSel={pino} onPino={setPino} cores={tiposPino}
          rotulo={`Mapa isométrico: ${mapa.subtitulo}`} />
        <aside>
          <PainelRegiao r={regiao} onAbrir={nivel ? null : abrir} />
          {nivel && pino !== null && <CardPino p={mapa.pinos[pino]} />}
          {nivel && <Legenda />}
        </aside>
      </div>
    </Shell>
  )
}
