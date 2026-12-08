// Recebe um array de strings e renderiza um <li> para cada uma.
function Lista({ itens }) {
  return (
    <ul className="list-disc pl-5">
      {itens.map((item) => (
        // a "key" ajuda o React a saber qual item mudou; aqui os textos não se repetem
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
