// Cartão que mostra os dados recebidos por props.
// "children" é o que for escrito entre <Card> e </Card>.
function Card({ titulo, descricao, children }) {
  return (
    <article className="card">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      {children}
    </article>
  )
}

export default Card
