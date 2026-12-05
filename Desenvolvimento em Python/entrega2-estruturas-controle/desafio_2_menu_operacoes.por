algoritmo "menu_operacoes"
var
   numero1, numero2, resultado: real
   operacao: caractere
inicio
   escreva("Digite o primeiro numero: ")
   leia(numero1)
   escreva("Digite o segundo numero: ")
   leia(numero2)
   escreva("\nEscolha uma operacao. + - / *\n")
   leia(operacao)

   escolha(operacao)
      caso "+"
         resultado <- numero1 + numero2
         escreva("\nO resultado e ", resultado)
      caso "-"
         resultado <- numero1 - numero2
         escreva("\nO resultado e ", resultado)
      caso "/"
         se (numero2 == 0) entao
            escreva("\nNao e possivel dividir por zero.")
         senao
            resultado <- numero1 / numero2
            escreva("\nO resultado e ", resultado)
         fimse
      caso "*"
         resultado <- numero1 * numero2
         escreva("\nO resultado e ", resultado)
      outrocaso
         escreva("\nOperacao invalida. Use + - / *")
   fimescolha
fimalgoritmo
