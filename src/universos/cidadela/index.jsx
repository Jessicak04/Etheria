
// UNIVERSO: Cidadela (mapa).
// Dois níveis: país (colônia inteira) > estado (metrópole).
//
// MAPA DO PAÍS:
// - Utiliza diretamente o SVG original localizado na pasta public.
// - Preserva o desenho, as proporções, os contornos e as cores originais.
// - Permite destacar, selecionar e abrir territórios.
// - Não utiliza projeção isométrica.
//
// MAPA DA CIDADE:
// - Continua utilizando o componente MapaIso.jsx.
// - Mantém o sistema de regiões, seleção e pontos de interesse.
//
// Dados dos mapas: dados/mapas.js

import { useState } from 'react'
import Shell from '../../components/Shell'
import MapaIso from '../../components/MapaIso'
import { T } from '../../dados/textos'
import { pais, estados, tiposPino } from '../../dados/mapas'


// ======================================================
// LEGENDA DOS PONTOS DE INTERESSE
// Aparece somente no mapa da metrópole (segundo nível).
// ======================================================

function Legenda() {
  return (
    <div className="card">
      <h3>Legenda</h3>

      <ul className="legenda">
        {Object.values(tiposPino).map(t => (
          <li key={t.nome}>
            <i style={{ background: t.cor }} />
            {t.nome}
          </li>
        ))}
      </ul>
    </div>
  )
}


// ======================================================
// PAINEL DA REGIÃO SELECIONADA
// Mostra nome, informações, população e botão para abrir
// o mapa da região, quando ele estiver disponível.
// ======================================================

function PainelRegiao({ r, onAbrir }) {

  // Nenhuma região selecionada.
  if (!r) {
    return (
      <div className="card">
        <h3>Selecione uma região</h3>

        <p>
          Clique para ver as informações.
          No mapa da colônia, clique duas vezes
          (ou use o botão) para abrir o mapa da região.
        </p>
      </div>
    )
  }

  // Região selecionada.
  return (
    <div className="card">
      <h3 style={{ color: r.cor }}>
        {r.nome}
      </h3>

      <p>{r.info}</p>

      <p>
        <small>População: {r.populacao}</small>
      </p>

      {/* Botão para abrir o mapa de uma região disponível. */}
      {onAbrir && r.estado && (
        <button
          className="btn"
          onClick={() => onAbrir(r.id)}
        >
          Abrir mapa
        </button>
      )}

      {/* Aviso para regiões sem mapa próprio. */}
      {onAbrir && !r.estado && (
        <p>
          <small>Mapa desta região ainda não disponível.</small>
        </p>
      )}
    </div>
  )
}


// ======================================================
// CARD DE UM PONTO DE INTERESSE
// Mostra informações, curiosidades ou aviso de bloqueio.
// ======================================================

function CardPino({ p }) {
  const tipo = tiposPino[p.tipo]

  return (
    <div className="card">

      <small style={{ color: tipo.cor }}>
        {tipo.nome}
      </small>

      <h3>{p.nome}</h3>

      {/* Locais bloqueados não exibem informações completas. */}
      {p.bloqueado ? (
        <p>
          Local bloqueado. Será liberado conforme a campanha avança.
        </p>
      ) : (
        <>
          <div
            className="img"
            role="img"
            aria-label={`Foto de ${p.nome}`}
          >
            Foto
          </div>

          <p>{p.texto}</p>

          <p>
            <strong>Curiosidade:</strong> {p.curiosidade}
          </p>
        </>
      )}

    </div>
  )
}


// ======================================================
// PÁGINA PRINCIPAL DA CIDADELA
// Controla a navegação entre os dois níveis do mapa.
// ======================================================

