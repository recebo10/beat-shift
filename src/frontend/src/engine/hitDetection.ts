import type { NoteHit } from "../types/game";

export const HIT_WINDOWS = {
  perfect: 50,
  good: 100,
  okay: 150,
} as const;

export const MISS_THRESHOLD = 200;

export function detectHit(
  noteTimeMs: number,
  currentTimeMs: number,
): NoteHit | null {
  const diff = Math.abs(currentTimeMs - noteTimeMs);

  if (diff <= HIT_WINDOWS.perfect) return "perfect";
  if (diff <= HIT_WINDOWS.good) return "good";
  if (diff <= HIT_WINDOWS.okay) return "okay";
  if (diff <= MISS_THRESHOLD) return "miss";
  return null;
}
