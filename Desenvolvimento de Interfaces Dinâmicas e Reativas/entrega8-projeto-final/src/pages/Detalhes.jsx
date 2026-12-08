import { Link, useParams } from 'react-router-dom'
import Aviso from '../components/Aviso.jsx'
import Card from '../components/Card.jsx'
import { useRequisicao } from '../hooks/useRequisicao.js'
import { buscarPokemon } from '../services/api.js'

function Detalhes() {
  const { nome } = useParams()
  const { status, dados, repetir } = useRequisicao(buscarPokemon, nome)

  return (
    <>
      <Link to="/pokemons" className="mb-3 inline-block underline">Voltar</Link>
      {status !== 'sucesso' ? (
        <Aviso status={status} repetir={repetir} />
      ) : (
        <Card>
          <h1 className="text-2xl font-bold capitalize">#{dados.id} {dados.name}</h1>
          <img src={dados.sprites.front_default} alt={dados.name} className="h-40 w-40" />
          <p>Tipos: {dados.types.map((t) => t.type.name).join(', ')}</p>
          {/* a API informa altura em decímetros e peso em hectogramas */}
          <p>Altura: {dados.height / 10} m · Peso: {dados.weight / 10} kg</p>
        </Card>
      )}
    </>
  )
}

export default Detalhes
