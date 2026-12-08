import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'

// Filho 1: recebe a função do pai e a chama (o evento "sobe").
function Formulario({ aoAdicionar }) {
  // o texto digitado só interessa a este componente, por isso o estado fica aqui
  const [texto, setTexto] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    if (texto.trim() === '') return
    aoAdicionar(texto.trim())
    setTexto('')
  }

  return (
    <form onSubmit={enviar} className="space-y-2">
      <Input label="Nova tarefa" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <Button type="submit">Adicionar</Button>
    </form>
  )
}

export default Formulario
