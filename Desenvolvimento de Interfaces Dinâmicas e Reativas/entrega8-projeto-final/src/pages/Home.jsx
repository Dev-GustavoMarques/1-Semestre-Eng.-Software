import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

function Home() {
  return (
    <Card>
      <h1 className="mb-2 text-2xl font-bold">PokéGuia</h1>
      <p className="mb-3">Consulte Pokémons com dados da PokéAPI.</p>
      <Link to="/pokemons" className="text-blue-600 underline dark:text-blue-400">Ver a lista</Link>
    </Card>
  )
}

export default Home
