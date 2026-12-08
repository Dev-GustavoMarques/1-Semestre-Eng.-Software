// Formata um número como moeda brasileira (ex.: 10 -> R$ 10,00).
export const formatarReal = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
