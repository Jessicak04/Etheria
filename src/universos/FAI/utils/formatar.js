// Data atual com o ano do universo (+51), mantendo dia e dia da semana.
export function dataDoUniverso(iso, opcoes = { dateStyle: 'short' }) {
  const data = iso ? new Date(`${iso}T12:00`) : new Date()
  return new Intl.DateTimeFormat('pt-BR', opcoes)
    .formatToParts(data)
    .map(p => (p.type === 'year' ? String(data.getFullYear() + 51) : p.value))
    .join('')
}

export const creditos = valor => `${valor.toLocaleString('pt-BR')} créditos`

// Arquivo da pasta public.
export const publico = caminho => `${import.meta.env.BASE_URL}${caminho}`
