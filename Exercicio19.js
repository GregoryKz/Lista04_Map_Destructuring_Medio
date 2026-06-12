const api = [
  {
    id: 1,
    nome: "Ana",
    idade: 20,
    cidade: "SP"
  },
  {
    id: 2,
    nome: "Carlos",
    idade: 30,
    cidade: "RJ"
  }
];

const resultado = api.map(
  ({ id, nome }) => ({
    id,
    nome
  })
);

console.log(resultado);