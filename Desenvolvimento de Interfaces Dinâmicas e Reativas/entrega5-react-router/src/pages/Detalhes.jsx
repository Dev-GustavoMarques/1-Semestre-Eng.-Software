import { Link, useParams } from 'react-router-dom'
import { itens } from '../data/itens.js'

function Detalhes() {
  const { id } = useParams() // o valor da URL chega como texto
  const item = itens.find((i) => i.id === Number(id))

  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">{item ? item.nome : 'Item não encontrado'}</h1>
      <p>ID recebido pela URL: <strong>{id}</strong></p>
      {item && <p className="mt-2">{item.descricao}</p>}
      <Link to="/itens" className="mt-4 inline-block text-blue-700 underline">Voltar</Link>
    </>
  )
}

export default Detalhes
