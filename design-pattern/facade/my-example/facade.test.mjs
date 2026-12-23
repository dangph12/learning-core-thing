import assert from "node:assert/strict";
import test from "node:test";
import { Projector, Speaker, Theater } from "./facade.ts";

test("theater facade coordinates projector and speaker to play a movie", () => {
  const projector = new Projector();
  const speaker = new Speaker();
  const theater = new Theater(projector, speaker);

  const output = theater.playMovie();

  assert.equal(
    output,
    "=== Init device ===\n" +
      "Turn on projector\n" +
      "Turn on speaker\n" +
      "=== Play movie ===\n" +
      "Playing movie\n" +
      "Set speaker volume to 50\n",
  );
  assert.equal(speaker.level, 50);
});
