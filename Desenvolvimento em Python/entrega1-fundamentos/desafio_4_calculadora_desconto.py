preço = float(input('Qual o preço do produto? R$'))
desconto = float(input('Qual o desconto do produto em %? '))

valor_descontado = preço * (desconto / 100)
preço_final = preço - valor_descontado

print(f'O preço final é R${preço_final:.2f}')

