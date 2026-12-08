import { Link } from 'react-router-dom'
import Aviso from '../components/Aviso.jsx'
import Card from '../components/Card.jsx'
import { useRequisicao } from '../hooks/useRequisicao.js'
import { listarPokemons } from '../services/api.js'

function Pokemons() {
  const { status, dados, repetir } = useRequisicao(listarPokemons, 24)

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Pokémons</h1>
      {status !== 'sucesso' ? (
        <Aviso status={status} repetir={repetir} />
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {dados.results.map((p) => (
            <li key={p.name}>
              <Link to={`/pokemons/${p.name}`}>
                <Card><span className="capitalize">{p.name}</span></Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default Pokemons
