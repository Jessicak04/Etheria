// Foto padrão por enquanto: telaVazia.png (na pasta public).
// Quando as fotos existirem, coloque-as em public/fotos/resistencia/ e troque a linha do TODO.
export default function Foto({ arquivo, alt = '', className }) {
  const base = import.meta.env.BASE_URL
  // TODO: usar `${base}fotos/resistencia/${arquivo}` quando as imagens estiverem prontas
  return <img className={className} src={`${base}telaVazia.png`} alt={alt} data-arquivo={arquivo} loading="lazy" />
}