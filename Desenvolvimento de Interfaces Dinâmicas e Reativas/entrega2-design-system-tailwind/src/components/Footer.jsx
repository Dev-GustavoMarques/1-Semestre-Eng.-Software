// Rodapé com um texto simples.
function Footer({ texto }) {
  return (
    <footer className="bg-slate-800 p-4 text-center text-sm text-white">
      <p>{texto}</p>
    </footer>
  )
}

export default Footer
