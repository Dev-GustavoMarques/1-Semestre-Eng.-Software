# Entrega 6 — Consumo de API pública

Busca de Pokémon na PokéAPI com estados de carregamento, erro, não encontrado e sucesso.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/services/pokeapi.js` | Requisições e checagem de `response.ok` |
| `src/App.jsx` | Formulário e estados da busca |
| `src/components/PokemonCard.jsx` | Exibição do resultado |

## Decisões

- A lista de sugestões é carregada com `useEffect` quando a tela abre.
- A busca é chamada no envio do formulário, porque nasce de uma ação da pessoa.
- O botão fica desabilitado durante a busca, para uma resposta antiga não sobrescrever a nova.

## Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API? Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?**

O `useEffect` é adequado para buscas que acontecem **porque a tela apareceu** ou porque um valor mudou, já que roda depois da renderização e não a cada desenho da tela. Não é o lugar ideal para toda chamada: uma busca disparada por botão deve ficar na função do evento.

O `fetch` só rejeita quando não há resposta (sem internet, bloqueio de CORS). Em um 404 ou 500 ele resolve normalmente, e é o `response.ok` que revela o erro. Lançando uma exceção nesse caso, o `try/catch` trata os dois tipos no mesmo lugar.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-BlU1TFqT.css    7.48 kB │ gzip:  2.29 kB
dist/assets/index-CjxP5l_n.js   222.19 kB │ gzip: 69.75 kB
✓ built in 508ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega6-consumo-api"
npm install
npm run dev
```
