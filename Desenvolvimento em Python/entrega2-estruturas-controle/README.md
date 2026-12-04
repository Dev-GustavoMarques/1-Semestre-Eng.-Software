# Entrega 2 — Estruturas de Controle

Quatro desafios com decisões (`if/elif/else`, `match`) e repetições (`for`, `while`). Cada um
existe em duas versões: Python (`.py`) e Portugol (`.por`), para comparar a mesma lógica nas
duas linguagens.

## Desafios

| Desafio | Arquivos | O que faz |
|---|---|---|
| 1 — Classificador de cliente | `desafio_1_classificador_cliente.py` / `.por` | Lê idade e renda e classifica o cliente por faixa de renda: Diamante (a partir de R$ 20.000), Ouro (R$ 15.000), Prata (R$ 10.000) ou Bronze |
| 2 — Menu de operações | `desafio_2_menu_operacoes.py` / `.por` | Lê dois números e uma operação (`+ - / *`) e mostra o resultado, usando `match/case`. Avisa quando a divisão é por zero ou a operação é inválida |
| 3 — Análise de números | `desafio_3_analise_numeros.py` / `.por` | Lê 5 números com `for` e mostra soma, média, maior e menor |
| 4 — Sistema de autenticação | `desafio_4_sistema_autenticacao.py` / `.por` | Pede a senha em um `while True` e bloqueia depois de 3 tentativas erradas |

## Exemplo de execução

```
$ python desafio_4_sistema_autenticacao.py

Digite a senha: abc
Senha incorreta
Tentativas: 1
...
Digite a senha: xyz
Senha incorreta
Tentativas: 3

Bloqueado.
```

## Como executar

```bash
python desafio_1_classificador_cliente.py
```

O `match/case` do desafio 2 exige Python 3.10 ou mais novo. Os arquivos `.por` podem ser abertos
em qualquer editor ou executados em um interpretador de Portugol (como o Portugol Studio ou o
VisuAlg).
