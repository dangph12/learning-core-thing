import * as readline from "readline";
import { pathToFileURL } from "node:url";

export abstract class State {
  public abstract onPlay: (player: Player) => void;
  public abstract onStop: (player: Player) => void;
  public abstract onNext: (player: Player) => void;
  public abstract onPrev: (player: Player) => void;
}

export class Player {
  state: State = new PlayerReadyState();
  playlist: string[] = [];
  currentTrackIndex = 0;

  public setState(state: State) {
    this.state = state;
  }

  public nextTrack() {
    if (this.playlist.length === 0) return;
    this.currentTrackIndex =
      (this.currentTrackIndex + 1) % this.playlist.length;
    console.log("Next track:", this.playlist[this.currentTrackIndex]);
  }

  public prevTrack() {
    if (this.playlist.length === 0) return;
    this.currentTrackIndex =
      (this.currentTrackIndex - 1 + this.playlist.length) %
      this.playlist.length;
    console.log("Previous track:", this.playlist[this.currentTrackIndex]);
  }
}

export class PlayerReadyState extends State {
  public onPlay = (player: Player) => {
    console.log("Starting playback", player.playlist[player.currentTrackIndex]);
    player.setState(new PlayerPlayingState());
  };

  public onStop = (player: Player) => {
    console.log("Stopping playback");
    player.setState(new PlayerStopState());
  };
  public onNext = (player: Player) => {
    player.nextTrack();
  };
  public onPrev = (player: Player) => {
    player.prevTrack();
  };
}

export class PlayerStopState extends State {
  public onPlay = (player: Player) => {
    console.log("Resuming playback", player.playlist[player.currentTrackIndex]);
    player.setState(new PlayerPlayingState());
  };

  public onStop = (_player: Player) => {
    console.log("Already stopped playback");
  };
  public onNext = (player: Player) => {
    player.setState(new PlayerPlayingState());
    player.state.onNext(player);
  };
  public onPrev = (player: Player) => {
    player.setState(new PlayerPlayingState());
    player.state.onPrev(player);
  };
}

export class PlayerPlayingState extends State {
  public onPlay = (player: Player) => {
    console.log(
      "Already playing track:",
      player.playlist[player.currentTrackIndex],
    );
  };

  public onStop = (player: Player) => {
    console.log("Stopping playback");
    player.setState(new PlayerStopState());
  };
  public onNext = (player: Player) => {
    player.nextTrack();
  };
  public onPrev = (player: Player) => {
    player.prevTrack();
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const player = new Player();
  player.playlist = ["Track 1", "Track 2", "Track 3"];
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const showMenu = () => {
    console.log("\n--- Music Player ---");
    console.log("1. Play");
    console.log("2. Stop");
    console.log("3. Next");
    console.log("4. Previous");
    console.log("5. Exit");
    console.log("Current track:", player.playlist[player.currentTrackIndex]);
  };

  const handleInput = () => {
    rl.question("Enter your choice: ", (input) => {
      switch (input.trim()) {
        case "1":
          player.state.onPlay(player);
          break;
        case "2":
          player.state.onStop(player);
          break;
        case "3":
          player.state.onNext(player);
          break;
        case "4":
          player.state.onPrev(player);
          break;
        case "5":
          console.log("Goodbye!");
          rl.close();
          return;
        default:
          console.log("Invalid choice. Please try again.");
      }
      setTimeout(handleInput, 100);
    });
  };
  showMenu();
  handleInput();
}
