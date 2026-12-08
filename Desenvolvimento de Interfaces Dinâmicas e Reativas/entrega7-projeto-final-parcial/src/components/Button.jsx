// Classes escritas por inteiro: o Tailwind não enxerga nomes montados como `bg-${cor}-500`.
const variantes = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

// "...resto" repassa onClick, disabled etc. para o <button>
function Button({ variant = 'primary', type = 'button', className = '', children, ...resto }) {
  return (
    <button
      type={type}
      className={`rounded-md px-4 py-2 font-medium transition ${variantes[variant]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  )
}

export default Button
