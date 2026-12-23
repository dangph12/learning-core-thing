import { pathToFileURL } from "node:url";

export class Target {
  request(): string {
    return "Target: The default target's behavior";
  }
}

export class Adaptee {
  specificRequest(): string {
    return ".eetpadA eht fo roivaheb laicepS";
  }
}

// "imposter" of Target
export class Adapter implements Target {
  private readonly adaptee: Adaptee;

  constructor(adaptee: Adaptee) {
    this.adaptee = adaptee;
  }

  request(): string {
    return this.adaptee.specificRequest().split("").reverse().join("");
  }
}

export function clientCode(target: Target): string {
  return target.request();
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const target = new Target();
  console.log(clientCode(target));

  const adaptee = new Adaptee();
  const adapter = new Adapter(adaptee);
  // can accept adapter here because adapter fulfills public method from Target (duck typing)
  console.log(clientCode(adapter));
}
