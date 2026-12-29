// Valores fictícios. icone: 'sol' | 'nublado' | 'chuva' | 'neve'
const dia = (icone, texto, min, max) => ({ icone, texto, min, max })

export const locais = [
  {
    id: 'cidadela', nome: 'Cidadela', icone: 'chuva', texto: 'Chuvas isoladas', temp: 21,
    min: 16, max: 24, chuva: 60, vento: 12, umidade: 78,
    proximos: [dia('chuva', 'Chuvas isoladas', 17, 23), dia('nublado', 'Nublado', 16, 22), dia('chuva', 'Chuvas isoladas', 16, 24), dia('sol', 'Ensolarado', 18, 26)],
  },
  {
    id: 'porto', nome: 'Porto Sombrio', icone: 'nublado', texto: 'Neblina', temp: 19,
    min: 15, max: 21, chuva: 30, vento: 8, umidade: 91,
    proximos: [dia('nublado', 'Neblina', 16, 20), dia('nublado', 'Nublado', 15, 19), dia('nublado', 'Neblina', 15, 21), dia('sol', 'Ensolarado', 17, 23)],
  },
  {
    id: 'zona-fria', nome: 'Zona Fria', icone: 'neve', texto: 'Neve', temp: -4,
    min: -9, max: -1, chuva: 70, vento: 26, umidade: 66,
    proximos: [dia('neve', 'Neve', -8, -2), dia('nublado', 'Nublado', -9, -3), dia('neve', 'Neve', -9, -1), dia('neve', 'Neve', -7, 1)],
  },
  {
    id: 'ether', nome: 'Ether', icone: 'sol', texto: 'Ensolarado', temp: 27,
    min: 20, max: 29, chuva: 5, vento: 10, umidade: 48,
    proximos: [dia('sol', 'Ensolarado', 21, 28), dia('nublado', 'Nublado', 20, 27), dia('sol', 'Ensolarado', 20, 29), dia('sol', 'Ensolarado', 22, 31)],
  },
  {
    id: 'arkan', nome: 'Arkan', icone: 'nublado', texto: 'Nublado', temp: 17,
    min: 13, max: 20, chuva: 25, vento: 18, umidade: 60,
    proximos: [dia('nublado', 'Nublado', 14, 19), dia('nublado', 'Nublado', 13, 18), dia('nublado', 'Nublado', 13, 20), dia('sol', 'Ensolarado', 15, 22)],
  },
  {
    id: 'brook', nome: 'Brook West', icone: 'chuva', texto: 'Chuva fraca', temp: 20,
    min: 16, max: 22, chuva: 55, vento: 9, umidade: 74,
    proximos: [dia('chuva', 'Chuva fraca', 17, 21), dia('nublado', 'Nublado', 16, 20), dia('chuva', 'Chuva fraca', 16, 22), dia('sol', 'Ensolarado', 18, 24)],
  },
  {
    id: 'central', nome: 'Central de Etheria', icone: 'sol', texto: 'Ensolarado', temp: 23,
    min: 18, max: 25, chuva: 10, vento: 11, umidade: 52,
    proximos: [dia('sol', 'Ensolarado', 19, 24), dia('nublado', 'Nublado', 18, 23), dia('sol', 'Ensolarado', 18, 25), dia('sol', 'Ensolarado', 20, 27)],
  },
]