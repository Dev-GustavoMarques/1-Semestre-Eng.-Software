import Card from './Card.jsx'

function PokemonCard({ pokemon }) {
  return (
    <Card titulo={`#${pokemon.id} ${pokemon.name}`}>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto h-32 w-32" />
      <p>Tipos: {pokemon.types.map((t) => t.type.name).join(', ')}</p>
      {/* a API informa altura em decímetros e peso em hectogramas */}
      <p>Altura: {pokemon.height / 10} m · Peso: {pokemon.weight / 10} kg</p>
    </Card>
  )
}

export default PokemonCard
