# Entrega 4 — Estruturas de Dados

Cadastro de produtos no terminal que usa lista, conjunto e tupla, com filtro por preço,
ordenação e relatório final.

## Arquivos

- `sistema_produtos.py` — versão em Python.
- `sistema_produtos.por` — a mesma lógica em Portugol, com vetores de tamanho fixo (5 produtos).

## O que o programa faz

1. **Cadastro** — pergunta quantos produtos cadastrar e lê nome, preço e categoria de cada um.
   Cada produto é uma lista `[nome, preço, categoria]` guardada em `produtos` com `append`.
2. **Filtragem** — recebe um valor e separa os produtos acima e abaixo dele.
3. **Ordenação** — preço crescente (`sort` em uma cópia) e decrescente (`sorted(reverse=True)`),
   ambos com `key=` apontando para uma função que devolve o preço.
4. **Categorias únicas** — converte a lista de categorias em um `set`, que descarta repetidas.
5. **Estatísticas** — uma tupla `(menor, maior, média)` dos preços.
6. **Relatório final** — tudo impresso com f-strings.

## Exemplo de saída

Cadastrando Arroz (R$ 20, Alimento), Tv (R$ 1500, Eletro) e Feijao (R$ 8, Alimento), com filtro
em R$ 10:

```
Produtos acima de R$ 10.00:
- Arroz | R$ 20.00
- Tv | R$ 1500.00

Preço crescente:
- Feijao | R$ 8.00
- Arroz | R$ 20.00
- Tv | R$ 1500.00

Categorias únicas: {'Eletro', 'Alimento'}

Estatísticas:
Menor preço: R$ 8.00
Maior preço: R$ 1500.00
Média dos preços: R$ 509.33
```

## Como executar

```bash
python sistema_produtos.py
```
