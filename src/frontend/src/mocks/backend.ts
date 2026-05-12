import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  getGameState: async () => ({
    weeks: [
      {
        unlocked: true,
        songs: [
          { beaten: true, bestScore: BigInt(12450) },
          { beaten: true, bestScore: BigInt(9800) },
          { beaten: false, bestScore: BigInt(0) },
        ],
      },
      {
        unlocked: true,
        songs: [
          { beaten: false, bestScore: BigInt(0) },
          { beaten: false, bestScore: BigInt(0) },
          { beaten: false, bestScore: BigInt(0) },
        ],
      },
      {
        unlocked: false,
        songs: [
          { beaten: false, bestScore: BigInt(0) },
          { beaten: false, bestScore: BigInt(0) },
          { beaten: false, bestScore: BigInt(0) },
        ],
      },
    ],
  }),
  recordSongComplete: async () => undefined,
  resetProgress: async () => undefined,
};
