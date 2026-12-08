import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

// Header e Footer fixos em todas as páginas; o <Outlet /> muda conforme a rota.
function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 p-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
