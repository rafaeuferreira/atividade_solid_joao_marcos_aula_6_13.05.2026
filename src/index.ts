import { Pedido } from "./srp/Pedido";
import { PedidoRepository } from "./srp/PedidoRepository";
import { PedidoVisualizador } from "./srp/PedidoVisualizador";

import { ProcessadorPagamento } from "./ocp/ProcessadorPagamento";
import { PagamentoCartao } from "./ocp/PagamentoCartao";
import { PagamentoPix } from "./ocp/PagamentoPix";
import { PagamentoDinheiro } from "./ocp/PagamentoDinheiro";

import { Produto } from "./lsp/Produto";
import { Pizza } from "./lsp/Pizza";
import { Hamburguer } from "./lsp/Hamburguer";
import { Bebida } from "./lsp/Bebida";

import { ServicoPedido, ServicoNotificacao, ServicoEntrega, ServicoRelatorio } from "./isp/Servicos";

import { SistemaNotificacao } from "./dip/SistemaNotificacao";
import { NotificacaoEmail } from "./dip/NotificacaoEmail";
import { NotificacaoSMS } from "./dip/NotificacaoSMS";
import { NotificacaoWhatsApp } from "./dip/NotificacaoWhatsApp";

console.log("=== SRP ===");
const pedido = new Pedido("123");
pedido.adicionarItem("Pizza Marguerita", 45.0, 1);
pedido.adicionarItem("Refrigerante", 8.0, 2);

const repo = new PedidoRepository();
repo.salvar(pedido);

const visualizador = new PedidoVisualizador();
visualizador.exibir(pedido);

console.log("\n=== OCP ===");
const processador = new ProcessadorPagamento();
const total = pedido.calcularTotal();
processador.processar(total, new PagamentoCartao());
processador.processar(total, new PagamentoPix());
processador.processar(total, new PagamentoDinheiro());

console.log("\n=== LSP ===");
const produtos: Produto[] = [
  new Pizza("Calabresa", 40.0, "G"),
  new Hamburguer("Cheddar Duplo", 25.0, true),
  new Bebida("Suco Natural", 10.0, true)
];
produtos.forEach(p => {
  console.log(`Produto: ${p.nome} | Preço: R$ ${p.obterPreco().toFixed(2)}`);
});

console.log("\n=== ISP ===");
const srvPedido = new ServicoPedido();
const srvNotificacao = new ServicoNotificacao();
const srvEntrega = new ServicoEntrega();
const srvRelatorio = new ServicoRelatorio();
srvPedido.processarPedido("123");
srvNotificacao.enviarNotificacao("Pedido 123 pronto!");
srvEntrega.agendarEntrega("123", "Rua das Flores, 123");
srvRelatorio.gerarRelatorio();

console.log("\n=== DIP ===");
const sistemaEmail = new SistemaNotificacao(new NotificacaoEmail());
sistemaEmail.enviarNotificacao("Seu pedido foi confirmado!");
const sistemaSMS = new SistemaNotificacao(new NotificacaoSMS());
sistemaSMS.enviarNotificacao("Seu pedido saiu para entrega!");
const sistemaWhatsApp = new SistemaNotificacao(new NotificacaoWhatsApp());
sistemaWhatsApp.enviarNotificacao("Seu pedido foi entregue!");
