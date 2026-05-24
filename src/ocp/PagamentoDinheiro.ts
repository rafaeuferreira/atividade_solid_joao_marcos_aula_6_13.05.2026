import { MetodoPagamento } from "./MetodoPagamento";

export class PagamentoDinheiro implements MetodoPagamento {
  processar(valor: number): void {
    console.log(`Processando pagamento de R$ ${valor.toFixed(2)} via Dinheiro.`);
  }
}
