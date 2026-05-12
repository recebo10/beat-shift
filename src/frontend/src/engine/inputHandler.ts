import type { NoteDirection } from "../types/game";

// Combined map used by the legacy single-player API (WASD + arrows)
const KEY_MAP: Record<string, NoteDirection> = {
  ArrowLeft: "left",
  a: "left",
  A: "left",
  ArrowDown: "down",
  s: "down",
  S: "down",
  ArrowUp: "up",
  w: "up",
  W: "up",
  ArrowRight: "right",
  d: "right",
  D: "right",
};

// P1 — WASD only (W=up, A=left, S=down, D=right)
const P1_KEY_MAP: Record<string, NoteDirection> = {
  a: "left",
  A: "left",
  s: "down",
  S: "down",
  w: "up",
  W: "up",
  d: "right",
  D: "right",
};

// P2 — Arrow keys only
const P2_KEY_MAP: Record<string, NoteDirection> = {
  ArrowLeft: "left",
  ArrowDown: "down",
  ArrowUp: "up",
  ArrowRight: "right",
};

function makeKeyDownHandler(
  map: Record<string, NoteDirection>,
  callback: (direction: NoteDirection) => void,
): () => void {
  const handler = (e: KeyboardEvent) => {
    const dir = map[e.key];
    if (dir) {
      e.preventDefault();
      callback(dir);
    }
  };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}

function makeKeyUpHandler(
  map: Record<string, NoteDirection>,
  callback: (direction: NoteDirection) => void,
): () => void {
  const handler = (e: KeyboardEvent) => {
    const dir = map[e.key];
    if (dir) {
      e.preventDefault();
      callback(dir);
    }
  };
  window.addEventListener("keyup", handler);
  return () => window.removeEventListener("keyup", handler);
}

// ─── Legacy single-player API (backward compatible) ───────────────────────────

export function onKeyDown(
  callback: (direction: NoteDirection) => void,
): () => void {
  return makeKeyDownHandler(KEY_MAP, callback);
}

export function onKeyUp(
  callback: (direction: NoteDirection) => void,
): () => void {
  return makeKeyUpHandler(KEY_MAP, callback);
}

export function cleanup(downCleanup: () => void, upCleanup: () => void): void {
  downCleanup();
  upCleanup();
}

// ─── Co-op player handler factories ──────────────────────────────────────────

export interface PlayerInputHandlers {
  onKeyDown: (callback: (direction: NoteDirection) => void) => () => void;
  onKeyUp: (callback: (direction: NoteDirection) => void) => () => void;
}

/** Handler factory for Player 1 — WASD keys only. */
export function createP1InputHandlers(): PlayerInputHandlers {
  return {
    onKeyDown: (cb) => makeKeyDownHandler(P1_KEY_MAP, cb),
    onKeyUp: (cb) => makeKeyUpHandler(P1_KEY_MAP, cb),
  };
}

/** Handler factory for Player 2 — Arrow keys only. */
export function createP2InputHandlers(): PlayerInputHandlers {
  return {
    onKeyDown: (cb) => makeKeyDownHandler(P2_KEY_MAP, cb),
    onKeyUp: (cb) => makeKeyUpHandler(P2_KEY_MAP, cb),
  };
}
