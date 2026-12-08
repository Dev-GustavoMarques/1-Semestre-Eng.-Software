import { useEffect, useState } from 'react'

// Hook que executa "carregar(parametro)" e informa o andamento.
// "carregar" deve ser uma função declarada fora do componente (como as de services/api.js).
export function useRequisicao(carregar, parametro) {
  const [tentativa, setTentativa] = useState(0)
  const [resultado, setResultado] = useState({})
  const pedido = `${parametro}|${tentativa}` // identifica qual requisição está valendo

  useEffect(() => {
    const controle = new AbortController()
    carregar(parametro, controle.signal)
      .then((dados) => setResultado({ pedido, status: 'sucesso', dados }))
      .catch((erro) => {
        if (erro.name === 'AbortError') return // cancelada de propósito
        setResultado({ pedido, status: erro.status === 404 ? 'naoEncontrado' : 'erro' })
      })
    return () => controle.abort() // cleanup
  }, [carregar, parametro, pedido])

  // enquanto o resultado guardado for de outro pedido, ainda está carregando
  const atual = resultado.pedido === pedido ? resultado : { status: 'carregando' }
  return { status: atual.status, dados: atual.dados, repetir: () => setTentativa((t) => t + 1) }
}
