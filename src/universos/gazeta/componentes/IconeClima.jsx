const NUVEM = 'M14 34a8 8 0 0 1 1-16 12 12 0 0 1 23 3 7 7 0 0 1-2 13z'

const ICONES = {
  chuva: `${NUVEM}M17 39l-2 5M26 39l-2 5M35 39l-2 5`,
  nublado: NUVEM,
  neve: `${NUVEM}M17 41h.1M26 43h.1M34 41h.1`,
  sol: 'M15 24a9 9 0 1 0 18 0a9 9 0 1 0-18 0M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4',
  temp: 'M20 28V9a4 4 0 0 1 8 0v19a9 9 0 1 1-8 0zM24 18v17',
  gota: 'M24 6s13 15 13 24a13 13 0 0 1-26 0c0-9 13-24 13-24z',
  vento: 'M6 18h24a6 6 0 1 0-6-6M6 26h32a6 6 0 1 1-6 6M6 34h16',
  umidade: 'M10 14q7-6 14 0t14 0M10 25q7-6 14 0t14 0M10 36q7-6 14 0t14 0',
}

export default function IconeClima({ nome, tamanho = 40 }) {
  return (
    <svg
      width={tamanho} height={tamanho} viewBox="0 0 48 48" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth={tamanho > 80 ? 1.6 : 2.4}
      strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={ICONES[nome]} />
    </svg>
  )
}