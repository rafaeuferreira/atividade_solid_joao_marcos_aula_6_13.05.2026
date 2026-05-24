export abstract class Produto {
  constructor(public nome: string, public precoBase: number) {}

  abstract obterPreco(): number;
}
