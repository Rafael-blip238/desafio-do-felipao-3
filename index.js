class Heroi {

  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase();
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "guerreiro":
        ataque = "uma espada";
        break;

      case "mago":
        ataque = "magia";
        break;

      case "monge":
        ataque = "artes marciais";
        break;

      case "ninja":
        ataque = "shuriken";
        break;

  
    }

    console.log(`o ${this.tipo} ${this.nome} de ${this.idade} anos atacou usando ${ataque}`);
  }
}

const heroi = new Heroi("rafael", 36, "guerreiro");

heroi.atacar();