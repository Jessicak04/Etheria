import { publico } from '../utils/formatar'

export default function Retrato({ foto, nome }) {
  if (foto) return <img className="fx-retrato" src={publico(foto)} alt={nome} />

  return (
    <svg className="fx-retrato" viewBox="0 0 100 120" role="img" aria-label="Sem imagem">
      <circle cx="50" cy="45" r="22" />
      <path d="M10 120c0-30 18-46 40-46s40 16 40 46z" />
      <text x="50" y="114">SEM IMAGEM</text>
    </svg>
  )
}
