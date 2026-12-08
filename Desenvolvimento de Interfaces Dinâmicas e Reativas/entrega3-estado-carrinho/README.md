# Entrega 3 — Interatividade e useState

Contador, carrinho de compras e checkout com validação, usando `useState`.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/components/Contador.jsx` | Exercício guiado |
| `src/components/Produto.jsx` | Botão com feedback ao adicionar |
| `src/components/Carrinho.jsx` | Itens, remoção e total |
| `src/components/Checkout.jsx` | Validação do nome |
| `src/App.jsx` | Estado do carrinho |

## Decisões

- O total é calculado a partir do carrinho, sem um segundo estado que poderia ficar dessincronizado.
- "Remover" tira uma unidade; o item sai quando chega a zero.
- O checkout é uma simulação: nada é enviado a servidor.

## Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React decide se deve renderizar de novo comparando a referência do valor antigo com a do novo. O `push` altera o mesmo array, então a referência não muda e a tela pode não ser atualizada. Também altera um valor que outras partes do código ainda consideram o anterior.

`[...carrinho, item]` cria um array novo com os itens antigos e o novo. A referência muda e o React renderiza. A cópia é rasa: para alterar um objeto dentro do array, é preciso copiar o objeto também (`{ ...item, quantidade: 2 }`).

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.40 kB │ gzip:  0.27 kB
dist/assets/index-DYjjYOQ3.css    8.32 kB │ gzip:  2.50 kB
dist/assets/index-My4oS5OX.js   223.68 kB │ gzip: 70.13 kB
✓ built in 519ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega3-estado-carrinho"
npm install
npm run dev
```
