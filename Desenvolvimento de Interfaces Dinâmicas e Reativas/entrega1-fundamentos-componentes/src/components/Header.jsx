// Cabeçalho da página. O título chega por prop, então o componente é reaproveitável.
function Header({ titulo }) {
  return (
    <header className="cabecalho">
      <h1>{titulo}</h1>
    </header>
  )
}

export default Header
