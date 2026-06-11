const itens = ["React", "JS", "HTML"];

const resultado = itens.map(
  (item, index) => `Índice [${index}] Valor [${item}]`
);

export default function Exercicio06() {
  return <p>{resultado.join(" | ")}</p>;
}