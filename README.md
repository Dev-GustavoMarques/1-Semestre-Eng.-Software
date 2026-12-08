# Engenharia de Software · 1º período

> **EN:** Coursework from the first term of my Software Engineering degree at Uniceuma (2026):
> Python fundamentals through object-oriented programming, and web fundamentals from semantic
> HTML to asynchronous API calls, and React interfaces.

Entregas das disciplinas do 1º período de **Engenharia de Software**, em 2026. Cada disciplina é
uma pasta, e cada entrega é uma subpasta `entregaN-tema/` com seu próprio README.

## Destaques

| Projeto | O que é | Stack |
|---|---|---|
| [**Sistema bancário em POO**](Desenvolvimento%20em%20Python/entrega6-poo-sistema-bancario/) | Herança, classe abstrata, `@property` com validação, polimorfismo e métodos especiais, com diagrama de classes | Python |
| [**Análise de dados com regex**](Desenvolvimento%20em%20Python/entrega5-arquivos-regex-excecoes/) | Lê um CSV, valida e-mail, CPF, telefone, data e idade, e gera relatório com exceções personalizadas | Python |
| [**CEP e Pokédex assíncronos**](Desenvolvimento%20para%20Web/entrega5-apis-assincronismo/) | `fetch` + `async/await` com os quatro estados de tela, timeout e proteção contra XSS | JavaScript, ViaCEP, PokéAPI |
| [**Pokédex**](Desenvolvimento%20para%20Web/pokedex/) | Busca Pokémon por nome ou número, com sprite normal e *shiny*. Projeto extra, fora da lista de entregas | HTML, CSS, JavaScript |

## Desenvolvimento em Python

| Entrega | Tema | Destaque |
|---|---|---|
| [entrega1-fundamentos](Desenvolvimento%20em%20Python/entrega1-fundamentos/) | Variáveis, entrada e saída, operadores | 6 desafios (troco, média, conversor de tempo, desconto, par ou ímpar, inversor de nome) |
| [entrega2-estruturas-controle](Desenvolvimento%20em%20Python/entrega2-estruturas-controle/) | `if`, `match`, laços | Cada desafio em Python e em **Portugol** (`.por`), para comparar a lógica |
| [entrega3-modularizacao](Desenvolvimento%20em%20Python/entrega3-modularizacao/) | Funções e módulos | Calculadora e utilidades (`*args`, `**kwargs`) importadas por um script principal |
| [entrega4-estruturas-dados](Desenvolvimento%20em%20Python/entrega4-estruturas-dados/) | Listas, conjuntos, tuplas | Cadastro de produtos com filtro, ordenação, categorias únicas e estatísticas |
| [entrega5-arquivos-regex-excecoes](Desenvolvimento%20em%20Python/entrega5-arquivos-regex-excecoes/) | CSV, regex, exceções | Validação de e-mail, CPF, telefone e data, com duas exceções personalizadas |
| [entrega6-poo-sistema-bancario](Desenvolvimento%20em%20Python/entrega6-poo-sistema-bancario/) | Orientação a objetos | Diagrama de classes e justificativa de cada decisão de modelagem |

## Desenvolvimento para Web

| Entrega | Tema | Destaque |
|---|---|---|
| [entrega1-estrutura-formulario](Desenvolvimento%20para%20Web/entrega1-estrutura-formulario/) | HTML semântico | Blog com artigos e formulário de inscrição com validação nativa |
| [entrega2-estilizacao-formulario](Desenvolvimento%20para%20Web/entrega2-estilizacao-formulario/) | CSS e Flexbox | A mesma página, estilizada |
| [entrega3-javascript-fundamentos](Desenvolvimento%20para%20Web/entrega3-javascript-fundamentos/) | JavaScript básico | Variáveis, funções e controle de fluxo, com `TypeError` e `ReferenceError` provocados de propósito |
| [entrega4-arrays-dom-eventos](Desenvolvimento%20para%20Web/entrega4-arrays-dom-eventos/) | Arrays e DOM | `map`/`filter`/`reduce` e *event delegation* |
| [entrega5-apis-assincronismo](Desenvolvimento%20para%20Web/entrega5-apis-assincronismo/) | APIs e `async/await` | ViaCEP e PokéAPI com estados de carregando, erro, vazio e sucesso |
| [pokedex](Desenvolvimento%20para%20Web/pokedex/) | Projeto extra | Pokédex em JavaScript puro, com sprite normal e *shiny* |

## Desenvolvimento de Interfaces Dinâmicas e Reativas

| Entrega | Tema |
|---|---|
| [entrega1-fundamentos-componentes](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega1-fundamentos-componentes/) | Fundamentos de React e componentes |
| [entrega2-design-system-tailwind](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega2-design-system-tailwind/) | Design system com Tailwind |
| [entrega3-estado-carrinho](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega3-estado-carrinho/) | Interatividade e useState |
| [entrega4-lifting-state-useeffect](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega4-lifting-state-useeffect/) | Lifting state up e useEffect |
| [entrega5-react-router](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega5-react-router/) | React Router e SPA |
| [entrega6-consumo-api](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega6-consumo-api/) | Consumo de API pública |
| [entrega7-projeto-final-parcial](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega7-projeto-final-parcial/) | Entrega parcial do projeto final |
| [entrega8-projeto-final](Desenvolvimento%20de%20Interfaces%20Din%C3%A2micas%20e%20Reativas/entrega8-projeto-final/) | Deploy e documentação |

## Como rodar

- **Python:** `python <arquivo>.py` dentro da pasta da entrega (Python 3.10 ou mais novo, por causa
  do `match/case` da entrega 2). As entregas 3 e 5 usam arquivos vizinhos (módulos e `dados.csv`),
  então rode de dentro da pasta.
- **Web (entregas 1, 2, 4 e 5, e Pokédex):** abra o `index.html` no navegador. Nas entregas 4 e 5,
  deixe o Console aberto (F12). A entrega 5 e a Pokédex precisam de internet.
- **React:** `npm install` e `npm run dev` dentro da pasta da entrega (Node.js 22.12 ou mais novo).
- **JavaScript no Node (entregas 3 e 4):** `node bloco_1.js` dentro da pasta. Os blocos 1 e 2 da
  entrega 3 terminam com um erro proposital.

## Estrutura

```
.
├── Desenvolvimento de Interfaces Dinâmicas e Reativas/
│   ├── entrega1-fundamentos-componentes/
│   ├── entrega2-design-system-tailwind/
│   ├── entrega3-estado-carrinho/
│   ├── entrega4-lifting-state-useeffect/
│   ├── entrega5-react-router/
│   ├── entrega6-consumo-api/
│   ├── entrega7-projeto-final-parcial/
│   └── entrega8-projeto-final/
├── Desenvolvimento em Python/
│   ├── entrega1-fundamentos/
│   ├── entrega2-estruturas-controle/
│   ├── entrega3-modularizacao/
│   ├── entrega4-estruturas-dados/
│   ├── entrega5-arquivos-regex-excecoes/
│   └── entrega6-poo-sistema-bancario/
└── Desenvolvimento para Web/
    ├── entrega1-estrutura-formulario/
    ├── entrega2-estilizacao-formulario/
    ├── entrega3-javascript-fundamentos/
    ├── entrega4-arrays-dom-eventos/
    ├── entrega5-apis-assincronismo/
    └── pokedex/
```

## Autor

Gustavo Marques · [github.com/Dev-GustavoMarques](https://github.com/Dev-GustavoMarques)
