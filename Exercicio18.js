const produtos = [
  {
    nome: "Notebook",
    preco: 3000
  },
  {
    nome: "Mouse",
    preco: 100
  }
];

const resultado = produtos.map(
  produto => ({
    ...produto,
    preco:
      produto.preco * 0.9
  })
);

console.log(resultado);