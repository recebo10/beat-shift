import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Lock, Star } from "lucide-react";
import { CityBackground } from "../components/backgrounds/CityBackground";
import { ForestBackground } from "../components/backgrounds/ForestBackground";
import { SpaceBackground } from "../components/backgrounds/SpaceBackground";
import { CatCharacter } from "../components/characters/CatCharacter";
import { DragonCharacter } from "../components/characters/DragonCharacter";
import { GhostCharacter } from "../components/characters/GhostCharacter";
import { HumanCharacter } from "../components/characters/HumanCharacter";
import { RobotCharacter } from "../components/characters/RobotCharacter";
import { SnailCharacter } from "../components/characters/SnailCharacter";
import { WEEKS } from "../data/weeks";
import { useGameState } from "../hooks/useGameState";
import type { SongIndex, WeekId } from "../types/game";

const PLAYER_COMPONENTS = {
  snail: SnailCharacter,
  cat: CatCharacter,
  human: HumanCharacter,
} as const;

const OPPONENT_COMPONENTS = {
  robot: RobotCharacter,
  dragon: DragonCharacter,
  ghost: GhostCharacter,
} as const;

const BG_COMPONENTS = {
  city: CityBackground,
  forest: ForestBackground,
  space: SpaceBackground,
} as const;

function formatScore(score: number): string {
  return score.toLocaleString();
}

