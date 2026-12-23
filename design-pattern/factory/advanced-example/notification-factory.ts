export interface Notification {
  readonly channel: "email" | "sms";
  send(message: string): string;
}

export class EmailNotification implements Notification {
  readonly channel = "email";

  send(message: string): string {
    return `[EMAIL] ${message}`;
  }
}

export class SmsNotification implements Notification {
  readonly channel = "sms";

  send(message: string): string {
    return `[SMS] ${message}`;
  }
}

export abstract class NotificationCreator {
  abstract createNotification(): Notification;

  notify(message: string): string {
    if (!message.trim()) {
      throw new Error("Notification message cannot be empty");
    }

    const notification = this.createNotification();
    return notification.send(message.trim());
  }
}

export class EmailNotificationCreator extends NotificationCreator {
  createNotification(): Notification {
    return new EmailNotification();
  }
}

export class SmsNotificationCreator extends NotificationCreator {
  createNotification(): Notification {
    return new SmsNotification();
  }
}
