export interface ItemPedido {
  nome: string;
  preco: number;
  quantidade: number;
}

export class Pedido {
  public id: string;
  public itens: ItemPedido[] = [];

  constructor(id: string) {
    this.id = id;
  }

  adicionarItem(nome: string, preco: number, quantidade: number): void {
    this.itens.push({ nome, preco, quantidade });
  }

  calcularTotal(): number {
    return this.itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
  }
}
