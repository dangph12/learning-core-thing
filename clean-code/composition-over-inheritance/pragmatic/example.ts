// Pragmatic: compose hành vi quanh 1 interface mỏng
export interface Channel {
  send(to: string, msg: string): Promise<void>;
}

const email: Channel = {
  async send(to, msg) {
    console.log(`Email ${to}: ${msg}`);
  }
};

const withAudit = (ch: Channel): Channel => ({
  async send(to, msg) {
    await ch.send(to, msg);
    console.log(`Audit ${to}`);
  }
});

const withRetry = (ch: Channel, times = 3): Channel => ({
  async send(to, msg) {
    for (let i = 1; i <= times; i++) {
      try {
        return await ch.send(to, msg);
      } catch (e) {
        if (i === times) throw e;
      }
    }
  }
});

export const auditedRetryingEmail = withAudit(withRetry(email));
