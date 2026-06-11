const usuario = {
  nome: "Antonio",
  idade: 25,
};

const chave = "idade";

const valor = usuario[chave];

export default function Exercicio17() {
  return <p>{valor}</p>;
}