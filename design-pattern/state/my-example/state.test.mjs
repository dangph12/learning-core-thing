import assert from "node:assert/strict";
import test from "node:test";
import {
  Player,
  PlayerPlayingState,
  PlayerReadyState,
  PlayerStopState,
} from "./state.ts";

test("player transitions Ready -> Playing -> Stop -> Playing", () => {
  const player = new Player();
  player.playlist = ["Track 1", "Track 2", "Track 3"];

  assert.ok(player.state instanceof PlayerReadyState);

  player.state.onPlay(player);
  assert.ok(player.state instanceof PlayerPlayingState);

  player.state.onNext(player);
  assert.equal(player.currentTrackIndex, 1);

  player.state.onStop(player);
  assert.ok(player.state instanceof PlayerStopState);

  player.state.onNext(player);
  assert.ok(player.state instanceof PlayerPlayingState);
  assert.equal(player.currentTrackIndex, 2);

  player.state.onPrev(player);
  assert.equal(player.currentTrackIndex, 1);
});

test("nextTrack and prevTrack wrap around and ignore empty playlists", () => {
  const player = new Player();
  player.nextTrack();
  player.prevTrack();
  assert.equal(player.currentTrackIndex, 0);

  player.playlist = ["A", "B"];
  player.prevTrack();
  assert.equal(player.currentTrackIndex, 1);
  player.nextTrack();
  assert.equal(player.currentTrackIndex, 0);
});
