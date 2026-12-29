// Desenha o corpo de uma matéria a partir dos blocos: parágrafo, citação, caixa e caixas (lado a lado).
export default function BlocosMateria({ blocos }) {
  return (
    <>
      {blocos.map((b, i) => {
        if (b.tipo === 'citacao') {
          return (
            <blockquote key={i} className="rs-citacao">
              “{b.texto}”
              {b.autor && <cite>{b.autor}</cite>}
            </blockquote>
          )
        }
        if (b.tipo === 'caixas') {
          return (
            <div key={i} className="rs-caixas">
              {b.itens.map(c => (
                <aside key={c.titulo} className="rs-caixa">
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                </aside>
              ))}
            </div>
          )
        }
        if (b.tipo === 'caixa') {
          return (
            <aside key={i} className="rs-caixa">
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </aside>
          )
        }
        return <p key={i} className="rs-texto">{b.texto}</p>
      })}
    </>
  )
}