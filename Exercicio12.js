const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 100 },
  { nome: "Teclado", preco: 250 }
];

const resultado = produtos.map(
  produto =>
    `O produto ${produto.nome} custa R$ ${produto.preco}`
);

console.log(resultado);