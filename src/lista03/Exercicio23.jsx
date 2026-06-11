const usuarios = [
  { nome: "Ana", telefone: "9999-9999" },
  { nome: "Joao" },
];

export default function Exercicio23() {
  return (
    <div>
      {usuarios.map(({ nome, telefone = "Não informado" }, i) => (
        <p key={i}>
          {nome} - {telefone}
        </p>
      ))}
    </div>
  );
}