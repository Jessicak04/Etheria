// Avatar (inicial do nick) + nick + bairro. Usado nos posts de opinião.
export default function Autor({ nome, bairro }) {
  return (
    <div className="rs-autor">
      <span className="rs-avatar" aria-hidden="true">{nome[0].toUpperCase()}</span>
      <div>
        <strong>{nome}</strong>
        <span>{bairro}</span>
      </div>
    </div>
  )
}