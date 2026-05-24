import { Produto } from "./Produto";

export class Bebida extends Produto {
  constructor(nome: string, precoBase: number, public gelada: boolean) {
    super(nome, precoBase);
  }

  obterPreco(): number {
    return this.precoBase;
  }
}
