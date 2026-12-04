segundos_totais = int(input('Quantos segundos? '))

horas = segundos_totais // 3600
minutos = (segundos_totais % 3600) // 60
segundos = (segundos_totais % 3600) % 60

print(f'\n{horas}:{minutos}:{segundos}')




