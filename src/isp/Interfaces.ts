export interface Notificador {
  enviarNotificacao(mensagem: string): void;
}

export interface GeradorRelatorio {
  gerarRelatorio(): void;
}

export interface GerenciadorPedido {
  processarPedido(id: string): void;
}

export interface GerenciadorEntrega {
  agendarEntrega(id: string, endereco: string): void;
}
