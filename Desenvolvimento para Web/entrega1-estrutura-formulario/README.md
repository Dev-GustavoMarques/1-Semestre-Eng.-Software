# Entrega 1 — Estrutura e Formulário

Blog "Python Passo a Passo" em HTML com estrutura semântica e um formulário de inscrição.
Só HTML, sem CSS nem JavaScript.

## Arquivo

- `index.html`

## Estrutura da página

- `<header>` com o `<h1>` e uma `<nav>` com 3 links âncora (Variáveis, Listas, Inscrição).
- `<main>` com 2 `<article>` ("Variáveis" e "Listas"), cada um com `<h2>`, `<p>` e uma `<img>`
  com `alt` descritivo, `width` e `height`. As imagens são SVGs embutidos no próprio HTML
  (`data:image/svg+xml`), então não há arquivos de imagem separados.
- `<aside>` com o formulário de inscrição.
- `<footer>` com os direitos autorais.

## Formulário (`method="get"`)

| Campo | Tipo | Validação do navegador |
|---|---|---|
| Nome | `text` | obrigatório, mínimo de 3 letras, sem números ou símbolos (`pattern`) |
| E-mail | `email` | obrigatório |
| Idade | `number` | obrigatória, de 18 a 120 |
| Assunto | `select` | obrigatório, 3 opções (Python básico, Estruturas de dados, Projetos práticos) |
| Termos | `checkbox` | obrigatório |

Cada campo tem um `<label>` associado por `for`/`id`, e o `<nav>` tem `aria-label`.

## Como testar

Abra o `index.html` no navegador. Tente enviar o formulário com campos vazios ou inválidos para
ver as mensagens de validação do próprio navegador.
