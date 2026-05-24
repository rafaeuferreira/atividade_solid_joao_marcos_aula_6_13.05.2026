import { DispositivoNotificacao } from "./DispositivoNotificacao";

export class SistemaNotificacao {
  constructor(private dispositivo: DispositivoNotificacao) {}

  enviarNotificacao(mensagem: string): void {
    this.dispositivo.enviar(mensagem);
  }
}
