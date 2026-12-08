import { NavLink } from 'react-router-dom'

// o NavLink informa se a rota está ativa, e escolhemos as classes com isso
const classes = ({ isActive }) =>
  `rounded-md px-3 py-2 ${isActive ? 'bg-blue-600 text-white' : 'text-slate-200 hover:bg-slate-700'}`

function NavBar() {
  return (
    <nav className="fixed inset-x-0 top-0 bg-slate-800">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 p-3">
        <span className="mr-auto font-bold text-white">Tecnologias Web</span>
        {/* "end" evita que o Início fique ativo em todas as rotas */}
        <NavLink to="/" end className={classes}>Início</NavLink>
        <NavLink to="/itens" className={classes}>Listagem</NavLink>
      </div>
    </nav>
  )
}

export default NavBar
