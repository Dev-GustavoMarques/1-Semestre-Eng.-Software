

 algoritmo "sistema_produtos"
 var
    nomes: vetor[1..5] de caractere
    precos: vetor[1..5] de real
    categorias: vetor[1..5] de caractere
    categorias_unicas: vetor[1..5] de caractere
    qtd_unicas, i, j: inteiro
    valor_filtro, aux_preco: real
    aux_texto: caractere
    achou: logico
    menor, maior, soma, media: real
 inicio

    // 1. CADASTRO
    para i de 1 ate 5 faca
       escreva("Nome: ")
       leia(nomes[i])
       escreva("Preço: ")
       leia(precos[i])
       escreva("Categoria: ")
       leia(categorias[i])
    fimpara

    // 2. FILTRAGEM (acima do valor)
    escreva("Valor para filtrar: ")
    leia(valor_filtro)
    para i de 1 ate 5 faca
       se precos[i] > valor_filtro entao
          escreval(nomes[i], " - ", precos[i])
       fimse
    fimpara

    // 3. ORDENAÇÃO CRESCENTE (bubble sort)
    para i de 1 ate 4 faca
       para j de 1 ate 5 - i faca
          se precos[j] > precos[j + 1] entao
             // troca o preço
             aux_preco <- precos[j]
             precos[j] <- precos[j + 1]
             precos[j + 1] <- aux_preco
             // troca o nome (para acompanhar o preço)
             aux_texto <- nomes[j]
             nomes[j] <- nomes[j + 1]
             nomes[j + 1] <- aux_texto
             // troca a categoria
             aux_texto <- categorias[j]
             categorias[j] <- categorias[j + 1]
             categorias[j + 1] <- aux_texto
          fimse
       fimpara
    fimpara
    escreval("Ordem crescente:")
    para i de 1 ate 5 faca
       escreval(nomes[i], " - ", precos[i])
    fimpara

    // ORDEM DECRESCENTE: mesmo bubble sort, trocando > por <
    // (ou apenas percorrer o vetor já ordenado de trás para frente)
    escreval("Ordem decrescente:")
    para i de 5 ate 1 passo -1 faca
       escreval(nomes[i], " - ", precos[i])
    fimpara

    // 4. CONJUNTO DE CATEGORIAS ÚNICAS (simulação manual)
    qtd_unicas <- 0
    para i de 1 ate 5 faca
       achou <- falso
       para j de 1 ate qtd_unicas faca
          se categorias_unicas[j] = categorias[i] entao
             achou <- verdadeiro
          fimse
       fimpara
       se achou = falso entao
          qtd_unicas <- qtd_unicas + 1
          categorias_unicas[qtd_unicas] <- categorias[i]
       fimse
    fimpara
    escreval("Categorias únicas:")
    para i de 1 ate qtd_unicas faca
       escreval(categorias_unicas[i])
    fimpara

    // 5. ESTATÍSTICAS (menor, maior, média)
    menor <- precos[1]
    maior <- precos[1]
    soma <- 0
    para i de 1 ate 5 faca
       se precos[i] < menor entao
          menor <- precos[i]
       fimse
       se precos[i] > maior entao
          maior <- precos[i]
       fimse
       soma <- soma + precos[i]
    fimpara
    media <- soma / 5
    escreval("Menor: ", menor)
    escreval("Maior: ", maior)
    escreval("Média: ", media)

 fimalgoritmo