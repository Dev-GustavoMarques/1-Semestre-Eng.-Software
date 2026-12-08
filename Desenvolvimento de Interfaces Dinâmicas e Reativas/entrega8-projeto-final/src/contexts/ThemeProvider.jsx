import { useEffect, useState } from 'react'
import { ThemeContext } from './themeContext.js'

// lê a preferência salva; o try/catch cobre navegadores que bloqueiam o localStorage
function temaInicial() {
  try {
    return localStorage.getItem('tema') === 'escuro' ? 'escuro' : 'claro'
  } catch {
    return 'claro'
  }
}

function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro')
    try {
      localStorage.setItem('tema', tema)
    } catch {
      // sem localStorage o tema só não é lembrado
    }
  }, [tema])

  const alternar = () => setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'))

  return <ThemeContext.Provider value={{ tema, alternar }}>{children}</ThemeContext.Provider>
}

export default ThemeProvider
