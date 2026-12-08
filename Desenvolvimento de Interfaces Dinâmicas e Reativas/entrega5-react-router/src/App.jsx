import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Detalhes from './pages/Detalhes.jsx'
import Home from './pages/Home.jsx'
import Listagem from './pages/Listagem.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* as rotas de dentro aparecem no <Outlet /> do Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/itens" element={<Listagem />} />
          <Route path="/item/:id" element={<Detalhes />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
