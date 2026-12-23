export interface DataSource {
  write(data: string): string;
}

export class PlainDataSource implements DataSource {
  write(data: string): string {
    return data;
  }
}

export abstract class DataSourceDecorator implements DataSource {
  constructor(protected readonly wrappee: DataSource) {}

  write(data: string): string {
    return this.wrappee.write(data);
  }
}

export class TrimDecorator extends DataSourceDecorator {
  override write(data: string): string {
    return super.write(data.trim());
  }
}

export class TimestampDecorator extends DataSourceDecorator {
  constructor(
    wrappee: DataSource,
    private readonly now: () => string = () => "2026-01-01T00:00:00Z",
  ) {
    super(wrappee);
  }

  override write(data: string): string {
    return `[${this.now()}] ${super.write(data)}`;
  }
}

export class RedactSecretDecorator extends DataSourceDecorator {
  override write(data: string): string {
    return super.write(data.replace(/secret=\S+/g, "secret=***"));
  }
}
