import { useEffect, useState } from 'react'
import Button from './components/Button.jsx'
import Input from './components/Input.jsx'
import PokemonCard from './components/PokemonCard.jsx'
import { buscarPokemon, listarSugestoes } from './services/pokeapi.js'

function App() {
  const [termo, setTermo] = useState('')
  const [status, setStatus] = useState('inicial') // inicial | carregando | sucesso | naoEncontrado | erro
  const [pokemon, setPokemon] = useState(null)
  const [sugestoes, setSugestoes] = useState([])

  // exercício guiado: função async chamada dentro do useEffect, ao abrir a tela
  useEffect(() => {
    async function carregar() {
      try {
        const dados = await listarSugestoes()
        setSugestoes(dados.results.map((p) => p.name))
      } catch {
        setSugestoes([]) // sugestões são opcionais: a busca funciona sem elas
      }
    }
    carregar()
  }, [])

  // a busca nasce de um evento (o envio do formulário), por isso não usa useEffect
  async function buscar(evento) {
    evento.preventDefault()
    const nome = termo.trim().toLowerCase()
    if (!nome) return

    setStatus('carregando')
    try {
      setPokemon(await buscarPokemon(nome))
      setStatus('sucesso')
    } catch (erro) {
      setStatus(erro.status === 404 ? 'naoEncontrado' : 'erro')
    }
  }

  function limpar() {
    setTermo('')
    setPokemon(null)
    setStatus('inicial')
  }

  return (
    <main className="mx-auto max-w-md space-y-4 p-4">
      <h1 className="text-2xl font-bold">Buscador de Pokémon</h1>
      <form onSubmit={buscar} className="space-y-2">
        <Input
          label="Nome ou número"
          list="sugestoes"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
        />
        <datalist id="sugestoes">
          {sugestoes.map((nome) => <option key={nome} value={nome} />)}
        </datalist>
        {/* desabilitado durante a busca para evitar duas requisições ao mesmo tempo */}
        <Button type="submit" disabled={status === 'carregando'}>Buscar</Button>
      </form>

      {status === 'carregando' && <p role="status" className="animate-pulse">Carregando...</p>}
      {status === 'erro' && (
        <p role="alert" className="text-red-700">Falha na conexão. Tente novamente.</p>
      )}
      {status === 'naoEncontrado' && (
        <div className="space-y-3 rounded-lg bg-white p-5 text-center shadow">
          <p className="text-lg font-bold">Pokémon não encontrado</p>
          <p className="text-slate-600">Confira o nome ou o número.</p>
          <Button variant="secondary" onClick={limpar}>Limpar</Button>
        </div>
      )}
      {status === 'sucesso' && <PokemonCard pokemon={pokemon} />}
    </main>
  )
}

export default App
