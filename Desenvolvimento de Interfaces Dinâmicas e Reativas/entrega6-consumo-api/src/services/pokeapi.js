const URL_BASE = 'https://pokeapi.co/api/v2'

// Faz a requisição e transforma erro HTTP em exceção (o fetch não faz isso sozinho).
async function pedir(caminho) {
  const resposta = await fetch(`${URL_BASE}${caminho}`)
  if (!resposta.ok) {
    const erro = new Error(`Erro HTTP ${resposta.status}`)
    erro.status = resposta.status
    throw erro
  }
  return resposta.json()
}

export const buscarPokemon = (nome) => pedir(`/pokemon/${encodeURIComponent(nome)}`)
export const listarSugestoes = () => pedir('/pokemon?limit=6')
