import { DispositivoNotificacao } from "./DispositivoNotificacao";

export class NotificacaoWhatsApp implements DispositivoNotificacao {
  enviar(mensagem: string): void {
    console.log(`Enviando WhatsApp: ${mensagem}`);
  }
}
