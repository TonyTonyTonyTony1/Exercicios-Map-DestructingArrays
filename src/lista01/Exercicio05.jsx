const pessoa = {
  nome: "Antonio",
  idade: 25,
};

const { nome } = pessoa;

export default function Exercicio05() {
  return <p>{nome}</p>;
}