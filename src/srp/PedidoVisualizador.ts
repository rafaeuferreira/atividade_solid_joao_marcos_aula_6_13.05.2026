import { Pedido } from "./Pedido";

export class PedidoVisualizador {
  exibir(pedido: Pedido): void {
    console.log(`--- Informações do Pedido: ${pedido.id} ---`);
    for (const item of pedido.itens) {
      console.log(`- ${item.nome} | Qtd: ${item.quantidade} | Preço: R$ ${item.preco.toFixed(2)}`);
    }
    console.log(`Total: R$ ${pedido.calcularTotal().toFixed(2)}`);
    console.log("---------------------------------------");
  }
}
