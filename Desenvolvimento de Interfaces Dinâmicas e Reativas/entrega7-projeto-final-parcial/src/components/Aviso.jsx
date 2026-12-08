import Button from './Button.jsx'

// Telas de carregamento, erro e "não encontrado", reaproveitadas pelas páginas.
function Aviso({ status, repetir }) {
  if (status === 'carregando') return <p role="status" className="animate-pulse">Carregando...</p>
  if (status === 'naoEncontrado') return <p role="alert">Pokémon não encontrado.</p>

  return (
    <div role="alert" className="space-y-2">
      <p>Falha na conexão.</p>
      <Button onClick={repetir}>Tentar novamente</Button>
    </div>
  )
}

export default Aviso
