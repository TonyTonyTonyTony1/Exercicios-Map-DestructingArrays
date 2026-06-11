const ids = [1, 2, 3];
const nomes = ["Ana", "Joao", "Maria"];

const usuarios = ids.map((id, i) => ({
  id,
  nome: nomes[i],
}));

export default function Exercicio16() {
  return (
    <div>
      {usuarios.map((u) => (
        <p key={u.id}>
          {u.id} - {u.nome}
        </p>
      ))}
    </div>
  );
}