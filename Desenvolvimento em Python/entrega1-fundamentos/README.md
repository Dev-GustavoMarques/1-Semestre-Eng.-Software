# Entrega 1 — Fundamentos

Seis programas curtos para praticar variáveis, entrada com `input()`, conversão de tipos,
operadores aritméticos e saída formatada com f-strings.

## Desafios

| Arquivo | O que faz | Conceito principal |
|---|---|---|
| `desafio_1_calculadora_troco.py` | Lê o valor da compra e o valor pago e mostra o troco | `float()`, subtração, `:.2f` |
| `desafio_2_media_notas.py` | Lê três notas e mostra a média | média aritmética |
| `desafio_3_conversor_tempo.py` | Converte segundos em horas, minutos e segundos | `//` (divisão inteira) e `%` (resto) |
| `desafio_4_calculadora_desconto.py` | Lê o preço e o desconto em % e mostra o preço final | porcentagem |
| `desafio_5_par_ou_impar.py` | Diz se um número inteiro é par ou ímpar | `%` e `if/else` |
| `desafio_6_inversor_nome.py` | Escreve o nome de trás para frente | fatiamento `[::-1]` |

## Exemplos de execução

```
$ python desafio_1_calculadora_troco.py
Qual o valor da compra? R$37.5
Qual o valor pago? R$50
O troco é R$12.50

$ python desafio_3_conversor_tempo.py
Quantos segundos? 3725
1:2:5

$ python desafio_4_calculadora_desconto.py
Qual o preço do produto? R$200
Qual o desconto do produto em %? 15
O preço final é R$170.00

$ python desafio_6_inversor_nome.py
Digite um nome: Gustavo
ovatsuG
```

## Como executar

```bash
python desafio_1_calculadora_troco.py
```

Troque o nome do arquivo para rodar os outros. Requer Python 3.
