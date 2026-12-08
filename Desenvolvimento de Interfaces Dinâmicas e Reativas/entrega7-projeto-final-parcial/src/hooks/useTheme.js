import { useContext } from 'react'
import { ThemeContext } from '../contexts/themeContext.js'

// atalho para qualquer componente ler ou trocar o tema
export const useTheme = () => useContext(ThemeContext)
