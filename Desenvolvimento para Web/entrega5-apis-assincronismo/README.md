# Entrega 5 — Objetos, Dados e Assincronismo

Projeto com três partes em `index.html` + `app.js`: validação e filtragem de um array de
pedidos, um buscador de CEP (ViaCEP) e uma mini Pokédex (PokéAPI). As duas últimas consomem
API real com `fetch` e `async/await` e tratam os quatro estados da tela.

## Como testar

Abra o `index.html` no navegador com o Console aberto (F12) e com internet. A Parte 1 imprime
os resultados no console e na página. As Partes 2 e 3 têm formulários na própria página.

## Parte 1 — Pedidos

Um array de pedidos é validado (cliente não vazio e valor numérico maior que 0), filtrado para
manter só os pagos, somado com `reduce` e formatado com `toFixed(2)`. Dos 7 pedidos de exemplo,
3 são descartados na validação.

## Parte 2 — Buscador de CEP (ViaCEP)

- Valida que o CEP tem exatamente 8 dígitos antes de chamar a API.
- Timeout de 5 segundos com `AbortSignal.timeout`.
- Bônus: histórico dos CEPs buscados, guardado em um array de objetos e listado na tela.

## Parte 3 — Mini Pokédex (PokéAPI)

Busca por nome (normalizado para minúsculas) e mostra nome, imagem e tipos.

## Os quatro estados da tela

As Partes 2 e 3 tratam os mesmos estados:

1. **Carregando**: desabilita o botão e mostra "Buscando...".
2. **Erro**: `try/catch` cobre falha de rede e timeout. O `fetch` **não rejeita a Promise** em
   erros HTTP, então `response.ok` é checado manualmente.
3. **Vazio**: a ViaCEP responde `200` com `{ erro: true }` para CEP inexistente, e a PokéAPI
   responde `404`, verificado com `response.status === 404`.
4. **Sucesso**: o resultado é montado com `createElement` e `textContent`, **sem `innerHTML`**,
   para evitar XSS com dados vindos de fora. `replaceChildren()` limpa o resultado anterior e
   `preventDefault()` impede o formulário de recarregar a página.

## Reflexão

**Por que `Promise.all` pode ser mais rápido que vários `await` seguidos?**

Com `await` em sequência, cada requisição só começa depois que a anterior terminou, então o
tempo total é a soma dos tempos de todas. Já o `Promise.all` dispara todas as requisições ao
mesmo tempo e espera todas terminarem juntas, então o tempo total fica próximo ao da requisição
mais lenta, aproveitando melhor o tempo de rede.
