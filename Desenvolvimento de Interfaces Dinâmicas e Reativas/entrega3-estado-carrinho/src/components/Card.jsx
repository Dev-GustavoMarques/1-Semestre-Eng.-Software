// Card da entrega 1, agora estilizado com Tailwind.
function Card({ titulo, descricao, children }) {
  return (
    <article className="space-y-3 rounded-lg bg-white p-5 shadow">
      <h2 className="text-lg font-bold">{titulo}</h2>
      {descricao && <p className="text-slate-600">{descricao}</p>}
      {children}
    </article>
  )
}

export default Card
