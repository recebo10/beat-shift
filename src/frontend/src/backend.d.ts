import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SongIndex = bigint;
export interface SongStatus {
    bestScore: Score;
    beaten: boolean;
}
export interface WeekStatus {
    unlocked: boolean;
    songs: Array<SongStatus>;
}
export interface GameState {
    weeks: Array<WeekStatus>;
}
export type WeekId = bigint;
export type Score = bigint;
export interface backendInterface {
    getGameState(): Promise<GameState>;
    recordSongComplete(weekId: WeekId, songIndex: SongIndex, score: Score): Promise<void>;
    resetProgress(): Promise<void>;
}
