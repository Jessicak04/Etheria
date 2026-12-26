
// UNIVERSO: Cidadela (mapa).
// Três níveis: país > metrópole > regiões e pontos de interesse.
//
// MAPA DO PAÍS:
// - Utiliza diretamente o SVG original localizado na pasta public.
// - Preserva o desenho, as proporções, os contornos e as cores originais.
// - A Cidadela é a única região acessível.
// - As demais regiões recebem cadeados, mas continuam selecionáveis.
//
// MAPA DA CIDADE:
// - Utiliza diretamente o SVG original da Cidadela.
// - Permite selecionar os quatro territórios.
//
// MAPA DAS REGIÕES:
// - Zonas Cinzentas utiliza seu próprio SVG.
// - As demais regiões continuam utilizando o mapa simplificado.
// - Permite selecionar os pontos e consultar suas informações.
//
// Dados dos mapas: dados/mapas.js

import { useState } from 'react'
import Shell from '../../components/Shell'
import { T } from '../../dados/textos'
import { pais, estados } from '../../dados/mapas'

import Legenda from './componentes/Legenda'
import PainelRegiao from './componentes/PainelRegiao'
import CardPino from './componentes/CardPino'

import MapaPontos from './mapas/MapaPontos'
import MapaZonaCinzenta from './mapas/MapaZonaCinzenta'

import { pontoDentroRegiao } from './utils/mapasUtils'
import { criarConfiguradorMapa } from './utils/interacoesSvg'

import MapaMetropole from './mapas/MapaMetropole'
import BarraInferior from '../../components/BarraInferior'

// ======================================================
// PÁGINA PRINCIPAL DA CIDADELA
// Controla a navegação entre os três níveis.
// ======================================================

