import { Notificador, GeradorRelatorio, GerenciadorPedido, GerenciadorEntrega } from "./Interfaces";

export class ServicoPedido implements GerenciadorPedido {
  processarPedido(id: string): void {
    console.log(`Processando pedido ${id} no gerenciador de pedidos.`);
  }
}

export class ServicoNotificacao implements Notificador {
  enviarNotificacao(mensagem: string): void {
    console.log(`Enviando notificação: ${mensagem}`);
  }
}

export class ServicoEntrega implements GerenciadorEntrega {
  agendarEntrega(id: string, endereco: string): void {
    console.log(`Agendando entrega do pedido ${id} para o endereço: ${endereco}`);
  }
}

export class ServicoRelatorio implements GeradorRelatorio {
  gerarRelatorio(): void {
    console.log("Gerando relatório de vendas do delivery...");
  }
}
