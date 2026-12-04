# Entrega 4 — Arrays, DOM e Eventos

Duas partes: `bloco_1.js` pratica os métodos de array no Node, e o par `index.html` + `app.js`
pratica manipulação do DOM e eventos com uma pequena lista de tarefas.

## Arquivos

- `bloco_1.js` — métodos de array.
- `index.html` + `app.js` — DOM e eventos.

## Métodos de array (`bloco_1.js`)

- **`forEach`** percorre uma lista e executa uma ação em cada item, como imprimir uma saudação
  no console, sem devolver nada.
- **`map`** transforma cada item e gera um novo array do mesmo tamanho (nomes em maiúsculas,
  nome de cada produto).
- **`filter`** cria um novo array só com os itens que atendem a uma condição (preços acima de
  20, produtos abaixo de 50).
- **`reduce`** junta todos os itens em um único valor, aqui a soma dos preços. Também aparece
  combinado com `map` para somar uma propriedade de objetos.

## Manipulação do DOM (`app.js`)

- Seleção com `querySelector` e `querySelectorAll`.
- Alteração de texto com `textContent` e de HTML com `innerHTML`.
- Criação de elementos com `createElement` e inserção com `append`.
- Controle de classes com `classList` (`add`, `contains`, `toggle`) para os estilos `destaque`
  e `feito`.
- Eventos de clique, `mouseover`, `keyup` e `submit` do formulário, que adiciona a tarefa
  digitada à lista e limpa o campo.

## Event Delegation

O ponto mais importante do projeto. Em vez de registrar um evento de clique em cada `<li>`, há
**um único listener na `<ul>`**, e `e.target` mostra qual item foi clicado. Isso funciona
porque o evento sobe pela árvore do DOM até chegar à lista. Vantagens:

1. Menos listeners, o que ajuda na performance.
2. Itens criados depois, pelo formulário ou por `append`, já respondem ao clique sem nenhum
   registro extra.

## Como testar

```bash
node bloco_1.js
```

Para a parte do DOM, abra o `index.html` no navegador com o Console aberto (F12). Clique nos
itens da lista para riscá-los e use o formulário para adicionar tarefas.