export function WeekDetail() {
  const { weekId } = useParams({ from: "/story/$weekId" });
  const navigate = useNavigate();
  const { gameState, isWeekUnlocked } = useGameState();

  const weekIndex = Number(weekId) as WeekId;
  const week = WEEKS[weekIndex];

  if (!week || !isWeekUnlocked(weekIndex)) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6"
        style={{ background: "#050a14" }}
      >
        <p className="pixel-text text-xl" style={{ color: "#ff6baf" }}>
          WEEK LOCKED
        </p>
        <Link
          to="/story"
          className="pixel-text text-sm"
          style={{ color: "#00d4ff" }}
        >
          ← BACK TO STORY MODE
        </Link>
      </div>
    );
  }

  const weekStatus = gameState?.weeks[weekIndex];
  const PlayerChar = PLAYER_COMPONENTS[week.playerCharacter];
  const OpponentChar = OPPONENT_COMPONENTS[week.opponentCharacter];
  const BackgroundComp = BG_COMPONENTS[week.backgroundTheme];
  const accent = week.accentColor;

  const isSongAvailable = (songIdx: number): boolean => {
    if (songIdx === 0) return true;
    return weekStatus?.songs[songIdx - 1]?.beaten ?? false;
  };

  const handlePlaySong = (songIdx: number) => {
    if (!isSongAvailable(songIdx)) return;
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekIndex), songIndex: String(songIdx) },
    });
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Full-page background */}
      <div className="absolute inset-0 z-0">
        <BackgroundComp />
      </div>

      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(180deg,
            rgba(3,6,16,0.88) 0%,
            rgba(3,6,16,0.55) 30%,
            rgba(3,6,16,0.55) 60%,
            rgba(3,6,16,0.92) 100%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-20 min-h-screen flex flex-col">
        {/* Header */}
        <div
          className="flex items-center gap-4 px-6 py-4"
          style={{
            borderBottom: `1px solid ${accent}22`,
            background: "rgba(3,6,16,0.7)",
          }}
        >
          <Link
            to="/story"
            data-ocid="week_detail.back_button"
            className="flex items-center justify-center transition-smooth"
            style={{
              width: 36,
              height: 36,
              border: `2px solid ${accent}55`,
              borderRadius: 2,
              color: accent,
            }}
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <div>
            <h2
              className="pixel-text font-bold tracking-widest"
              style={{
                fontSize: 18,
                color: accent,
                textShadow: `0 0 10px ${accent}88, 2px 2px 0 #000`,
                letterSpacing: "0.2em",
              }}
            >
              {week.name.toUpperCase()}
            </h2>
            <p
              className="pixel-text text-xs mt-0.5"
              style={{ color: `${accent}66`, letterSpacing: "0.15em" }}
            >
              {week.songs.length} SONGS · {week.opponentCharacter.toUpperCase()}{" "}
              BATTLE
            </p>
          </div>
        </div>

        {/* Character stage */}
        <div
          className="flex items-end justify-center gap-8 px-8 pt-6 pb-4"
          data-ocid="week_detail.character_stage"
        >
          {/* Player side */}
          <div className="flex flex-col items-center gap-2">
            <div
              className="pixel-text text-xs font-bold tracking-widest"
              style={{ color: accent, letterSpacing: "0.2em", fontSize: 10 }}
            >
              PLAYER
            </div>
            <PlayerChar
              size={140}
              direction="right"
              animState="idle"
              isActive
            />
            <div
              className="pixel-text text-xs font-bold tracking-wide"
              style={{ color: accent, letterSpacing: "0.15em" }}
            >
              {week.playerCharacter.toUpperCase()}
            </div>
          </div>

          {/* VS badge */}
          <div
            className="flex flex-col items-center justify-center mb-10"
            style={{
              width: 60,
              height: 60,
              borderRadius: 4,
              border: `2px solid ${accent}55`,
              background: `${accent}11`,
            }}
          >
            <span
              className="pixel-text font-bold"
              style={{
                color: accent,
                fontSize: 18,
                letterSpacing: "0.1em",
                textShadow: `0 0 8px ${accent}88`,
              }}
            >
              VS
            </span>
          </div>

          {/* Opponent side */}
          <div className="flex flex-col items-center gap-2">
            <div
              className="pixel-text text-xs font-bold tracking-widest"
              style={{ color: "#ff6baf", letterSpacing: "0.2em", fontSize: 10 }}
            >
              OPPONENT
            </div>
            <OpponentChar
              size={140}
              direction="left"
              animState="idle"
              isActive
            />
            <div
              className="pixel-text text-xs font-bold tracking-wide"
              style={{ color: "#ff6baf", letterSpacing: "0.15em" }}
            >
              {week.opponentCharacter.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Song list */}
        <div
          className="mx-auto w-full max-w-md px-6 pb-10 flex flex-col gap-3"
          data-ocid="week_detail.song_list"
        >
          <div
            className="pixel-text text-xs font-bold tracking-widest text-center mb-2"
            style={{ color: `${accent}88`, letterSpacing: "0.25em" }}
          >
            TRACK LIST
          </div>

          {week.songs.map((song, si) => {
            const available = isSongAvailable(si);
            const songStatus = weekStatus?.songs[si];
            const beaten = songStatus?.beaten ?? false;
            const bestScore = songStatus?.bestScore ?? 0;
            const songOcidIdx = si + 1;

            return (
              <div
                key={`song-row-${weekIndex}-${si * 17 + 5}`}
                data-ocid={`week_detail.song_row.${songOcidIdx}`}
                className="flex items-center gap-3 transition-smooth"
                style={{
                  border: `2px solid ${
                    beaten
                      ? `${accent}88`
                      : available
                        ? `${accent}44`
                        : "#1a1a2a"
                  }`,
                  borderRadius: 2,
                  background: beaten
                    ? `${accent}14`
                    : available
                      ? "rgba(10,14,26,0.9)"
                      : "rgba(6,6,12,0.7)",
                  padding: "12px 14px",
                  opacity: available ? 1 : 0.5,
                }}
              >
                {/* Song number indicator */}
                <div
                  className="pixel-text text-xs font-bold flex-shrink-0"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 2,
                    background: beaten
                      ? accent
                      : available
                        ? `${accent}33`
                        : "#1a1a2a",
                    color: beaten ? "#000" : available ? accent : "#333",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                  }}
                >
                  {si + 1}
                </div>

                {/* Song info */}
                <div className="flex-1 min-w-0">
                  <div
                    className="pixel-text text-sm font-bold truncate"
                    style={{
                      color: beaten
                        ? accent
                        : available
                          ? "#e8eaf6"
                          : "#383850",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {song.title}
                  </div>
                  {beaten && bestScore > 0 && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-3 h-3" style={{ color: accent }} />
                      <span
                        className="pixel-text"
                        style={{
                          color: `${accent}99`,
                          fontSize: 10,
                          letterSpacing: "0.05em",
                        }}
                      >
                        BEST: {formatScore(bestScore)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Status / Action */}
                {beaten ? (
                  <button
                    type="button"
                    data-ocid={`week_detail.play_button.${songOcidIdx}`}
                    className="flex items-center gap-1.5 pixel-text text-xs font-bold tracking-widest uppercase transition-smooth flex-shrink-0"
                    style={{
                      background: `${accent}22`,
                      border: `1.5px solid ${accent}66`,
                      borderRadius: 2,
                      color: accent,
                      padding: "6px 12px",
                      cursor: "pointer",
                      letterSpacing: "0.15em",
                    }}
                    onClick={() => handlePlaySong(si)}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    PLAY
                  </button>
                ) : available ? (
                  <button
                    type="button"
                    data-ocid={`week_detail.play_button.${songOcidIdx}`}
                    className="pixel-text text-xs font-bold tracking-widest uppercase transition-smooth flex-shrink-0"
                    style={{
                      background: `linear-gradient(90deg, ${accent}33, ${accent}18)`,
                      border: `1.5px solid ${accent}`,
                      borderRadius: 2,
                      color: accent,
                      padding: "6px 12px",
                      cursor: "pointer",
                      letterSpacing: "0.15em",
                      boxShadow: `0 0 8px ${accent}44`,
                    }}
                    onClick={() => handlePlaySong(si)}
                  >
                    PLAY
                  </button>
                ) : (
                  <div
                    data-ocid={`week_detail.song_locked.${songOcidIdx}`}
                    className="flex items-center gap-1.5 pixel-text text-xs font-bold tracking-widest uppercase flex-shrink-0"
                    style={{
                      border: "1.5px solid #1a1a2a",
                      borderRadius: 2,
                      color: "#333",
                      padding: "6px 12px",
                      letterSpacing: "0.15em",
                    }}
                  >
                    <Lock className="w-3 h-3" />
                    LOCKED
                  </div>
                )}
              </div>
            );
          })}

          {/* Progress indicator */}
          {weekStatus && (
            <div className="mt-2 flex items-center gap-3 px-1">
              <div
                className="flex-1 h-1 rounded-full"
                style={{ background: "#1a1a2a" }}
              >
                <div
                  className="h-1 rounded-full transition-smooth"
                  style={{
                    width: `${(weekStatus.songs.filter((s) => s.beaten).length / 3) * 100}%`,
                    background: `linear-gradient(90deg, ${accent}, ${accent}88)`,
                    boxShadow: `0 0 6px ${accent}66`,
                  }}
                />
              </div>
              <span
                className="pixel-text text-xs flex-shrink-0"
                style={{
                  color: `${accent}77`,
                  fontSize: 10,
                  letterSpacing: "0.1em",
                }}
              >
                {weekStatus.songs.filter((s) => s.beaten).length}/3 BEATEN
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
