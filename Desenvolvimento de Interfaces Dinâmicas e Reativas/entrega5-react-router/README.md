# Entrega 5 — React Router e SPA

Aplicação com várias páginas, barra de navegação responsiva e rota dinâmica.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/App.jsx` | `BrowserRouter`, `Routes` e `Route` |
| `src/components/Layout.jsx` | Layout com `Outlet` |
| `src/components/NavBar.jsx` | `NavLink` com estilo de rota ativa |
| `src/pages/` | `Home`, `Listagem`, `Detalhes` e `NaoEncontrada` |

## Decisões

- A rota de detalhes é `/item/:id`, e a página lê o `id` com `useParams`.
- Um `id` sem item correspondente mostra "Item não encontrado".

## Reflexão

**Qual a diferença entre o roteamento tradicional do HTML e o roteamento de uma SPA com React Router?**

No roteamento tradicional, cada link pede ao servidor outro arquivo `.html`, e o navegador recarrega a página inteira. Em uma SPA, o servidor entrega um único `index.html`; ao navegar, o React Router muda o endereço e troca os componentes sem recarregar, mantendo o estado.

O custo: o servidor precisa devolver o `index.html` em qualquer rota, senão um link direto dá erro 404.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-La_v833I.css    5.83 kB │ gzip:  1.99 kB
dist/assets/index-CYnuxvd4.js   260.10 kB │ gzip: 82.80 kB
✓ built in 515ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega5-react-router"
npm install
npm run dev
```
