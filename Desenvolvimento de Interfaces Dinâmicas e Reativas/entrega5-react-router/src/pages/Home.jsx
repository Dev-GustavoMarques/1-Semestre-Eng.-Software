import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">Início</h1>
      <p className="mb-4">Aplicação de várias páginas sem recarregar o navegador.</p>
      <Link to="/itens" className="text-blue-700 underline">Ver a listagem</Link>
    </>
  )
}

export default Home
