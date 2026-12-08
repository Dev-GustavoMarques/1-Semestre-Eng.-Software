import Button from './Button.jsx'
import { formatarReal } from '../utils/formatar.js'

// Só exibe o carrinho; quem altera o estado é o App.
function Carrinho({ itens, aoRemover }) {
  // o total é calculado a partir do estado, não precisa de outro useState
  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  if (itens.length === 0) return <p className="text-slate-600">O carrinho está vazio.</p>

  return (
    <>
      <ul>
        {itens.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 border-b py-2">
            <span>
              {item.quantidade}x {item.nome} — {formatarReal(item.preco * item.quantidade)}
            </span>
            <Button variant="danger" onClick={() => aoRemover(item.id)}>Remover</Button>
          </li>
        ))}
      </ul>
      <p className="text-right text-lg font-bold">Total: {formatarReal(total)}</p>
    </>
  )
}

export default Carrinho
