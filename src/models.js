class Prato {
  constructor(nome, preco, ingredientes = []) {
    this.nome = nome;
    this.preco = preco;
    this.ingredientes = ingredientes;
  }

  descricao() {
    return `${this.nome} — ingredientes: ${this.ingredientes.join(', ')}`;
  }
}

module.exports = { Prato };
