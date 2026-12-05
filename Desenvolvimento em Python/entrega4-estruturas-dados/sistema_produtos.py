
def pegar_preco(produto):
    # usada na ordenação: devolve o preço (posição 1 da lista do produto)
    return produto[1]

# 1. CADASTRO DE PRODUTOS (input + append)

produtos = []

quantidade = int(input("Quantos produtos deseja cadastrar? "))

for i in range(quantidade):
    print(f"\n--- Produto {i + 1} ---")
    nome = input("Nome: ")
    preco = float(input("Preço: "))
    categoria = input("Categoria: ")

    produto = [nome, preco, categoria]
    produtos.append(produto)


# 2. FILTRAGEM POR PREÇO

valor_filtro = float(input("\nInforme um valor para filtrar: "))

produtos_acima = []
produtos_abaixo = []

for produto in produtos:
    if produto[1] > valor_filtro:
        produtos_acima.append(produto)
    elif produto[1] < valor_filtro:
        produtos_abaixo.append(produto)


# 3. ORDENAÇÃO


produtos_crescente = produtos.copy()
produtos_crescente.sort(key=pegar_preco)

produtos_decrescente = sorted(produtos, key=pegar_preco, reverse=True)


# 4. CONJUNTO DE CATEGORIAS ÚNICAS

lista_categorias = []
for produto in produtos:
    lista_categorias.append(produto[2])

categorias_unicas = set(lista_categorias)


# 5. TUPLA DE ESTATÍSTICAS (menor, maior, média)

lista_precos = []
for produto in produtos:
    lista_precos.append(produto[1])

estatisticas = (min(lista_precos), max(lista_precos), sum(lista_precos) / len(lista_precos))


# 6. RELATÓRIO FINAL (f-strings)

print("\n" + "=" * 40)
print("RELATÓRIO FINAL")
print("=" * 40)

print("\nProdutos cadastrados:")
for produto in produtos:
    print(f"- {produto[0]} | R$ {produto[1]:.2f} | {produto[2]}")

print(f"\nProdutos acima de R$ {valor_filtro:.2f}:")
if len(produtos_acima) == 0:
    print("Nenhum produto encontrado.")
for produto in produtos_acima:
    print(f"- {produto[0]} | R$ {produto[1]:.2f}")

print(f"\nProdutos abaixo de R$ {valor_filtro:.2f}:")
if len(produtos_abaixo) == 0:
    print("Nenhum produto encontrado.")
for produto in produtos_abaixo:
    print(f"- {produto[0]} | R$ {produto[1]:.2f}")

print("\nPreço crescente:")
for produto in produtos_crescente:
    print(f"- {produto[0]} | R$ {produto[1]:.2f}")

print("\nPreço decrescente:")
for produto in produtos_decrescente:
    print(f"- {produto[0]} | R$ {produto[1]:.2f}")

print(f"\nCategorias únicas: {categorias_unicas}")

print("\nEstatísticas:")
print(f"Menor preço: R$ {estatisticas[0]:.2f}")
print(f"Maior preço: R$ {estatisticas[1]:.2f}")
print(f"Média dos preços: R$ {estatisticas[2]:.2f}")
