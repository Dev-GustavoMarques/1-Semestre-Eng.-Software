import { createContext } from 'react'

// O contexto fica em um arquivo separado do Provider para o recarregamento do Vite funcionar bem.
export const ThemeContext = createContext(null)
