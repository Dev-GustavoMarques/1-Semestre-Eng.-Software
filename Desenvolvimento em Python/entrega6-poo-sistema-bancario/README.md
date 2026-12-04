# Entrega 6 — Programação Orientada a Objetos (Sistema Bancário)

Sistema bancário em Python com quatro classes: `Cliente`, a classe abstrata `Conta` e suas
filhas `ContaCorrente` e `ContaPoupanca`. O programa cria 5 clientes e 6 contas, faz o
fechamento do mês de todas e testa várias entradas inválidas.

## Diagrama de classes

```mermaid
classDiagram
    class Cliente {
        -nome
        -email
        +__str__()
        +__repr__()
    }
    class Conta {
        <<abstract>>
        -numero
        -saldo
        +depositar(valor)
        +sacar(valor)
        +fechar_mes()*
        +__str__()
        +__eq__()
        +__lt__()
    }
    class ContaCorrente {
        +tarifa
        +fechar_mes()
    }
    class ContaPoupanca {
        -taxa_rendimento
        +fechar_mes()
    }
    Conta <|-- ContaCorrente
    Conta <|-- ContaPoupanca
    Conta o-- Cliente
```

## Decisões de modelagem

- **Herança (`Conta` → `ContaCorrente`, `ContaPoupanca`)**: uma conta corrente "é uma" conta,
  então `depositar` e `sacar` ficam escritos uma vez só.
- **`Conta` abstrata**: não existe conta genérica no banco, e o método abstrato `fechar_mes()`
  obriga cada filha a implementá-lo. A corrente cobra tarifa e a poupança credita rendimento
  (polimorfismo).
- **Composição (`Conta` tem um `Cliente`)**: a conta "tem um" cliente, mas não é um cliente.
- **Validação nos `@property` com setter**: nenhum objeto inválido chega a existir. O saldo não
  pode ser negativo, o e-mail precisa seguir um formato válido (regex), o nome não pode ser
  vazio e a taxa de rendimento fica entre 0 e 1.
- **Métodos especiais**: `__str__` em todas as classes e `__repr__`, `__eq__` e `__lt__` em
  `Conta`, o que permite comparar contas e ordená-las por saldo com `sorted()`.

Depósitos e saques com valor inválido ou saldo insuficiente geram `ValueError`, tratado com
`try/except` na demonstração.

## Exemplo de uso

```python
cliente = Cliente("Ana Souza", "ana@email.com")
conta = ContaCorrente(1001, cliente, 1000)
conta.fechar_mes()
print(conta)  # [Corrente] Conta 1001 | Ana Souza | Saldo: R$ 985.00
```

## Saída da demonstração (trecho)

```
=== Fechamento do mês (polimorfismo) ===
  Conta corrente 1001: tarifa de R$ 15.00 cobrada.
  Poupança 1002: rendimento de R$ 25.00 creditado.
  Conta corrente 1005: saldo insuficiente para a tarifa.

=== Testes de entradas inválidas ===
Erro ao sacar: Saldo insuficiente para o saque.
Erro ao criar cliente: E-mail inválido: 'email_invalido'
Erro ao instanciar classe abstrata: Can't instantiate abstract class Conta without an implementation for abstract method 'fechar_mes'
```

## Como executar

```bash
python sistema_bancario.py
```
