class Usuario {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
}

class Relatorio {
  gerar(lista) {
    return lista.map(({ nome, idade }) => `${nome} - ${idade} anos`);
  }
}

export default function Exercicio24() {
  const usuarios = [
    new Usuario("Ana", 20),
    new Usuario("Joao", 30),
  ];

  const relatorio = new Relatorio().gerar(usuarios);

  return (
    <div>
      {relatorio.map((r, i) => (
        <p key={i}>{r}</p>
      ))}
    </div>
  );
}