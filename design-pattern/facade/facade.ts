class Projector {
  turnOn(): string {
    return "Turn on projector\n"
  }

  play(): string {
    return "Playing movie\n"
  }
}

class Speaker {
  level: number = 0;

  turnOn(): string {
    return "Turn on speaker\n"
  }

  setVolume(level: number): string {
    this.level = level
    return `Set speaker volume to ${level}\n`
  }
}

class Theater {
  private projector: Projector;
  private speaker: Speaker;

  constructor(projector: Projector, speaker: Speaker) {
    this.projector = projector;
    this.speaker = speaker
  }

  playMovie(): string {
    let result = "=== Init device ===\n"
    result += this.projector.turnOn()
    result += this.speaker.turnOn()
    result += "=== Play movie ===\n"
    result += this.projector.play()
    result += this.speaker.setVolume(50)
    return result
  }
}

const projector = new Projector()
const speaker = new Speaker()
const theater = new Theater(projector, speaker)

console.log(theater.playMovie())
