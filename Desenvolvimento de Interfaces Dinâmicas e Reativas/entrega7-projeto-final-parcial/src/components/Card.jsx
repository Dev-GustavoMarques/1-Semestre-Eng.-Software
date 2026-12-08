// Caixa base, com cores para os temas claro e escuro.
function Card({ children }) {
  return <div className="rounded-lg bg-white p-4 shadow dark:bg-slate-800">{children}</div>
}

export default Card
