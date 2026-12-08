# Entrega 1 — Fundamentos de React e componentes

Primeira aplicação React com Vite: JSX, componentes funcionais, props, Fragments e listas.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/App.jsx` | Monta a página com um Fragment |
| `src/components/Header.jsx` | Título |
| `src/components/Card.jsx` | Dados recebidos por props |
| `src/components/Lista.jsx` | `<ul>` gerada com `.map()` e `key` |
| `src/components/Footer.jsx` | Rodapé |

## Decisões

- O conteúdo de exemplo do Vite foi removido.
- A `key` da lista é o próprio texto, porque os itens não se repetem.

## Reflexão

**Explique a diferença entre a abordagem imperativa e a declarativa. Por que o Virtual DOM otimiza a performance?**

Na abordagem imperativa, o código diz **como** mudar a tela: busca o elemento, altera o texto, cria e remove nós. Na declarativa, o código descreve **o que** a tela deve mostrar para cada estado, e o React faz as alterações.

O Virtual DOM é uma representação da interface em memória. Quando o estado muda, o React gera uma nova representação, compara com a anterior e aplica no DOM real só as diferenças. Isso evita recriar partes que não mudaram. Não significa que seja sempre mais rápido que manipular o DOM à mão: a comparação também custa. O ganho é ter desempenho bom sem controlar cada atualização manualmente.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.41 kB │ gzip:  0.27 kB
dist/assets/index-YpnvtwK1.css    0.32 kB │ gzip:  0.22 kB
dist/assets/index-CcqNxi1P.js   220.04 kB │ gzip: 68.88 kB
✓ built in 158ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega1-fundamentos-componentes"
npm install
npm run dev
```
