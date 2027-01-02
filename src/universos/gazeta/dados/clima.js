// CLIMA AUTOMÁTICO. Nada aqui aparece diretamente no site.
// A previsão é calculada pela data: muda a cada dia, varia aos poucos
// e é igual para todos os visitantes.

// Janeiro a dezembro: [temperatura média, chance de chuva, umidade]
const MESES = [
  [25, 60, 78], [25, 58, 78], // verão (chuvoso)
  [23, 45, 74], [20, 32, 70], [17, 25, 68], // outono
  [13, 16, 58], [12, 12, 52], [14, 10, 48], // inverno (seco)
  [17, 22, 58], [19, 35, 66], [22, 45, 72], // primavera
  [24, 55, 76], // verão
]

// temp, chuva e umidade somam ou subtraem da média do mês.
export const locais = [
  { id: 'cidadela', nome: 'Cidadela', temp: -2, chuva: 0, umidade: 0 },          // sul
  { id: 'porto', nome: 'Porto Sombrio', temp: -4, chuva: 8, umidade: 12 },       // extremo sul
  { id: 'zona-fria', nome: 'Zona Fria', temp: -12, chuva: 18, umidade: -4 },     // nordeste
  { id: 'ether', nome: 'Ether', temp: 3, chuva: -5, umidade: -6 },               // norte
  { id: 'arkan', nome: 'Arkan', temp: 0, chuva: -10, umidade: -12 },             // centro-sudoeste
  { id: 'brook', nome: 'Brook West', temp: 1, chuva: 10, umidade: 8 },           // leste
  { id: 'central', nome: 'Central de Etheria', temp: 1, chuva: 0, umidade: -2 }, // centro
]

// Ruído suave: dias vizinhos têm valores parecidos.
const sorte = n => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return v - Math.floor(v)
}
function onda(x) {
  const i = Math.floor(x)
  const f = x - i
  const s = f * f * (3 - 2 * f)
  return sorte(i) * (1 - s) + sorte(i + 1) * s
}

// Mistura o mês atual com o vizinho, para não haver saltos.
function media(data, coluna) {
  const posicao = data.getMonth() + (data.getDate() - 15) / 30
  const antes = Math.floor(posicao)
  const f = posicao - antes
  const valor = m => MESES[(m + 12) % 12][coluna]
  return valor(antes) * (1 - f) + valor(antes + 1) * f
}

const limitar = (v, min, max) => Math.round(Math.min(max, Math.max(min, v)))

export function previsao(local, data) {
  const dia = Math.round(Date.UTC(data.getFullYear(), data.getMonth(), data.getDate()) / 864e5)
  const regiao = locais.indexOf(local)

  // A mesma frente de tempo passa por todas as regiões.
  const nuvens = onda(dia / 2.3) * 0.75 + onda(dia / 1.3 + regiao * 17) * 0.25
  const chance = media(data, 1) + local.chuva
  const chuva = limitar(chance + (nuvens - 0.5) * 90, 3, 95)

  let icone = chuva >= 55 ? 'chuva' : chuva >= 32 ? 'nublado' : 'sol'

  const base = media(data, 0) + local.temp + (onda(dia / 4 + 50) - 0.5) * 6
  const efeito = icone === 'chuva' ? -2 : icone === 'sol' ? 1 : 0
  const temp = Math.round(base + efeito)
  const min = temp - (icone === 'sol' ? 5 : 3)
  const max = temp + (icone === 'sol' ? 4 : 2)
  const umidade = limitar(media(data, 2) + local.umidade + (nuvens - 0.5) * 30, 25, 98)

  // Neve só quando chove e está perto de zero.
  if (icone === 'chuva' && temp <= 1) icone = 'neve'

  const texto = {
    sol: chuva < 15 ? 'Ensolarado' : 'Poucas nuvens',
    nublado: umidade > 85 ? 'Neblina' : 'Nublado',
    chuva: chuva >= 75 ? 'Chuva forte' : 'Chuvas isoladas',
    neve: 'Neve',
  }[icone]

  const vento = limitar(6 + onda(dia / 1.7 + regiao * 9) * 18 + (icone === 'chuva' ? 5 : 0), 3, 40)

  return { icone, texto, temp, min, max, chuva, umidade, vento }
}