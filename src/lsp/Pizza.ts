import { Produto } from "./Produto";

export class Pizza extends Produto {
  constructor(nome: string, precoBase: number, public tamanho: "P" | "M" | "G") {
    super(nome, precoBase);
  }

  obterPreco(): number {
    if (this.tamanho === "G") {
      return this.precoBase + 10;
    }
    if (this.tamanho === "M") {
      return this.precoBase + 5;
    }
    return this.precoBase;
  }
}
