export class ConfigStore {
  private static instance: ConfigStore | undefined;
  private readonly values = new Map<string, string>();

  private constructor() {}

  static getInstance(): ConfigStore {
    this.instance ??= new ConfigStore();
    return this.instance;
  }

  set(key: string, value: string): void {
    this.values.set(key, value);
  }

  get(key: string): string | undefined {
    return this.values.get(key);
  }
}
