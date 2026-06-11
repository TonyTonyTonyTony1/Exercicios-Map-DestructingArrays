const numeros = [1, 2, 3, 4, 5];
const dobrados = numeros.map((n) => n * 2);

export default function Exercicio01() {
  return <p>{dobrados.join(", ")}</p>;
}