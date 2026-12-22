class Target {
  request(): string {
    return "Target: The default target's behavior";
  }
}

class Adaptee {
  specificRequest(): string {
    return ".eetpadA eht fo roivaheb laicepS"
  }
}

// "imposter" of Target
class Adapter implements Target {
  private adaptee: Adaptee

  constructor(adaptee: Adaptee) {
    this.adaptee = adaptee
  }

  request(): string {
    return this.adaptee.specificRequest().split("").reverse().join("")
  }
}

function clientCode(target: Target) {
  console.log(target.request())
}

const target = new Target()
clientCode(target)

const adaptee = new Adaptee()
const adapter = new Adapter(adaptee)
// can accept adapter here because adapter fulfill public method from Target (duck typing)
clientCode(adapter)
