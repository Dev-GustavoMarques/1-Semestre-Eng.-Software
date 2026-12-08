import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme.js'
import Button from './Button.jsx'

const classes = ({ isActive }) =>
  `rounded-md px-3 py-2 ${isActive ? 'bg-blue-600 text-white' : 'text-slate-200 hover:bg-slate-700'}`

function Header() {
  const { tema, alternar } = useTheme()

  return (
    <header className="bg-slate-800 dark:bg-slate-950">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-2 p-3">
        <span className="w-full text-lg font-bold text-white sm:mr-auto sm:w-auto">PokéGuia</span>
        <NavLink to="/" end className={classes}>Início</NavLink>
        <NavLink to="/pokemons" className={classes}>Pokémons</NavLink>
        <NavLink to="/sobre" className={classes}>Sobre</NavLink>
        <Button variant="secondary" onClick={alternar}>
          {tema === 'claro' ? 'Tema escuro' : 'Tema claro'}
        </Button>
      </nav>
    </header>
  )
}

export default Header
