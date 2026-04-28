export class Pizza {
  constructor(tamanho, borda, sabor) {
    this.tamanho = tamanho;
    this.borda = borda;
    this.sabor = sabor;
  }

  calcularPreco() {
    return (
      this.tamanho.getPreco() +
      this.borda.getPreco() +
      this.sabor.getPreco()
    );
  }

  descricao() {
    return `
🍕 Pizza ${this.tamanho.getDescricao()}
👉 Sabor: ${this.sabor.getDescricao()}
👉 Borda: ${this.borda.getDescricao()}
💰 Preço: R$ ${this.calcularPreco()}
`;
  }
}