# Entrega 8 — Deploy e documentação

**PokéGuia**: aplicação React para consultar Pokémons, com busca por nome ou número, páginas de detalhes e tema claro e escuro. Continuação da entrega 7.

## Deploy

Ainda não publicado.

Na Vercel: importe este repositório e, em **Root Directory**, selecione `Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega8-projeto-final`. O Vite é detectado automaticamente.

## Telas

Prints de desktop e celular pendentes: serão tirados da versão publicada, com os dados reais da API.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/pages/` | Uma tela por rota |
| `src/components/` | `Header`, `Footer`, `Layout`, `Button`, `Card`, `Aviso` |
| `src/services/api.js` | Chamadas à PokéAPI |
| `src/contexts/` | Tema claro e escuro |
| `src/hooks/` | `useRequisicao` e `useTheme` |
| `vercel.json` | Redireciona todas as rotas para o `index.html` |

## Decisões

- **Tecnologias:** React, Vite, React Router, Tailwind CSS 3, PokéAPI.
- Em relação à entrega 7: busca por nome ou número, lista maior e configuração de deploy.

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado pode ser testado sem instalar nada, e a documentação mostra que a pessoa sabe explicar o que fez. O README aparece logo abaixo dos arquivos no GitHub, por isso costuma ser o primeiro contato com o projeto. Isso não garante que todo recrutador o leia; por isso o link do deploy e a descrição devem vir no começo.

## Exemplo de execução

Saída real de `npm run build`:

```text
dist/index.html                   0.39 kB │ gzip:  0.27 kB
dist/assets/index-E0WWSYHq.css    7.54 kB │ gzip:  2.41 kB
dist/assets/index-DK0eFrjh.js   263.31 kB │ gzip: 83.88 kB
✓ built in 500ms
```

## Como executar

Precisa do Node.js 22.12 ou mais novo.

```bash
cd "Desenvolvimento de Interfaces Dinâmicas e Reativas/entrega8-projeto-final"
npm install
npm run dev
```