export default function Cidadela() {

  // Informações gerais da página.
  const t = T.cidadela

  // null = mapa do país.
  // "cidadela" = mapa da metrópole.
  const [nivel, setNivel] = useState(null)

  // Região atualmente selecionada.
  const [sel, setSel] = useState(null)

  // Índice do ponto de interesse selecionado.
  const [pino, setPino] = useState(null)


  // Escolhe os dados do mapa conforme o nível atual.
  const mapa = nivel ? estados[nivel] : pais

  // Recupera os dados da região selecionada.
  const regiao = mapa.regioes.find(r => r.id === sel)


  // ====================================================
  // ABRIR MAPA DE UMA REGIÃO
  // Só permite abrir regiões que possuem um estado
  // definido em dados/mapas.js.
  // ====================================================

  const abrir = id => {
    const r = pais.regioes.find(x => x.id === id)

    if (r && r.estado) {
      setNivel(r.estado)
      setSel(null)
      setPino(null)
    }
  }


  // ====================================================
  // CONFIGURAR INTERAÇÕES DO SVG ORIGINAL
  //
  // O SVG é carregado por meio de <object>.
  // Assim, conseguimos acessar seus grupos internos
  // sem modificar o arquivo original.
  // ====================================================

  const configurarMapa = event => {

    // Documento interno do SVG carregado.
    const svg = event.currentTarget.contentDocument

    // Interrompe caso o documento não esteja disponível.
    if (!svg) return


    // Relaciona os IDs internos do SVG aos IDs
    // utilizados em dados/mapas.js.
    const regioes = {
      'layer14': 'ether',
      'layer17': 'zona-fria',
      'layer9': 'central',
      'g145': 'brook-west',
      'layer7': 'arkan',
      'layer8': 'cidadela',
      'layer2': 'porto-sombrio',
    }


    // Cria os estilos de interação dentro do SVG.
    // Isso não altera o arquivo original.
    if (!svg.getElementById('estilos-interacao-etheria')) {

      const estilo = svg.createElementNS(
        'http://www.w3.org/2000/svg',
        'style'
      )

      estilo.id = 'estilos-interacao-etheria'

      estilo.textContent = `
        .regiao-interativa {
          cursor: pointer;
          transition: filter 0.2s ease;
        }

        .regiao-interativa.regiao-hover {
          filter: brightness(1.2)
            drop-shadow(0 0 7px #ffffff);
        }

        .regiao-interativa.regiao-selecionada {
          filter: brightness(1.15)
            drop-shadow(0 0 5px #ffffff);
        }
      `

      svg.documentElement.appendChild(estilo)
    }


    // Configura cada território individualmente.
    Object.entries(regioes).forEach(([svgId, idRegiao]) => {

      // Localiza o grupo correspondente no SVG.
      const elemento = svg.getElementById(svgId)

      // Ignora grupos que não forem encontrados.
      if (!elemento) return

      // Evita adicionar os mesmos eventos mais de uma vez.
      if (elemento.dataset.interacaoConfigurada === 'true') {
        return
      }

      elemento.dataset.interacaoConfigurada = 'true'

      // Adiciona a classe responsável pelos estilos.
      elemento.classList.add('regiao-interativa')

      // Guarda o ID correspondente aos dados do mapa.
      elemento.setAttribute('data-regiao', idRegiao)


      // ----------------------------------------------
      // EFEITO AO PASSAR O MOUSE
      // ----------------------------------------------

      elemento.addEventListener('pointerenter', () => {
        elemento.classList.add('regiao-hover')
      })


      // ----------------------------------------------
      // REMOVE O EFEITO AO RETIRAR O MOUSE
      // ----------------------------------------------

      elemento.addEventListener('pointerleave', () => {
        elemento.classList.remove('regiao-hover')
      })


      // ----------------------------------------------
      // CLIQUE: SELECIONA A REGIÃO
      // Atualiza também o painel lateral do React.
      // ----------------------------------------------

      elemento.addEventListener('click', () => {

        // Remove a seleção visual anterior.
        svg.querySelectorAll('.regiao-selecionada').forEach(el => {
          el.classList.remove('regiao-selecionada')
        })

        // Destaca visualmente a região clicada.
        elemento.classList.add('regiao-selecionada')

        // Atualiza a seleção no React.
        setSel(idRegiao)
      })


      // ----------------------------------------------
      // DUPLO CLIQUE: ABRE A CIDADELA
      // Somente a região com mapa próprio será aberta.
      // ----------------------------------------------

      elemento.addEventListener('dblclick', e => {

        e.preventDefault()
        e.stopPropagation()

        if (idRegiao === 'cidadela') {
          abrir(idRegiao)
        }
      })

    })
  }


  // ====================================================
  // VOLTAR AO MAPA DO PAÍS
  // Limpa também as seleções anteriores.
  // ====================================================

  const voltar = () => {
    setNivel(null)
    setSel(null)
    setPino(null)
  }


  // ====================================================
  // RENDERIZAÇÃO DA PÁGINA
  // ====================================================

  return (
    <Shell
      tema="cidadela"
      nome={t.nome}
      sub={t.sub}
      rodape={t.rodape}
    >

      {/* Botão de retorno: aparece somente no segundo nível. */}
      {nivel && (
        <button className="btn" onClick={voltar}>
          Voltar ao mapa da colônia
        </button>
      )}


      {/* Título e descrição do mapa atual. */}
      <h2>{mapa.subtitulo}</h2>

      <p>{mapa.texto}</p>


      {/* Resumo estatístico: utilizado no mapa da metrópole. */}
      {mapa.resumo && (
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
            Permite acessar os grupos internos do desenho
            para adicionar os eventos de interação.
        ============================================== */}

        {nivel === null ? (

          <div className="mapa-original">
            <object
              type="image/svg+xml"
              data={`${import.meta.env.BASE_URL}mapa-etheria.svg`}
              aria-label="Mapa interativo de Etheria"
              onLoad={configurarMapa}
            />
          </div>

        ) : (

          /* ============================================
             SEGUNDO NÍVEL: METRÓPOLE (CIDADELA)

             Mantém o componente isométrico original,
             com suas regiões e pontos de interesse.
          ============================================ */

          <MapaIso
            mapa={mapa}
            sel={sel}
            onSel={setSel}
            onAbrir={null}
            pinos={mapa.pinos}
            pinoSel={pino}
            onPino={setPino}
            cores={tiposPino}
            rotulo={`Mapa: ${mapa.subtitulo}`}
          />

        )}


        {/* ==============================================
            PAINEL LATERAL

            No país, apresenta informações da região
            selecionada quando houver seleção.

            Na metrópole, também apresenta os pontos
            de interesse e a legenda.
        ============================================== */}

        <aside>

          {/* Informações da região selecionada. */}
          <PainelRegiao
            r={regiao}
            onAbrir={nivel ? null : abrir}
          />

          {/* Informações do ponto de interesse selecionado. */}
          {nivel && pino !== null && (
            <CardPino p={mapa.pinos[pino]} />
          )}

          {/* Legenda dos pontos de interesse. */}
          {nivel && <Legenda />}

        </aside>

      </div>

    </Shell>
  )
}
