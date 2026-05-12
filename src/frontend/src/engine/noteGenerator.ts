import type { Note, NoteDirection } from "../types/game";

const DIRECTIONS: NoteDirection[] = ["left", "down", "up", "right"];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

export function generateNotes(
  bpm: number,
  duration: number,
  seed: number,
): Note[] {
  const rand = seededRandom(seed);
  const notes: Note[] = [];
  const beatsPerSecond = bpm / 60;
  const totalBeats = beatsPerSecond * duration;

  // Notes every 0.5–1 beat, targeting ~40-80 notes
  const noteIntervalBeats = 0.5 + rand() * 0.5;
  const laneCooldowns = [0, 0, 0, 0];

  let beat = 1;
  let idx = 0;

  while (beat < totalBeats - 1) {
    // Pick a lane that isn't on cooldown (min gap of 1 beat per lane)
    const availableLanes = laneCooldowns
      .map((cd, i) => ({ lane: i, cd }))
      .filter(({ cd }) => cd <= beat);

    if (availableLanes.length === 0) {
      beat += 0.5;
      continue;
    }

    const chosen = availableLanes[Math.floor(rand() * availableLanes.length)];
    const lane = chosen.lane;
    const direction = DIRECTIONS[lane];
    const timeMs = (beat / beatsPerSecond) * 1000;

    notes.push({
      id: `note-${idx}`,
      direction,
      beat,
      timeMs,
      lane,
    });

    laneCooldowns[lane] = beat + 1 + rand() * 0.5;
    beat += noteIntervalBeats * (0.75 + rand() * 0.5);
    idx++;
  }

  return notes;
}
