import { useEffect, useState } from 'react'
import Button from './Button.jsx'
import { formatarReal } from '../utils/formatar.js'

function Produto({ produto, aoAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  // depois de 1 segundo o botão volta ao normal
  useEffect(() => {
    if (!adicionado) return
    const timer = setTimeout(() => setAdicionado(false), 1000)
    return () => clearTimeout(timer) // limpeza se o componente sair da tela
  }, [adicionado])

  function adicionar() {
    aoAdicionar(produto)
    setAdicionado(true) // feedback visual
  }

  return (
    <li className="flex items-center justify-between gap-3 border-b py-2">
      <div>
        <p className="font-medium">{produto.nome}</p>
        <p className="text-slate-600">{formatarReal(produto.preco)}</p>
      </div>
      <Button onClick={adicionar} className={adicionado ? '!bg-green-600' : ''}>
        {adicionado ? 'Adicionado ✓' : 'Adicionar'}
      </Button>
    </li>
  )
}

export default Produto
