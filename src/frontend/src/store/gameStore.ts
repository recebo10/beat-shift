import { create } from "zustand";
import type {
  Note,
  NoteDirection,
  NoteHit,
  SongIndex,
  WeekId,
} from "../types/game";

export interface GameSession {
  weekId: WeekId | null;
  songIndex: SongIndex | null;
  score: number;
  health: number;
  combo: number;
  maxCombo: number;
  notes: Note[];
  hitNotes: Set<string>;
  activeKeys: Set<NoteDirection>;
  lastHit: NoteHit | null;
  lastHitTime: number;
  isGameOver: boolean;
  isSongComplete: boolean;
}

export interface CoopPlayerState {
  score: number;
  health: number;
  combo: number;
  maxCombo: number;
  hitNotes: Set<string>;
  isGameOver: boolean;
}

export interface CoopSession {
  isCoopMode: boolean;
  p1: CoopPlayerState;
  p2: CoopPlayerState;
}

interface GameStore extends GameSession {
  // co-op
  coopSession: CoopSession;
  startSong: (
    weekId: WeekId,
    songIndex: SongIndex,
    notes: Note[],
    coop?: boolean,
  ) => void;
  updateScore: (points: number) => void;
  updateHealth: (delta: number) => void;
  addHit: (noteId: string, hitQuality: NoteHit, playerId?: "p1" | "p2") => void;
  setActiveKey: (direction: NoteDirection) => void;
  clearActiveKey: (direction: NoteDirection) => void;
  endSong: () => void;
  resetSession: () => void;
}

const HIT_SCORE: Record<NoteHit, number> = {
  perfect: 350,
  good: 200,
  okay: 100,
  miss: 0,
};

const HEALTH_DELTA: Record<NoteHit, number> = {
  perfect: 7,
  good: 5,
  okay: 2,
  miss: -10,
};

const defaultPlayerState: CoopPlayerState = {
  score: 0,
  health: 100,
  combo: 0,
  maxCombo: 0,
  hitNotes: new Set(),
  isGameOver: false,
};

const defaultCoopSession: CoopSession = {
  isCoopMode: false,
  p1: { ...defaultPlayerState, hitNotes: new Set() },
  p2: { ...defaultPlayerState, hitNotes: new Set() },
};

const defaultSession: GameSession = {
  weekId: null,
  songIndex: null,
  score: 0,
  health: 100,
  combo: 0,
  maxCombo: 0,
  notes: [],
  hitNotes: new Set(),
  activeKeys: new Set(),
  lastHit: null,
  lastHitTime: 0,
  isGameOver: false,
  isSongComplete: false,
};

function computeHit(
  player: CoopPlayerState,
  noteId: string,
  hitQuality: NoteHit,
): CoopPlayerState {
  const hitNotes = new Set(player.hitNotes);
  hitNotes.add(noteId);
  const combo = hitQuality === "miss" ? 0 : player.combo + 1;
  const maxCombo = Math.max(player.maxCombo, combo);
  const comboBonus = hitQuality !== "miss" ? Math.floor(combo / 10) * 50 : 0;
  const points = HIT_SCORE[hitQuality] + comboBonus;
  const health = Math.max(
    0,
    Math.min(100, player.health + HEALTH_DELTA[hitQuality]),
  );
  return {
    hitNotes,
    combo,
    maxCombo,
    score: player.score + points,
    health,
    isGameOver: health <= 0,
  };
}

export const useGameStore = create<GameStore>((set) => ({
  ...defaultSession,
  coopSession: { ...defaultCoopSession },

  startSong: (weekId, songIndex, notes, coop = false) =>
    set({
      ...defaultSession,
      weekId,
      songIndex,
      notes,
      health: 100,
      hitNotes: new Set(),
      activeKeys: new Set(),
      coopSession: {
        isCoopMode: coop,
        p1: { ...defaultPlayerState, hitNotes: new Set() },
        p2: { ...defaultPlayerState, hitNotes: new Set() },
      },
    }),

  updateScore: (points) => set((s) => ({ score: s.score + points })),

  updateHealth: (delta) =>
    set((s) => {
      const health = Math.max(0, Math.min(100, s.health + delta));
      return { health, isGameOver: health <= 0 };
    }),

  addHit: (noteId, hitQuality, playerId) =>
    set((s) => {
      // co-op path
      if (s.coopSession.isCoopMode && playerId) {
        const player = s.coopSession[playerId];
        const updated = computeHit(player, noteId, hitQuality);
        return {
          coopSession: {
            ...s.coopSession,
            [playerId]: updated,
          },
        };
      }

      // single-player path
      const hitNotes = new Set(s.hitNotes);
      hitNotes.add(noteId);
      const combo = hitQuality === "miss" ? 0 : s.combo + 1;
      const maxCombo = Math.max(s.maxCombo, combo);
      const comboBonus =
        hitQuality !== "miss" ? Math.floor(combo / 10) * 50 : 0;
      const points = HIT_SCORE[hitQuality] + comboBonus;
      const health = Math.max(
        0,
        Math.min(100, s.health + HEALTH_DELTA[hitQuality]),
      );
      return {
        hitNotes,
        combo,
        maxCombo,
        score: s.score + points,
        health,
        isGameOver: health <= 0,
        lastHit: hitQuality,
        lastHitTime: Date.now(),
      };
    }),

  setActiveKey: (direction) =>
    set((s) => {
      const activeKeys = new Set(s.activeKeys);
      activeKeys.add(direction);
      return { activeKeys };
    }),

  clearActiveKey: (direction) =>
    set((s) => {
      const activeKeys = new Set(s.activeKeys);
      activeKeys.delete(direction);
      return { activeKeys };
    }),

  endSong: () => set({ isSongComplete: true }),

  resetSession: () =>
    set({
      ...defaultSession,
      hitNotes: new Set(),
      activeKeys: new Set(),
      coopSession: { ...defaultCoopSession },
    }),
}));
