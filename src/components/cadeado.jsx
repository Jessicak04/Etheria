// Cadeado padrão do projeto. Use dentro de um SVG (com x e y) ou no HTML.
export default function Cadeado({ tamanho = 20, ...props }) {
  return (
    <svg
      width={tamanho} height={tamanho} viewBox="0 0 24 24"
      className="cadeado" aria-hidden="true" {...props}
    >
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3"
        fill="none" stroke="#dff8ff" strokeWidth="2.4" strokeLinecap="round"
      />
      <rect x="4.5" y="10.5" width="15" height="11" rx="2" fill="#dff8ff" />
      <path d="M12 14.5v3" stroke="#061426" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}