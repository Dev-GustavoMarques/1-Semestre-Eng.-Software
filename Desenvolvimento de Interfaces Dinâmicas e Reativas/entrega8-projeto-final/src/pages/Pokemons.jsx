import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Aviso from '../components/Aviso.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { useRequisicao } from '../hooks/useRequisicao.js'
import { listarPokemons } from '../services/api.js'

function Pokemons() {
  const { status, dados, repetir } = useRequisicao(listarPokemons, 48)
  const [termo, setTermo] = useState('')
  const navegar = useNavigate()

  // busca por nome ou número: abre a página de detalhes
  function buscar(evento) {
    evento.preventDefault()
    const nome = termo.trim().toLowerCase()
    if (nome) navegar(`/pokemons/${encodeURIComponent(nome)}`)
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Pokémons</h1>
      <form onSubmit={buscar} className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="Nome ou número"
          placeholder="Nome ou número"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-slate-900"
        />
        <Button type="submit">Buscar</Button>
      </form>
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
