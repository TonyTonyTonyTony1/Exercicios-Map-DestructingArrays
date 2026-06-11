const numeros = [1, 2, 3, 4, 5];

const [primeiro, ...resto] = numeros;

export default function Exercicio08() {
  return (
    <p>
      Primeiro: {primeiro} | Restante: {resto.join(", ")}
    </p>
  );
}