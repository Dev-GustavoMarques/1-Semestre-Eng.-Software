# Entrega 3 — Fundamentos de JavaScript

Desafios de introdução ao JavaScript, divididos em três blocos que rodam direto no Node.js, sem
HTML.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `bloco_1.js` | `let` e `const`, `typeof` dos tipos primitivos (incluindo o `null` que retorna `"object"`) e *template literals* comparados com concatenação |
| `bloco_2.js` | Funções: declarada, expressão, *arrow function* e parâmetro padrão |
| `bloco_3.js` | `if/else`, `switch`, `for` e `while`: classificador de nota, semáforo, tabuada do 5, contagem regressiva, par ou ímpar até 20 e dia da semana |

## Erros de propósito

Os blocos 1 e 2 terminam com um erro **intencional**, para mostrar a diferença entre as formas
de declarar:

- `bloco_1.js`: reatribuir a constante `MAX_PONTOS` gera `TypeError: Assignment to constant variable`.
- `bloco_2.js`: chamar `ehMaiorDeIdadeExpressao` antes de sua declaração gera
  `ReferenceError`, porque `const` não é içada como as funções declaradas (a função declarada
  `ehMaiorDeIdade`, chamada antes de existir no código, funciona normalmente).

Por isso o Node encerra com erro no final desses dois arquivos. É o comportamento esperado.

## Como executar

```bash
node bloco_1.js
node bloco_2.js
node bloco_3.js
```

Ou cole o conteúdo no Console do navegador (F12).
