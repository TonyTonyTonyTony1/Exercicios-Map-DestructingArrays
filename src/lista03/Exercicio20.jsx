const produtos = [
  { nome: "Mouse", preco: 50, qtd: 2 },
  { nome: "Teclado", preco: 100, qtd: 1 },
];

const estoque = produtos.map((p) => ({
  ...p,
  total: p.preco * p.qtd,
}));

export default function Exercicio20() {
  return (
    <div>
      {estoque.map((p, i) => (
        <p key={i}>
          {p.nome} - R$ {p.total}
        </p>
      ))}
    </div>
  );
}