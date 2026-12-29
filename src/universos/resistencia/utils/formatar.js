// A data real da publicação vira data do futuro (+51 anos), igual à Gazeta.
export function noFuturo(iso) {
  const [ano, mes, dia] = iso.split('-')
  return `${dia}/${mes}/${Number(ano) + 51}`
}

// 6986 -> "6.986"
export const numero = n => n.toLocaleString('pt-BR')