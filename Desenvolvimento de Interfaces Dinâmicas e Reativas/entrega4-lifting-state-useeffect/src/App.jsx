import { useEffect, useState } from 'react'
import Card from './components/Card.jsx'
import Cronometro from './components/Cronometro.jsx'
import Formulario from './components/Formulario.jsx'
import Lista from './components/Lista.jsx'

// Pai: dono da lista, porque o Formulario e a Lista precisam dela.
function App() {
  const [tarefas, setTarefas] = useState([])
  const pendentes = tarefas.filter((t) => !t.feita).length
  const resumo = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`

  // efeito colateral: o título da aba fica fora do React
  useEffect(() => {
    document.title = resumo
  }, [resumo])

  const adicionar = (texto) =>
    setTarefas((atual) => [...atual, { id: crypto.randomUUID(), texto, feita: false }])

  const alternar = (id) =>
    setTarefas((atual) => atual.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t)))

  const remover = (id) => setTarefas((atual) => atual.filter((t) => t.id !== id))

  return (
    <main className="mx-auto grid max-w-xl gap-4 p-4">
      <h1 className="text-2xl font-bold">Gerenciador de tarefas</h1>
      <Cronometro />
      <Card titulo="Adicionar">
        <Formulario aoAdicionar={adicionar} />
      </Card>
      <Card titulo={resumo}>
        <Lista tarefas={tarefas} aoAlternar={alternar} aoRemover={remover} />
      </Card>
    </main>
  )
}

export default App
