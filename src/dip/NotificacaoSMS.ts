import { DispositivoNotificacao } from "./DispositivoNotificacao";

export class NotificacaoSMS implements DispositivoNotificacao {
  enviar(mensagem: string): void {
    console.log(`Enviando SMS: ${mensagem}`);
  }
}
