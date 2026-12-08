import Button from './Button.jsx'

// Filho 2: recebe o array do pai (os dados "descem").
function Lista({ tarefas, aoAlternar, aoRemover }) {
  if (tarefas.length === 0) return <p className="text-slate-600">Nenhuma tarefa.</p>

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center justify-between gap-3 border-b py-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={tarefa.feita} onChange={() => aoAlternar(tarefa.id)} />
            <span className={tarefa.feita ? 'text-slate-400 line-through' : ''}>{tarefa.texto}</span>
          </label>
          <Button variant="danger" onClick={() => aoRemover(tarefa.id)}>Remover</Button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
