export class FeatureFlagRegistry {
  private static readonly instance = new FeatureFlagRegistry();
  private readonly flags = new Map<string, boolean>([
    ["new-checkout", true],
    ["beta-reports", false],
  ]);

  private constructor() {}

  static getInstance(): FeatureFlagRegistry {
    return this.instance;
  }

  register(name: string, enabled: boolean): void {
    if (!name.trim()) {
      throw new Error("Flag name cannot be empty");
    }
    if (this.flags.has(name)) {
      throw new Error(`Flag "${name}" is already registered`);
    }

    this.flags.set(name, enabled);
  }

  isEnabled(name: string): boolean {
    if (!this.flags.has(name)) {
      throw new Error(`Flag "${name}" is not registered`);
    }

    return this.flags.get(name) === true;
  }
}
