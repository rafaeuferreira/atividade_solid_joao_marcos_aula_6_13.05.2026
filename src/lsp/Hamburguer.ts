import { Produto } from "./Produto";

export class Hamburguer extends Produto {
  constructor(nome: string, precoBase: number, public duplo: boolean) {
    super(nome, precoBase);
  }

  obterPreco(): number {
    return this.duplo ? this.precoBase + 8 : this.precoBase;
  }
}
