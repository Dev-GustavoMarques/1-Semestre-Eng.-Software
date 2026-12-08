import { useId } from 'react'

// Campo de texto com rótulo. Se receber "erro", mostra borda vermelha e a mensagem.
function Input({ label, erro, ...resto }) {
  const id = useId() // gera um id único para ligar o <label> ao <input>

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(erro)}
        className={`rounded-md border px-3 py-2 outline-none focus:ring-2 ${
          erro ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-200'
        }`}
        {...resto}
      />
      {erro && <p className="text-sm text-red-600">{erro}</p>}
    </div>
  )
}

export default Input
