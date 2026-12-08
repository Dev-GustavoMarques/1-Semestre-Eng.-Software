import { useState } from 'react'
import Card from './components/Card.jsx'
import Carrinho from './components/Carrinho.jsx'
import Checkout from './components/Checkout.jsx'
import Contador from './components/Contador.jsx'
import Produto from './components/Produto.jsx'
import { produtos } from './data/produtos.js'

function App() {
  const [carrinho, setCarrinho] = useState([])

  // nunca usamos push: sempre criamos um array novo
  function adicionar(produto) {
    setCarrinho((atual) => {
      const existe = atual.some((item) => item.id === produto.id)
      if (!existe) return [...atual, { ...produto, quantidade: 1 }]
      return atual.map((item) =>
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
      )
    })
  }

  // remove uma unidade; quando chega a zero, o item sai do carrinho
  function remover(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  return (
    <main className="mx-auto grid max-w-2xl gap-4 p-4">
      <h1 className="text-2xl font-bold">Loja de acessórios</h1>
      <Card titulo="Contador">
        <Contador />
      </Card>
      <Card titulo="Produtos">
        <ul>
          {produtos.map((produto) => (
            <Produto key={produto.id} produto={produto} aoAdicionar={adicionar} />
          ))}
        </ul>
      </Card>
      <Card titulo="Carrinho">
        <Carrinho itens={carrinho} aoRemover={remover} />
      </Card>
      <Card titulo="Checkout">
        <Checkout carrinhoVazio={carrinho.length === 0} aoFinalizar={() => setCarrinho([])} />
      </Card>
    </main>
  )
}

export default App
