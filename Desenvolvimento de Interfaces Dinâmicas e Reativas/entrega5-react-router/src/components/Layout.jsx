import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

// Estrutura comum a todas as páginas. O <Outlet /> é onde a página atual aparece.
function Layout() {
  return (
    <>
      <NavBar />
      {/* pt-28 deixa espaço para a barra fixa, mesmo quando ela quebra em duas linhas */}
      <main className="mx-auto max-w-3xl px-4 pb-8 pt-28">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
