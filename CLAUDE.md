# CLAUDE.md

Instruções para o Claude ao trabalhar neste repositório. O dono é **Gustavo Marques**
(GitHub: `Dev-GustavoMarques`), estudante de Engenharia de Software no 1º período.

## Objetivo do repositório

Reunir as entregas pequenas da faculdade em um repositório **profissional e público**, para
validar a experiência do Gustavo. Ainda não há projetos grandes, então a clareza da organização e
dos READMEs é o que mais pesa. Tudo aqui é público: nunca incluir RA, senhas, tokens, dados
pessoais ou arquivos privados.

## Idioma e tom

- Português do Brasil em READMEs, comentários, mensagens de commit e descrições de PR.
- Direto e objetivo. Sem exagero nem elogio vazio. Se algo estiver errado ou fraco, dizer antes
  de qualquer outra coisa.

## Estrutura

```
Desenvolvimento em Python/entregaN-tema/
Desenvolvimento para Web/entregaN-tema/
Desenvolvimento de Interfaces Dinâmicas e Reativas/entregaN-tema/
```

- Uma pasta por disciplina e uma subpasta por entrega, com o nome `entregaN-tema` em minúsculas
  e com hífens.
- Arquivos em `snake_case`, sem espaços nem acentos (`desafio_1_calculadora_troco.py`,
  `bloco_1.js`). Páginas web se chamam `index.html`.
- Em React, componentes usam `PascalCase` (`Header.jsx`) e cada entrega é um projeto Vite próprio.
- Cada entrega tem um `README.md`. O README da raiz tem uma tabela por disciplina com link para
  cada entrega.

## Modelo de README de entrega

1. Título: `# Entrega N — Tema`.
2. Um parágrafo dizendo o que a entrega pratica.
3. Lista de arquivos, ou tabela de desafios.
4. Explicação do que foi feito e das decisões, sem enrolação.
5. Exemplo real de execução (rodar o código e colar a saída verdadeira).
6. `## Como executar`, com o comando exato.

Não inventar funcionalidade. Todo número e toda saída citados no README devem vir de uma
execução real.

## Regras de trabalho

- **Nunca alterar o código do Gustavo sem pedido explícito.** Bugs encontrados são
  **reportados**, e só são corrigidos quando ele pedir.
- Nunca fazer push direto na `main`. Criar uma branch, commitar e abrir um pull request.
- Mensagens de commit no imperativo e em português: `Adiciona README da entrega 3`,
  `Corrige divisão por zero no menu de operações`.
- Um pull request por assunto, com descrição do que mudou e como foi testado.
- Antes de commitar, apagar `__pycache__/` e rodar `python -m py_compile` nos `.py` e
  `node --check` nos `.js` alterados.

## Como executar as entregas

- Python 3.10 ou mais novo (a entrega 2 usa `match/case`). Rodar de dentro da pasta da entrega,
  porque as entregas 3 e 5 usam arquivos vizinhos.
- Web: abrir o `index.html` no navegador. A entrega 5 e a Pokédex precisam de internet.
- React: `npm install`, `npm run lint` e `npm run build` dentro da pasta da entrega.
- JavaScript puro: `node bloco_1.js`. Os blocos 1 e 2 da entrega 3 terminam com erro
  proposital.
