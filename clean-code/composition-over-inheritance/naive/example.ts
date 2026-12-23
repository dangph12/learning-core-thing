// Naive: kế thừa nhiều tầng -> bùng nổ tổ hợp class con
abstract class Notifier {
  abstract send(to: string, msg: string): Promise<void>;
}

abstract class RetryingNotifier extends Notifier {
  override async send(to: string, msg: string) {
    /* retry loop */ await this.sendRaw(to, msg);
  }
  abstract sendRaw(to: string, msg: string): Promise<void>;
}

export class AuditedRetryingEmail extends RetryingNotifier {
  async sendRaw(to: string, msg: string) {
    console.log(to, msg, 'audited');
  }
}
// Cần SMS + Audit (không Retry)? -> phải đẻ thêm class khác.
