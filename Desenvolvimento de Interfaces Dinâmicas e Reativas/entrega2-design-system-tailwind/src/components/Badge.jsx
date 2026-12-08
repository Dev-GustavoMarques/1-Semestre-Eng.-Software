// Etiqueta pequena. A cor muda conforme a prop "variant".
const variantes = {
  info: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  neutral: 'bg-slate-200 text-slate-700',
}

function Badge({ variant = 'neutral', children }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${variantes[variant]}`}>
      {children}
    </span>
  )
}

export default Badge
