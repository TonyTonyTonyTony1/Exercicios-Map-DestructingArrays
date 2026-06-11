const usuario = {
  nome: "Antonio",
  idade: 25,
};

const { nome: nomeUsuario } = usuario;

export default function Exercicio09() {
  return <p>{nomeUsuario}</p>;
}