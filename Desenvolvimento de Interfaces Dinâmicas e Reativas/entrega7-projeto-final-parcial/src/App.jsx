import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ThemeProvider from './contexts/ThemeProvider.jsx'
import Detalhes from './pages/Detalhes.jsx'
import Home from './pages/Home.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import Pokemons from './pages/Pokemons.jsx'
import Sobre from './pages/Sobre.jsx'

function App() {
  return (
    // o ThemeProvider envolve tudo para o tema valer em todo o app
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/pokemons" element={<Pokemons />} />
            <Route path="/pokemons/:nome" element={<Detalhes />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
