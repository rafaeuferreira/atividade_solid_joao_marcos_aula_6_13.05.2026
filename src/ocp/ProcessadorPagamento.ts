import { MetodoPagamento } from "./MetodoPagamento";

export class ProcessadorPagamento {
  processar(valor: number, metodo: MetodoPagamento): void {
    metodo.processar(valor);
  }
}
