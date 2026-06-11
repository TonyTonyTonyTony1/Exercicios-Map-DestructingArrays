let a = 10;
let b = 20;

[a, b] = [b, a];

export default function Exercicio04() {
  return (
    <p>
      a: {a} | b: {b}
    </p>
  );
}