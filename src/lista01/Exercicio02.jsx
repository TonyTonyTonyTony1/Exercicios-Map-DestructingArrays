const nomes = ["ana", "joao", "maria"];

const formatados = nomes.map(
  (nome) => nome.charAt(0).toUpperCase() + nome.slice(1)
);

export default function Exercicio02() {
  return <p>{formatados.join(", ")}</p>;
}