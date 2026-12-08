// Aviso com três variantes; cada uma define fundo, texto e borda.
const variantes = {
  success: 'border-green-300 bg-green-100 text-green-800',
  error: 'border-red-300 bg-red-100 text-red-800',
  warning: 'border-yellow-300 bg-yellow-100 text-yellow-800',
}

function Alert({ variant = 'success', children }) {
  return (
    <div role="alert" className={`rounded-md border px-4 py-3 ${variantes[variant]}`}>
      {children}
    </div>
  )
}

export default Alert
