import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft, Music, Play, Trophy } from "lucide-react";
import { WEEKS } from "../data/weeks";
import { useGameState } from "../hooks/useGameState";
import type { SongIndex, WeekId } from "../types/game";

export function FreePlay() {
  const navigate = useNavigate();
  const { gameState, isLoading } = useGameState();
  const search = useSearch({ strict: false }) as { coop?: string };
  const isCoopMode = search.coop === "true";

  const unlockedWeeks = WEEKS.filter((week) => {
    if (!gameState) return week.id === 0;
    return gameState.weeks[week.id]?.unlocked ?? false;
  });

  const handlePlay = (weekId: WeekId, songIndex: SongIndex) => {
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekId), songIndex: String(songIndex) },
      search: isCoopMode ? { coop: "true" } : { freeplay: "true" },
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#050a1a" }}
    >
      {/* Pixel grid overlay */}
      <div className="fixed inset-0 pixel-grid pointer-events-none opacity-40" />

      {/* Header */}
      <header
        className="relative z-10 flex items-center gap-4 px-6 py-5 border-b"
        style={{
          borderColor: "rgba(0,212,255,0.2)",
          background: "rgba(0,10,30,0.9)",
        }}
        data-ocid="freeplay.header"
      >
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="flex items-center justify-center w-10 h-10 rounded transition-smooth hover:bg-muted/30"
          style={{ color: "#00d4ff" }}
          aria-label="Back to main menu"
          data-ocid="freeplay.back_button"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <Music
            className="w-6 h-6"
            style={{ color: isCoopMode ? "#ff6b9d" : "#00d4ff" }}
          />
          <h1
            className="pixel-text text-3xl font-bold tracking-widest"
            style={{
              color: isCoopMode ? "#ff6b9d" : "#00d4ff",
              textShadow: isCoopMode
                ? "0 0 12px rgba(255,107,157,0.7), 0 0 24px rgba(255,107,157,0.3), 3px 3px 0 #220033"
                : "0 0 12px rgba(0,212,255,0.7), 0 0 24px rgba(0,212,255,0.3), 3px 3px 0 #002233",
            }}
          >
            {isCoopMode ? "CO-OP SONG SELECT" : "FREEPLAY"}
          </h1>
        </div>

        <div className="ml-auto">
          <Badge
            variant="outline"
            className="pixel-text text-xs"
            style={{ borderColor: "rgba(0,212,255,0.4)", color: "#00d4ff" }}
          >
            {unlockedWeeks.reduce((acc, w) => acc + w.songs.length, 0)} SONGS
            AVAILABLE
          </Badge>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 flex-1 px-4 sm:px-8 py-8 max-w-3xl mx-auto w-full">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-20"
            data-ocid="freeplay.loading_state"
          >
            <span
              className="pixel-text text-lg"
              style={{ color: "rgba(0,212,255,0.6)", letterSpacing: "0.2em" }}
            >
              LOADING...
            </span>
          </div>
        ) : unlockedWeeks.length === 0 ? (
          <div
            className="flex flex-col items-center gap-4 py-20 text-center"
            data-ocid="freeplay.empty_state"
          >
            <Music
              className="w-12 h-12"
              style={{ color: "rgba(0,212,255,0.3)" }}
            />
            <p
              className="pixel-text text-lg"
              style={{ color: "rgba(0,212,255,0.5)" }}
            >
              Complete Week 1 to unlock songs
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {unlockedWeeks.map((week) => {
              const weekStatus = gameState?.weeks[week.id];
              return (
                <section
                  key={`week-group-${week.id}`}
                  data-ocid={`freeplay.week_group.${week.id + 1}`}
                >
                  {/* Week group header with accent border */}
                  <div
                    className="flex items-center gap-3 mb-3 pb-2"
                    style={{ borderBottom: `1px solid ${week.accentColor}33` }}
                  >
                    <div
                      className="w-1 h-6 rounded-full"
                      style={{
                        background: week.accentColor,
                        boxShadow: `0 0 8px ${week.accentColor}88`,
                      }}
                    />
                    <h2
                      className="pixel-text text-sm font-bold tracking-widest uppercase"
                      style={{ color: week.accentColor }}
                    >
                      {week.name}
                    </h2>
                    <span
                      className="pixel-text text-xs"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      · {week.playerCharacter.toUpperCase()} vs{" "}
                      {week.opponentCharacter.toUpperCase()}
                    </span>
                  </div>

                  {/* Songs list */}
                  <div className="flex flex-col gap-2">
                    {week.songs.map((song, songIdx) => {
                      const songStatus = weekStatus?.songs[songIdx];
                      const bestScore = songStatus?.bestScore ?? 0;
                      const stableKey = `song-${week.id}-${songIdx}`;
                      return (
                        <div
                          key={stableKey}
                          className="flex items-center gap-4 px-4 py-3 rounded-lg transition-smooth group"
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: `1px solid ${week.accentColor}22`,
                            borderLeft: `3px solid ${week.accentColor}`,
                          }}
                          data-ocid={`freeplay.song.${week.id * 3 + songIdx + 1}`}
                        >
                          {/* Song info */}
                          <div className="flex-1 min-w-0">
                            <p
                              className="pixel-text font-semibold text-sm truncate"
                              style={{ color: "rgba(255,255,255,0.9)" }}
                            >
                              {song.title}
                            </p>
                            <p
                              className="pixel-text text-xs mt-0.5"
                              style={{ color: "rgba(255,255,255,0.35)" }}
                            >
                              {week.name} · {song.bpm} BPM
                            </p>
                          </div>

                          {/* Best score */}
                          {bestScore > 0 && (
                            <div
                              className="flex items-center gap-1.5 px-2 py-1 rounded"
                              style={{
                                background: "rgba(255,215,0,0.08)",
                                border: "1px solid rgba(255,215,0,0.2)",
                              }}
                            >
                              <Trophy
                                className="w-3 h-3"
                                style={{ color: "#ffd700" }}
                              />
                              <span
                                className="pixel-text text-xs font-bold"
                                style={{ color: "#ffd700" }}
                              >
                                {bestScore.toLocaleString()}
                              </span>
                            </div>
                          )}

                          {/* Play button */}
                          <Button
                            size="sm"
                            onClick={() =>
                              handlePlay(
                                week.id as WeekId,
                                songIdx as SongIndex,
                              )
                            }
                            className="pixel-text text-xs font-bold tracking-widest transition-smooth"
                            style={{
                              background: week.accentColor,
                              color: "#050a1a",
                              border: "none",
                              minWidth: "4.5rem",
                            }}
                            data-ocid={`freeplay.play_button.${week.id * 3 + songIdx + 1}`}
                          >
                            <Play className="w-3 h-3 mr-1" />
                            PLAY
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Footer note */}
        {!isLoading && unlockedWeeks.length > 0 && (
          <p
            className="pixel-text text-xs text-center mt-10"
            style={{ color: "rgba(255,255,255,0.25)" }}
            data-ocid="freeplay.info_note"
          >
            ♪ Freeplay scores are tracked but don't affect story progress
          </p>
        )}
      </main>
    </div>
  );
}
