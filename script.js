class hero {
  constructor(nome, idade, classe) {
    this.nome = nome;
    this.idade = idade;
    this.classe = classe;
  }

  atacar() {
    let arma = '';

    switch (this.classe) {
      case 'mago':
        arma = 'magia';
        break;
      case 'guerreiro':
        arma = 'espada';
        break;
      case 'monge':
        arma = 'artes marciais';
        break;
      case 'ninja':
        arma = 'shuriken';
        break;
      default:
        arma = 'punhos';
    }
    console.log(`O ${this.classe} atacou usando ${arma}`);
  }
}

let ninja = new hero('Sales', 29, 'ninja');
ninja.atacar();
