// Usa o calendário atual (mesmo dia, mês e dia da semana)
// e soma 51 anos apenas no número do ano.
export function noFuturo(iso, opcoes = { dateStyle: 'short' }) {
  const data = iso ? new Date(`${iso}T12:00`) : new Date()

  const texto = new Intl.DateTimeFormat('pt-BR', opcoes)
    .formatToParts(data)
    .map(p => (p.type === 'year' ? String(data.getFullYear() + 51) : p.value))
    .join('')

  return texto.charAt(0).toUpperCase() + texto.slice(1)
}