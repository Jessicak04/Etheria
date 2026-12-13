# Etheria: código inicial

Copie a pasta `src` por cima da `src` do projeto Vite (React) e rode `npm run dev`.
Precisa de `npm install react-router-dom`.

## Estrutura
- `App.jsx`: rotas (um universo por endereço: /cidadela, /jornal-oficial, /resistencia, /fai).
- `components/`: peças reutilizáveis (Shell = moldura, Lista, Artigo, Comentarios, MapaIso, NaoEncontrada).
- `dados/textos.js`: textos fixos (slogans, rodapés, introduções). Edite aqui.
- `dados/conteudo.js`: matérias, opiniões, comentários, clima e procurados. Depois o Sanity entra no lugar.
- `dados/mapas.js`: os dois mapas (país e estado), regiões, pontos de interesse e legenda.
- `universos/<nome>/index.jsx`: páginas de cada universo.
- `index.css`: estilos, em seções (base, moldura, blocos, temas por universo, mapa).

## Mapas isométricos
Os contornos em `dados/mapas.js` são planos (x,y da imagem original); `MapaIso.jsx` projeta em isométrico.
Para refinar uma região, troque só o campo `pontos` dela. Para liberar um local, mude `bloqueado` para false.
