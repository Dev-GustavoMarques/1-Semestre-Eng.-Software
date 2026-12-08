import Header from './components/Header.jsx'
import Card from './components/Card.jsx'
import Lista from './components/Lista.jsx'
import Footer from './components/Footer.jsx'

// dados fixos, fora do componente porque nunca mudam
const conceitos = ['JSX', 'Componentes funcionais', 'Props', 'Fragments', 'Listas com map e key']

function App() {
  return (
    // Fragment (<> </>): agrupa vários elementos sem criar uma <div> a mais
    <>
      <Header titulo="Primeiros passos com React" />
      <main className="conteudo">
        <Card titulo="O que é React?" descricao="Uma biblioteca para montar interfaces a partir de componentes." />
        <Card titulo="Conceitos praticados" descricao="Nesta entrega:">
          <Lista itens={conceitos} />
        </Card>
      </main>
      <Footer texto="Entrega 1 · Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
