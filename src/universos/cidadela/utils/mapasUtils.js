
// Verifica se um ponto está dentro do polígono de uma região.
// Utiliza as coordenadas definidas em dados/mapas.js.

export function pontoDentroRegiao(p, regiao) {
  const pontos = regiao.pontos
    .split(' ')
    .map(par => par.split(',').map(Number))

  let dentro = false

  for (
    let i = 0, j = pontos.length - 1;
    i < pontos.length;
    j = i++
  ) {
    const [xi, yi] = pontos[i]
    const [xj, yj] = pontos[j]

    const cruza = (
      (yi > p.y) !== (yj > p.y)
    ) && (
      p.x < (xj - xi) * (p.y - yi) / (yj - yi) + xi
    )

    if (cruza) dentro = !dentro
  }

  return dentro
}
