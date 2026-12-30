export default function Titulo({ sobre, children }) {
  return (
    <div className="fx-titulo">
      <span>{sobre}</span>
      <h2>{children}</h2>
    </div>
  )
}
