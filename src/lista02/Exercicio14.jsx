const usuariosAPI = [
  { id: 1, nome: "Antonio", senha: "123" },
  { id: 2, nome: "Maria", senha: "456" },
];

const limpos = usuariosAPI.map(({ id, nome }) => ({
  id,
  nome,
}));

export default function Exercicio14() {
  return (
    <div>
      {limpos.map((u) => (
        <p key={u.id}>
          {u.id} - {u.nome}
        </p>
      ))}
    </div>
  );
}