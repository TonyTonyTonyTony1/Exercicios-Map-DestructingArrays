const empresa = {
  nome: "Tech",
  endereco: {
    cidade: "São Paulo",
  },
};

const {
  endereco: { cidade },
} = empresa;

export default function Exercicio12() {
  return <p>{cidade}</p>;
}