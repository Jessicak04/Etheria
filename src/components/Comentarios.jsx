// Comentários com respostas aninhadas (campo "respostas" em dados/conteudo.js).
export default function Comentarios({ itens, nivel = 0 }) {
  return (
    <section className={nivel ? 'resposta' : undefined}>
      {nivel === 0 && <h3>Comentários</h3>}
      {itens.map((c, k) => (
        <div key={k} style={{ marginBottom: 12 }}>
          <strong>{c.nome}</strong> <small>{c.tempo}</small>
          <p style={{ margin: '4px 0' }}>{c.texto}</p>
          {c.respostas && <Comentarios itens={c.respostas} nivel={nivel + 1} />}
        </div>
      ))}
    </section>
  )
}
