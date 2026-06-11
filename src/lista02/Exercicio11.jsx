function mostrarUsuario({ nome, email }) {
  return `${nome} - ${email}`;
}

export default function Exercicio11() {
  const usuario = { nome: "", email: "" };

  return <p>{mostrarUsuario(usuario)}</p>;
}