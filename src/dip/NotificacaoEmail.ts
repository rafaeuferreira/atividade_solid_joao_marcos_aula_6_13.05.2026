import { DispositivoNotificacao } from "./DispositivoNotificacao";

export class NotificacaoEmail implements DispositivoNotificacao {
  enviar(mensagem: string): void {
    console.log(`Enviando E-mail: ${mensagem}`);
  }
}
