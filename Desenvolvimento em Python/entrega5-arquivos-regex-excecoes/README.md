# Entrega 5 — Arquivos, Regex e Exceções

Programa que lê o arquivo `dados.csv` (nome, e-mail, CPF, telefone, data e idade), valida cada
campo com expressões regulares e mostra um relatório no terminal com o total de registros,
quantos são válidos e quais falharam, com o motivo.

## Arquivos

- `analise_dados.py` — programa principal.
- `dados.csv` — entrada com 8 registros. Está "ruim" de propósito: só 2 são válidos, e cada um
  dos outros 6 tem um tipo de erro diferente, para mostrar todas as validações funcionando.

## Validações (regex)

As validações conferem só o **formato**: não calculam os dígitos do CPF nem checam se a data
existe.

| Campo | Padrão | Aceita |
|---|---|---|
| E-mail | `^[\w\.-]+@[\w\.-]+\.\w{2,}$` | `ana.souza@email.com` |
| CPF | `^\d{3}\.\d{3}\.\d{3}-\d{2}$` | `123.456.789-09` |
| Telefone | `^\(\d{2}\) \d{4,5}-\d{4}$` | `(98) 98765-4321` ou `(98) 3234-5678` |
| Data | `^\d{2}/\d{2}/\d{4}$` | `15/03/1998` |
| Idade | `int()` + intervalo de 0 a 120 | `27` |

## Exceções

- **`FormatoInvalidoError`** (personalizada) — levantada por `validar_campo` quando o valor não
  casa com o padrão do campo.
- **`IdadeInvalidaError`** (personalizada) — idade fora do intervalo de 0 a 120.
- **`ValueError`** — `int()` recebe um texto que não é número (ex.: `abc`).
- **`KeyError`** — o CSV não tem uma das colunas esperadas; o programa avisa e encerra.
- **`FileNotFoundError`** — o arquivo não existe; o programa avisa em vez de travar.
- A leitura do arquivo usa `try/except/else/finally`: o `else` confirma a leitura e o `finally`
  sempre imprime que ela terminou.

## Saída esperada

```
Arquivo 'dados.csv' lido com sucesso (8 registros).
Leitura do arquivo finalizada.

=============================================
RELATÓRIO DE ANÁLISE DE DADOS
=============================================
Total de registros: 8
Registros válidos: 2
Registros inválidos: 6
Percentual de aprovação: 25.0%

Dados válidos:
  [OK] Ana Souza
  [OK] Heitor Melo

Dados inválidos:
  [ERRO] Bruno Lima -> E-mail com formato inválido: 'bruno.lima@email'
  [ERRO] Carla Dias -> CPF com formato inválido: '12345678909'
  [ERRO] Diego Alves -> Telefone com formato inválido: '98 99999-2222'
  [ERRO] Elisa Rocha -> Data com formato inválido: '30-01-2000'
  [ERRO] Felipe Costa -> Idade não é um número: 'abc'
  [ERRO] Gabriela Nunes -> Idade fora do intervalo permitido: 200
```

## Como executar

```bash
python analise_dados.py
```

Rode dentro desta pasta: o programa abre `dados.csv` pelo caminho relativo.
