export type WeekId = 0 | 1 | 2;
export type SongIndex = 0 | 1 | 2;
export type NoteDirection = "left" | "down" | "up" | "right";
export type NoteHit = "perfect" | "good" | "okay" | "miss";

export interface SongStatus {
  beaten: boolean;
  bestScore: number;
}

export interface WeekStatus {
  unlocked: boolean;
  songs: SongStatus[];
}

export interface GameState {
  weeks: WeekStatus[];
}

export type PlayerId = "p1" | "p2";

export interface CoopSession {
  isCoopMode: true;
}

export interface SingleSession {
  isCoopMode: false;
}

export interface Note {
  id: string;
  direction: NoteDirection;
  beat: number;
  timeMs: number;
  lane: number;
}

export interface SongDef {
  title: string;
  bpm: number;
  duration: number;
}

export interface WeekDef {
  id: WeekId;
  name: string;
  playerCharacter: "snail" | "cat" | "human";
  opponentCharacter: "robot" | "dragon" | "ghost";
  backgroundTheme: "city" | "forest" | "space";
  songs: SongDef[];
  accentColor: string;
}
