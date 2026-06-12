const numeros = [
  10,
  20,
  30
];

const resultado = numeros.map(
  (
    numero,
    indice,
    array
  ) => {

    const total =
      array.reduce(
        (soma,n) => soma + n,
        0
      );

    return (
      numero / total
    ) * 100;

  }
);

console.log(resultado);