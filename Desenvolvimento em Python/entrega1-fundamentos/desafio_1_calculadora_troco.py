valor_compra = float(input("Qual o valor da compra? R$"))
valor_pago = float(input("Qual o valor pago? R$"))

troco = valor_pago - valor_compra

print(f'\nO troco é R${troco:.2f}')


