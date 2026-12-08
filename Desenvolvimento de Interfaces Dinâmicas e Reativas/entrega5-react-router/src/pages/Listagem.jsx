import { Link } from 'react-router-dom'
import { itens } from '../data/itens.js'

function Listagem() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Listagem</h1>
      <ul className="grid gap-3 sm:grid-cols-2">
        {itens.map((item) => (
          <li key={item.id}>
            <Link to={`/item/${item.id}`} className="block rounded-lg bg-white p-4 shadow hover:shadow-md">
              {item.nome}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Listagem
