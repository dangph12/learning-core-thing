import { pathToFileURL } from 'node:url';

export class ConfigStore {
  private static instance: ConfigStore | undefined;
  private readonly values = new Map<string, string>();

  private constructor() {}

  static getInstance(): ConfigStore {
    if (!this.instance) {
      this.instance = new ConfigStore();
    }
    return this.instance;
  }

  set(key: string, value: string): void {
    this.values.set(key, value);
  }

  get(key: string): string | undefined {
    return this.values.get(key);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const config = ConfigStore.getInstance();
  config.set('theme', 'dark');
  console.log(
    `Theme from another caller: ${ConfigStore.getInstance().get('theme')}`
  );
}
