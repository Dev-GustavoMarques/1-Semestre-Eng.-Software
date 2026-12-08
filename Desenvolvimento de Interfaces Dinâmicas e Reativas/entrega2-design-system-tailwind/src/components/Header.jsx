// Cabeçalho da página.
function Header({ titulo }) {
  return (
    <header className="bg-slate-800 p-4 text-center text-white">
      <h1 className="text-2xl font-bold">{titulo}</h1>
    </header>
  )
}

export default Header
