import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { GameState, SongIndex, WeekId } from "../types/game";

const DEFAULT_GAME_STATE: GameState = {
  weeks: [
    {
      unlocked: true,
      songs: [
        { beaten: false, bestScore: 0 },
        { beaten: false, bestScore: 0 },
        { beaten: false, bestScore: 0 },
      ],
    },
    {
      unlocked: false,
      songs: [
        { beaten: false, bestScore: 0 },
        { beaten: false, bestScore: 0 },
        { beaten: false, bestScore: 0 },
      ],
    },
    {
      unlocked: false,
      songs: [
        { beaten: false, bestScore: 0 },
        { beaten: false, bestScore: 0 },
        { beaten: false, bestScore: 0 },
      ],
    },
  ],
};

// Local storage key for persisting game state
const STORAGE_KEY = "beatshift_game_state";

function loadLocalState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as GameState;
  } catch {
    // ignore
  }
  return structuredClone(DEFAULT_GAME_STATE);
}

function saveLocalState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useGameState() {
  const queryClient = useQueryClient();

  const { data: gameState, isLoading } = useQuery<GameState>({
    queryKey: ["gameState"],
    queryFn: loadLocalState,
    staleTime: Number.POSITIVE_INFINITY,
  });

  const recordMutation = useMutation({
    mutationFn: async ({
      weekId,
      songIndex,
      score,
    }: { weekId: WeekId; songIndex: SongIndex; score: number }) => {
      const current = loadLocalState();
      const week = current.weeks[weekId];
      const song = week.songs[songIndex];

      if (score > song.bestScore) song.bestScore = score;
      song.beaten = true;

      // Check if all 3 songs beaten — unlock next week
      const allBeaten = week.songs.every((s) => s.beaten);
      if (allBeaten && weekId < 2) {
        current.weeks[(weekId + 1) as WeekId].unlocked = true;
      }

      saveLocalState(current);
      return current;
    },
    onSuccess: (newState) => {
      queryClient.setQueryData(["gameState"], newState);
    },
  });

  const isWeekUnlocked = (weekId: WeekId): boolean => {
    if (!gameState) return weekId === 0;
    return gameState.weeks[weekId]?.unlocked ?? false;
  };

  return {
    gameState: gameState ?? null,
    isLoading,
    recordSongComplete: (weekId: WeekId, songIndex: SongIndex, score: number) =>
      recordMutation.mutate({ weekId, songIndex, score }),
    isWeekUnlocked,
  };
}
