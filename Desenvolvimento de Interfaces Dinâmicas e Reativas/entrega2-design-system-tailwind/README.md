# Entrega 2 — Design system com Tailwind

Biblioteca de componentes reutilizáveis com Tailwind CSS 3 e variações por props. Parte do código da entrega 1.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `tailwind.config.js` | `content` apontando para `src` |
| `src/components/Button.jsx` | `primary`, `secondary`, `danger` |
| `src/components/Badge.jsx` | `info`, `success`, `neutral` |
| `src/components/Input.jsx` | Rótulo e mensagem de erro |
| `src/components/Alert.jsx` | `success`, `error`, `warning` |
| `src/components/Card.jsx` | `Card` da entrega 1 refeito com Tailwind |

## Decisões

- Cada variante é um objeto com as classes escritas por inteiro. Montar o nome como `bg-${cor}-500` não funciona, porque o Tailwind só gera as classes que encontra no código.
- Usei o Tailwind 3 porque o enunciado pede o `content` no `tailwind.config.js`.

## Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

**Vantagens:** o estilo fica junto do componente; não é preciso inventar nomes de classe; não há conflito entre arquivos CSS; as escalas de cor e espaçamento padronizam o visual; o CSS final só tem as classes usadas.

**Desvantagens:** o JSX fica poluído com listas longas de classes; é preciso aprender os nomes; classes montadas dinamicamente não funcionam; o projeto passa a depender de uma ferramenta e de sua configuração.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-CM3cCaZU.css    8.34 kB │ gzip:  2.46 kB
dist/assets/index-HnGvakw9.js   222.49 kB │ gzip: 69.64 kB
✓ built in 440ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega2-design-system-tailwind"
npm install
npm run dev
```