export default function Cidadela() {

  // Informações gerais da página.
  const t = T.cidadela

  // null = mapa do país.
  // "cidadela" = mapa da metrópole.
  // "pontos" = mapa detalhado de uma região.
  const [nivel, setNivel] = useState(null)

  // Região selecionada no mapa do país ou da Cidadela.
  const [sel, setSel] = useState(null)

  // Região aberta no terceiro nível.
  const [regiaoNivel3, setRegiaoNivel3] = useState(null)

  // Índice do ponto de interesse selecionado.
  const [pino, setPino] = useState(null)

  // Dados do mapa atual.
  const mapa = nivel === null ? pais : estados.cidadela

  // Regiões disponíveis no terceiro nível.
  // Porto Sombrio fica de fora por enquanto.
  const regioesDisponiveis = estados.cidadela.regioes
    .filter(r => r.id !== 'porto')

  // Recupera a região selecionada no mapa atual.
  const regiao = nivel === 'pontos'
    ? regioesDisponiveis.find(r => r.id === regiaoNivel3)
    : mapa.regioes.find(r => r.id === sel)

  // Recupera os pontos de interesse da região aberta.
  const pinosRegiao = nivel === 'pontos' && regiao
    ? regiao.id === 'zonas-cinzentas'

      // Nas Zonas Cinzentas, utiliza uma ordem fixa
      // correspondente aos seis grupos do SVG.
      ? [
          'Fábricas Abandonadas',
          'Apartamentos do Subúrbio',
          'Escola Comunitária',
          'Clube Eclipse',
          'Bar da Esquina',
          'Estação de Ônibus Zonas Cinzentas',
        ]
          .map(nome => mapa.pinos.find(p => p.nome === nome))
          .filter(Boolean)

      // Nas demais regiões, mantém a separação
      // original pelas coordenadas dos polígonos.
      : mapa.pinos.filter(p => {

          const pertence = pontoDentroRegiao(p, regiao)

          // Ajuste para a Biblioteca Municipal, cuja posição
          // fica ligeiramente fora do contorno antigo do Centro.
          const bibliotecaCentro =
            p.nome === 'Biblioteca Municipal' &&
            regiao.id === 'centro'

          return pertence || bibliotecaCentro
        })

    : []

  // ====================================================
  // ABRIR MAPA DA CIDADELA
  // ====================================================

  const abrir = id => {

    const r = pais.regioes.find(x => x.id === id)

    // Somente regiões com estado podem avançar.
    if (r && r.estado) {
      setNivel('cidadela')
      setSel(null)
      setRegiaoNivel3(null)
      setPino(null)
    }
  }

  // ====================================================
  // ABRIR MAPA DETALHADO DE UMA REGIÃO
  // ====================================================

  const abrirRegiao = id => {

    const r = regioesDisponiveis.find(x => x.id === id)

    if (!r) return

    setRegiaoNivel3(id)
    setNivel('pontos')
    setPino(null)
  }

  // ====================================================
  // CONFIGURAR INTERAÇÕES DOS SVGs ORIGINAIS
  //
  // A lógica foi extraída para utils/interacoesSvg.js.
  // ====================================================

  const configurarMapa = criarConfiguradorMapa({
    nivel,
    abrir,
    abrirRegiao,
    setSel
  })

  // ====================================================
  // VOLTAR UM NÍVEL
  // ====================================================

  const voltar = () => {

    // Do terceiro nível, volta para o mapa da Cidadela.
    if (nivel === 'pontos') {
      setNivel('cidadela')
      setRegiaoNivel3(null)
      setPino(null)
      setSel(null)
      return
    }

    // Do segundo nível, volta para o mapa do país.
    setNivel(null)
    setSel(null)
    setRegiaoNivel3(null)
    setPino(null)
  }

  // ====================================================
  // RENDERIZAÇÃO DA PÁGINA
  // ====================================================

  if (nivel === null) {
    return (
      <Shell
        tema="cidadela"
        nome={t.nome}
        sub={t.sub}
        rodape={<BarraInferior texto={t.rodape} />}
      >
        <MapaMetropole sel={sel} onSel={setSel} onAbrir={abrir} />
      </Shell>
    )
  }

  return (
    <Shell
      tema="cidadela"
      nome={t.nome}
      sub={t.sub}
      rodape={t.rodape}
    >

      {/* Botão de retorno: aparece nos níveis 2 e 3. */}
      {nivel !== null && (
        <button className="btn" onClick={voltar}>
          {nivel === 'pontos'
            ? 'Voltar ao mapa da Cidadela'
            : 'Voltar ao mapa da colônia'}
        </button>
      )}

      {/* Título e descrição do mapa atual. */}
      <h2>
        {nivel === 'pontos' && regiao
          ? regiao.nome
          : mapa.subtitulo}
      </h2>

      <p>
        {nivel === 'pontos' && regiao
          ? `Pontos de interesse de ${regiao.nome}.`
          : mapa.texto}
      </p>

      {/* Resumo estatístico: utilizado no mapa da metrópole. */}
      {nivel === 'cidadela' && mapa.resumo && (
        <ul className="legenda">
          {mapa.resumo.map(([k, v]) => (
            <li key={k}>
              <strong>{k}:</strong>&nbsp;{v}
            </li>
          ))}
        </ul>
      )}

      {/* Área principal do mapa e painel lateral. */}
      <div className="mapa-col">

        {/* ==============================================
            PRIMEIRO NÍVEL: PAÍS (ETHERIA)

            Carrega o SVG original por meio de <object>.
            Somente a Cidadela pode ser aberta.
            As demais regiões recebem cadeados, mas
            continuam selecionáveis para consulta.
        ============================================== */}

        {nivel === null && (

          <div className="mapa-original">
            <object
              type="image/svg+xml"
              data={`${import.meta.env.BASE_URL}mapa-etheria.svg`}
              aria-label="Mapa de Etheria"
              onLoad={configurarMapa}
            />
          </div>

        )}

        {/* ==============================================
            SEGUNDO NÍVEL: METRÓPOLE (CIDADELA)

            Carrega o SVG original da Cidadela.
            Permite selecionar e abrir os quatro territórios.
        ============================================== */}

        {nivel === 'cidadela' && (

          <div className="mapa-original">
            <object
              type="image/svg+xml"
              data={`${import.meta.env.BASE_URL}mapa-cidadela.svg`}
              aria-label="Mapa da Cidadela"
              onLoad={configurarMapa}
            />
          </div>

        )}

        {/* ==============================================
            TERCEIRO NÍVEL: PONTOS DE INTERESSE

            Zonas Cinzentas utiliza seu SVG próprio.
            As demais regiões continuam com o mapa atual.
        ============================================== */}

        {nivel === 'pontos' && regiao && (

          regiao.id === 'zonas-cinzentas' ? (

            <MapaZonaCinzenta
              pinos={pinosRegiao}
              pinoSel={pino}
              onPino={setPino}
            />

          ) : (

            <MapaPontos
              regiao={regiao}
              pinos={pinosRegiao}
              pinoSel={pino}
              onPino={setPino}
            />

          )

        )}

        {/* ==============================================
            PAINEL LATERAL

            No primeiro nível, apresenta informações
            da região selecionada.

            No segundo nível, apresenta informações
            do território e permite abrir seu mapa.

            No terceiro nível, apresenta somente as
            informações do ponto selecionado e a legenda.
        ============================================== */}

        <aside>

          {/* Informações da região selecionada. */}
          {nivel !== 'pontos' && (
            <PainelRegiao
              r={regiao}
              onAbrir={
                nivel === null
                  ? abrir
                  : abrirRegiao
              }
              podeAbrir={
                nivel === 'cidadela' ||
                Boolean(regiao?.estado)
              }
              textoAbrir={
                nivel === null
                  ? 'Abrir mapa'
                  : 'Abrir mapa da região'
              }
            />
          )}

          {/* Informações do ponto de interesse selecionado. */}
          {nivel === 'pontos' && pino !== null && (
            <CardPino p={pinosRegiao[pino]} />
          )}

          {/* Legenda dos pontos de interesse. */}
          {nivel === 'pontos' && <Legenda />}

        </aside>

      </div>

    </Shell>
  )
}