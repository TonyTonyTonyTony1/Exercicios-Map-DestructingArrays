const pessoas = [
  { nome: "Ana", idade: 20 },
  { nome: "Joao", idade: 30 },
];

export default function Exercicio21() {
  return (
    <div>
      {pessoas.map(({ nome: n, idade: i }) => (
        <p>{n} - {i}</p>
      ))}
    </div>
  );
}