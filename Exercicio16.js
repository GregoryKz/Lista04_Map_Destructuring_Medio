const idades = [
  12,
  18,
  25,
  15
];

const resultado = idades.map(
  idade =>
    idade < 18
      ? "Menor"
      : "Maior"
);

console.log(resultado);