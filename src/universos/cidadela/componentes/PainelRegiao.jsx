export default function PainelRegiao({
  r,
  onAbrir,
  podeAbrir = true,
  textoAbrir = 'Abrir mapa da região'
}) {

  // Nenhuma região selecionada.
  if (!r) {
    return (
      <div className="card">
        <h3>Selecione uma região</h3>

        <p>
          Clique em uma região para consultar suas informações.
        </p>
      </div>
    )
  }

  // Região selecionada.
  return (
    <div className="card">
      <h3 style={{ color: r.cor }}>
        {r.nome}
      </h3>

      <p>{r.info}</p>

      <p>
        <small>População: {r.populacao}</small>
      </p>

      {/* Botão para abrir o mapa detalhado da região. */}
      {onAbrir && podeAbrir && (
        <button
          className="btn"
          onClick={() => onAbrir(r.id)}
        >
          {textoAbrir}
        </button>
      )}

      {/* Aviso para regiões que ainda não possuem mapa. */}
      {!podeAbrir && (
        <p>
          <small>
            🔒 Mapa desta região ainda não disponível.
          </small>
        </p>
      )}
    </div>
  )
}