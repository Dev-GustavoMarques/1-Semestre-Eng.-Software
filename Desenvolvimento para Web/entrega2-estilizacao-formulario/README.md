# Entrega 2 — Estilização do Formulário

A mesma página da entrega 1, agora estilizada com CSS e organizada com Flexbox.

## Arquivo

- `index.html` — o CSS fica embutido em uma tag `<style>`, sem arquivo separado.

## O que foi aplicado

- **Container do formulário**: largura máxima, `padding`, borda arredondada e fundo diferente do
  fundo da página.
- **Flexbox**: `display: flex`, `flex-direction: column` e `gap` para empilhar os campos, e cada
  campo com o `label` em cima e o `input` embaixo.
- **Campos**: `padding`, `border`, `border-radius` e `font-size` em `label`, `input` e `select`.
- **Botão**: `background-color`, `color`, `padding`, `cursor: pointer` e estado `button:hover`.
- **Bônus**: nome e e-mail lado a lado com `display: flex` e `justify-content: space-between`.

## Como testar

Abra o `index.html` no navegador e passe o mouse sobre o botão para ver o `:hover`.
