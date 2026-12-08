import { useState } from 'react'
import Button from './Button.jsx'

// Exercício guiado: cada chamada de setValor faz o React executar o componente de novo.
function Contador() {
  const [valor, setValor] = useState(0)

  return (
    <div className="flex items-center gap-3">
      {/* a forma (v) => v - 1 usa sempre o valor mais recente */}
      <Button variant="secondary" onClick={() => setValor((v) => v - 1)}>-1</Button>
      <strong className="w-10 text-center text-xl">{valor}</strong>
      <Button variant="secondary" onClick={() => setValor((v) => v + 1)}>+1</Button>
      <Button variant="danger" onClick={() => setValor(0)}>Zerar</Button>
    </div>
  )
}

export default Contador
