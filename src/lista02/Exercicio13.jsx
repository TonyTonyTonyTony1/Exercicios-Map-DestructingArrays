const produtos = [
  { nome: "Mouse", preco: 100 },
  { nome: "Teclado", preco: 200 },
];

const comDesconto = produtos.map((p) => ({
  ...p,
  preco: p.preco * 0.9,
}));

export default function Exercicio13() {
  return (
    <div>
      {comDesconto.map((p, i) => (
        <p key={i}>
          {p.nome} - R$ {p.preco}
        </p>
      ))}
    </div>
  );
}