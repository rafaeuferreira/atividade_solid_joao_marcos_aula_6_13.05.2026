import { Pedido } from "./Pedido";

export class PedidoRepository {
  salvar(pedido: Pedido): void {
    console.log(`Pedido ${pedido.id} salvo com sucesso no banco de dados.`);
  }
}
