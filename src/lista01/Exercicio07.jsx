const objeto = {};

const { nome = "Desconhecido" } = objeto;

export default function Exercicio07() {
  return <p>{nome}</p>;
}