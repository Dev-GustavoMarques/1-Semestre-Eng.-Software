import { useEffect, useState } from 'react'

// Conta há quantos segundos a página está aberta.
function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const intervalo = setInterval(() => setSegundos((s) => s + 1), 1000)
    return () => clearInterval(intervalo) // cleanup: sem isso o timer continuaria rodando
  }, []) // [] = o efeito roda só quando o componente aparece

  const minutos = Math.floor(segundos / 60)
  const resto = String(segundos % 60).padStart(2, '0')

  return <p className="text-sm text-slate-600">Página aberta há {minutos}:{resto}</p>
}

export default Cronometro
