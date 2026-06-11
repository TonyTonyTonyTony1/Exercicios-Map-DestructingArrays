const matriz = [
  [1, 2],
  [3, 4],
];

const coluna1 = matriz.map((linha) => linha[0]);

export default function Exercicio22() {
  return <p>{coluna1.join(", ")}</p>;
}