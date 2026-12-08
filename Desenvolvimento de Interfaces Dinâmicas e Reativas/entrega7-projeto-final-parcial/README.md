# Entrega 7 — Entrega parcial do projeto final

**PokéGuia**: lista e detalhes de Pokémon com dados da PokéAPI. Esta é a base do projeto final.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/pages/` | Uma tela por rota |
| `src/components/` | `Header`, `Footer`, `Layout`, `Button`, `Card`, `Aviso` |
| `src/services/api.js` | Chamadas à PokéAPI |
| `src/contexts/` | Tema claro e escuro |
| `src/hooks/` | `useRequisicao` e `useTheme` |

## Decisões

- **Escopo:** início, lista, detalhes e sobre; tema claro e escuro salvo no `localStorage`.
- O hook `useRequisicao` cancela a requisição quando a pessoa sai da página.

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta tem um motivo para mudar. Se a API mudar, o ajuste fica em `services`, sem mexer nas telas. Um componente em `components` é corrigido uma vez e vale para todas as páginas. `pages` mostra rapidamente quais telas existem. Sem essa separação, o mesmo `fetch` e o mesmo visual se repetem em vários arquivos e acabam divergindo.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.39 kB │ gzip:  0.27 kB
dist/assets/index-ClD00NQd.css    7.38 kB │ gzip:  2.38 kB
dist/assets/index-DJGRhbTe.js   262.84 kB │ gzip: 83.72 kB
✓ built in 555ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega7-projeto-final-parcial"
npm install
npm run dev
```
