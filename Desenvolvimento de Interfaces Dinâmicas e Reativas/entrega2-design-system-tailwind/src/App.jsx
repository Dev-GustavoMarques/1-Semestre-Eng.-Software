import Header from './components/Header.jsx'
import Card from './components/Card.jsx'
import Lista from './components/Lista.jsx'
import Button from './components/Button.jsx'
import Badge from './components/Badge.jsx'
import Input from './components/Input.jsx'
import Alert from './components/Alert.jsx'
import Footer from './components/Footer.jsx'

const componentes = ['Button', 'Badge', 'Input', 'Alert', 'Card']

// Vitrine: mostra cada componente em suas variações.
function App() {
  return (
    <>
      <Header titulo="Biblioteca de componentes" />
      <main className="mx-auto grid max-w-2xl gap-4 p-4">
        <Card titulo="Componentes" descricao="Disponíveis nesta biblioteca:">
          <Lista itens={componentes} />
        </Card>
        <Card titulo="Button">
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </Card>
        <Card titulo="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge variant="info">Info</Badge>
            <Badge variant="success">Success</Badge>
            <Badge>Neutral</Badge>
          </div>
        </Card>
        <Card titulo="Input">
          <Input label="Nome" placeholder="Digite seu nome" />
          <Input label="E-mail" type="email" erro="Exemplo de mensagem de erro." />
        </Card>
        <Card titulo="Alert">
          <Alert variant="success">Operação concluída.</Alert>
          <Alert variant="error">Não foi possível salvar.</Alert>
          <Alert variant="warning">Revise os dados antes de continuar.</Alert>
        </Card>
      </main>
      <Footer texto="Entrega 2 · Design System com Tailwind" />
    </>
  )
}

export default App
