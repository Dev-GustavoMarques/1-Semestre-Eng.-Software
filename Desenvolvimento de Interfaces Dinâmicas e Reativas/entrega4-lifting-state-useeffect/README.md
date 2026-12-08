# Entrega 4 — Lifting state up e useEffect

Gerenciador de tarefas com estado compartilhado entre componentes e efeitos colaterais.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/App.jsx` | Dono da lista; atualiza o título da aba |
| `src/components/Formulario.jsx` | Recebe a função de adicionar |
| `src/components/Lista.jsx` | Recebe o array |
| `src/components/Cronometro.jsx` | `setInterval` com cleanup |

## Decisões

- **Exercício guiado:** se a lista ficasse dentro do `Formulario`, o componente irmão `Lista` não teria como lê-la. Por isso o estado subiu para o `App`.
- O texto digitado continua no `Formulario`, porque só ele usa.
- As tarefas somem ao recarregar a página: salvar não fazia parte do enunciado.

## Reflexão

**O que acontece se omitirmos o array de dependências do `useEffect`? Como funciona o fluxo de dados no lifting state up?**

Sem o array, o efeito roda depois de **toda** renderização. Se o efeito atualizar um estado a cada execução, pode causar um ciclo sem fim. Com `[]`, roda quando o componente aparece; com `[x]`, também quando `x` muda.

No lifting state up, o estado fica no ancestral comum mais próximo. Os dados descem para os filhos por props, e os filhos avisam o pai chamando funções recebidas também por props.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.40 kB │ gzip:  0.27 kB
dist/assets/index-CJJaHwDe.css    8.41 kB │ gzip:  2.48 kB
dist/assets/index-D7x4WgB6.js   221.90 kB │ gzip: 69.60 kB
✓ built in 469ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega4-lifting-state-useeffect"
npm install
npm run dev
```
