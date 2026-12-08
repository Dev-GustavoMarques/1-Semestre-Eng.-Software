import { useState } from 'react'
import Alert from './Alert.jsx'
import Button from './Button.jsx'
import Input from './Input.jsx'

function Checkout({ carrinhoVazio, aoFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [comprador, setComprador] = useState('')
  const [semItens, setSemItens] = useState(false)

  function enviar(evento) {
    evento.preventDefault() // impede o navegador de recarregar a página
    setComprador('')
    setSemItens(false)

    if (nome.trim() === '') return setErro('Informe seu nome.')
    if (carrinhoVazio) return setSemItens(true)

    setComprador(nome.trim())
    setNome('')
    setErro('')
    aoFinalizar()
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-3">
      <Input
        label="Nome"
        value={nome}
        erro={erro}
        onChange={(e) => {
          setNome(e.target.value)
          setErro('') // o erro some quando a pessoa volta a digitar
        }}
      />
      <Button type="submit">Finalizar compra</Button>
      {semItens && carrinhoVazio && <Alert variant="warning">Adicione um item antes de finalizar.</Alert>}
      {comprador && <Alert variant="success">Pedido de {comprador} registrado (simulação).</Alert>}
    </form>
  )
}

export default Checkout
