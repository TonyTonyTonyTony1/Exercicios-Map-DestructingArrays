const links = [
  { texto: "Google", url: "https://www.google.com/" },
  { texto: "GitHub", url: "https://github.com/TonyTonyTonyTony1" },
];

const resultado = links.map(
  (l) => `<a href="${l.url}">${l.texto}</a>`
);

export default function Exercicio15() {
  return <p>{resultado.join(" | ")}</p>;
}