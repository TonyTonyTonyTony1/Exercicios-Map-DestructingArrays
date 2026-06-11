const alunos = [
  { nome: "Ana", notas: [8, 9, 10] },
  { nome: "Joao", notas: [7, 6, 8] },
];

const medias = alunos.map(({ nome, notas }) => ({
  nome,
  media: notas.reduce((a, b) => a + b) / notas.length,
}));

export default function Exercicio18() {
  return (
    <div>
      {medias.map((a, i) => (
        <p key={i}>
          {a.nome} - {a.media}
        </p>
      ))}
    </div>
  );
}