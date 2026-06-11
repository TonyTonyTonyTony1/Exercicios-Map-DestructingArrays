const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 100 },
];

const resultado = produtos.map(
  (p) => `${p.nome} custa R$ ${p.preco}`
);

export default function Exercicio10() {
  return <p>{resultado.join(" | ")}</p>;
}