const config = {
  tema: "escuro",
  idioma: "pt-BR",
  usuario: "Antonio",
};

const { usuario, ...resto } = config;

export default function Exercicio19() {
  return <pre>{JSON.stringify(resto, null, 2)}</pre>;
}