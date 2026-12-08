const URL_BASE = 'https://pokeapi.co/api/v2'

// "signal" permite cancelar a requisição quando a pessoa sai da página
async function pedir(caminho, signal) {
  const resposta = await fetch(`${URL_BASE}${caminho}`, { signal })
  if (!resposta.ok) {
    const erro = new Error(`Erro HTTP ${resposta.status}`)
    erro.status = resposta.status
    throw erro
  }
  return resposta.json()
}

export const listarPokemons = (limite, signal) => pedir(`/pokemon?limit=${limite}`, signal)
export const buscarPokemon = (nome, signal) => pedir(`/pokemon/${encodeURIComponent(nome)}`, signal)
