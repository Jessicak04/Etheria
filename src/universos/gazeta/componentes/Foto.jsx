/*export default function Foto({ arquivo, alt = '', ...props }) {
  if (!arquivo) return null
  // Imagens do Sanity chegam como endereço completo.
  const src = arquivo.startsWith('http') ? arquivo : `${import.meta.env.BASE_URL}gazeta/${arquivo}`
  return <img src={src} alt={alt} {...props} />
}*/


export default function Foto({ arquivo, alt = '', ...props }) {
  // Imagem padrão quando a matéria não possui imagem cadastrada.
  const imagemPadrao = `${import.meta.env.BASE_URL}telaVazia.png`

  // Imagens do Sanity chegam como endereço completo.
  const src = !arquivo
    ? imagemPadrao
    : arquivo.startsWith('http')
      ? arquivo
      : `${import.meta.env.BASE_URL}gazeta/${arquivo}`

  return (
    <img
      src={src}
      alt={alt}
      onError={(e) => {
        if (e.currentTarget.src !== new URL(imagemPadrao, window.location.href).href) {
          e.currentTarget.src = imagemPadrao
        }
      }}
      {...props}
    />
  )
}
