# Entrega 3 — Modularização

Funções reaproveitáveis separadas em módulos e importadas por um script principal.

## Arquivos

- `calculadora.py` — módulo com `somar`, `subtrair`, `multiplicar` e `dividir` (esta última
  devolve uma mensagem em vez de falhar quando o divisor é zero).
- `utilidades.py` — módulo com as demais funções (tabela abaixo).
- `main.py` — importa os dois módulos (`import calculadora`, `import utilidades`) e chama cada
  função, imprimindo o resultado.
- `explicacao_das_defs.por` — as mesmas funções escritas em Portugol, com um comentário
  explicando o que cada uma recebe e devolve.

## Funções de `utilidades.py`

| Função | O que faz | Recurso de Python |
|---|---|---|
| `conversor_temperatura(celsius)` | Converte Celsius em Fahrenheit | retorno formatado |
| `validador_de_senhas(senha)` | Retorna `True` se a senha tem 8 ou mais caracteres | `len()` |
| `caixa(*itens)` | Soma, média e item mais caro de qualquer quantidade de preços | `*args` |
| `ficha_do_aluno(**dados)` | Monta um dicionário com os dados informados por nome | `**kwargs` |
| `lista_segura(item)` | Adiciona um item à lista e devolve também a cópia original, sem alterá-la | `list.copy()` |

Todas as funções têm *docstring*.

## Exemplo de saída

```
Função soma
30

Dividir por 0
Não é possivel dividir por 0.

Função conversor de temperatura
212.0°F

Função caixa
O preço total é 60, a média é 20.0 e o item mais caro é 30

Função lista_segura
(['Abacaxi', 'abobora', 'Feijão'], ['Abacaxi', 'abobora'])
```

## Como executar

```bash
python main.py
```

Rode dentro desta pasta, para que o Python encontre `calculadora.py` e `utilidades.py`.
