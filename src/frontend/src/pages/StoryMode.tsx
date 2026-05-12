import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight, Lock } from "lucide-react";
import { useState } from "react";
import { CatCharacter } from "../components/characters/CatCharacter";
import { DragonCharacter } from "../components/characters/DragonCharacter";
import { GhostCharacter } from "../components/characters/GhostCharacter";
import { HumanCharacter } from "../components/characters/HumanCharacter";
import { RobotCharacter } from "../components/characters/RobotCharacter";
import { SnailCharacter } from "../components/characters/SnailCharacter";
import { WEEKS } from "../data/weeks";
import { useGameState } from "../hooks/useGameState";
import type { WeekId } from "../types/game";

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

const WEEK_SUBTITLES = ["Groove City", "Feline Frenzy", "Cosmic Apex"];

function WeekCard({
  weekIndex,
  isUnlocked,
}: { weekIndex: number; isUnlocked: boolean }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const navigate = useNavigate();
  const week = WEEKS[weekIndex];
  const PlayerChar = PLAYER_COMPONENTS[week.playerCharacter];
  const OpponentChar = OPPONENT_COMPONENTS[week.opponentCharacter];
  const accent = week.accentColor;

  const handleClick = () => {
    if (!isUnlocked) {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2200);
      return;
    }
    navigate({ to: "/story/$weekId", params: { weekId: String(week.id) } });
  };

  return (
    <button
      type="button"
      data-ocid={`story.week_card.${weekIndex + 1}`}
      className="relative flex flex-col cursor-pointer select-none transition-smooth text-left w-full"
      style={{
        borderRadius: 4,
        border: `2px solid ${isUnlocked ? accent : "#2a2a3a"}`,
        background: isUnlocked
          ? "linear-gradient(160deg, #0a0e1e 0%, #12162a 100%)"
          : "linear-gradient(160deg, #08080f 0%, #0c0c18 100%)",
        boxShadow: isUnlocked
          ? `0 0 18px ${accent}33, 0 4px 16px #00000066`
          : "0 4px 16px #00000066",
        opacity: isUnlocked ? 1 : 0.6,
        filter: isUnlocked ? "none" : "grayscale(0.6)",
        minHeight: 260,
        overflow: "hidden",
      }}
      onClick={handleClick}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: 4,
          background: isUnlocked
            ? `linear-gradient(90deg, ${accent}, transparent)`
            : "#2a2a3a",
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div>
          <div
            className="pixel-text text-xs font-bold tracking-widest uppercase"
            style={{ color: isUnlocked ? accent : "#444" }}
          >
            {week.name}
          </div>
          <div
            className="pixel-text text-lg font-bold mt-0.5"
            style={{ color: isUnlocked ? "#e8eaf6" : "#383850" }}
          >
            {WEEK_SUBTITLES[weekIndex]}
          </div>
        </div>
        {isUnlocked && (
          <div
            className="pixel-text text-xs tracking-widest"
            style={{ color: accent, opacity: 0.7 }}
          >
            {WEEKS[weekIndex].songs.length} SONGS
          </div>
        )}
      </div>

      {/* Character Stage */}
      <div
        className="flex items-end justify-between px-6 flex-1"
        style={{ minHeight: 100 }}
      >
        <div className="flex flex-col items-center gap-1">
          <PlayerChar size={72} direction="right" animState="idle" />
          <div
            className="pixel-text text-xs tracking-wide"
            style={{ color: isUnlocked ? accent : "#333", fontSize: 10 }}
          >
            YOU
          </div>
        </div>

        <div
          className="pixel-text text-base font-bold"
          style={{
            color: isUnlocked ? accent : "#2a2a3a",
            letterSpacing: "0.15em",
          }}
        >
          VS
        </div>

        <div className="flex flex-col items-center gap-1">
          <OpponentChar size={72} direction="left" animState="idle" />
          <div
            className="pixel-text text-xs tracking-wide"
            style={{ color: isUnlocked ? "#ff6baf" : "#333", fontSize: 10 }}
          >
            {week.opponentCharacter.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Song list preview */}
      <div className="px-5 pb-1 pt-3">
        {week.songs.map((song, si) => (
          <div
            key={`song-preview-${weekIndex * 100 + si * 17 + 5}`}
            className="flex items-center gap-2 py-0.5"
          >
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: isUnlocked ? accent : "#333",
                flexShrink: 0,
              }}
            />
            <span
              className="pixel-text text-xs"
              style={{ color: isUnlocked ? "#9a9ab0" : "#333", fontSize: 10 }}
            >
              {song.title}
            </span>
          </div>
        ))}
      </div>

      {/* Action area */}
      <div className="px-5 py-4">
        {isUnlocked ? (
          <button
            type="button"
            data-ocid={`story.play_button.${weekIndex + 1}`}
            className="w-full pixel-text text-sm font-bold tracking-widest uppercase transition-smooth"
            style={{
              background: `linear-gradient(90deg, ${accent}33 0%, ${accent}18 100%)`,
              border: `2px solid ${accent}`,
              borderRadius: 2,
              color: accent,
              padding: "10px 0",
              letterSpacing: "0.25em",
              boxShadow: `0 0 10px ${accent}44`,
              cursor: "pointer",
            }}
            onClick={(e) => {
              e.stopPropagation();
              navigate({
                to: "/story/$weekId",
                params: { weekId: String(week.id) },
              });
            }}
          >
            PLAY
            <ChevronRight className="inline w-4 h-4 ml-1" />
          </button>
        ) : (
          <div
            className="w-full flex items-center justify-center gap-2 pixel-text text-sm font-bold tracking-widest uppercase"
            style={{
              border: "2px solid #2a2a3a",
              borderRadius: 2,
              color: "#444",
              padding: "10px 0",
              letterSpacing: "0.25em",
            }}
          >
            <Lock className="w-4 h-4" />
            LOCKED
          </div>
        )}
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div
          className="absolute inset-x-0 bottom-0 flex items-center justify-center"
          style={{
            background: "rgba(5,5,15,0.96)",
            borderTop: "1px solid #ff6baf55",
            padding: "10px 16px",
          }}
        >
          <span
            className="pixel-text text-xs text-center"
            style={{ color: "#ff6baf", letterSpacing: "0.05em" }}
          >
            Complete {WEEKS[weekIndex > 0 ? weekIndex - 1 : 0].name} to unlock
          </span>
        </div>
      )}
    </button>
  );
}

export function StoryMode() {
  const { isWeekUnlocked } = useGameState();

  return (
    <div
      className="min-h-screen w-full relative"
      style={{
        background: "#050a14",
        backgroundImage:
          "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* Header */}
      <div
        className="relative z-10 flex items-center gap-4 px-6 py-5"
        style={{
          background: "linear-gradient(180deg, #090d1e 0%, transparent 100%)",
          borderBottom: "1px solid rgba(0,212,255,0.12)",
        }}
      >
        <Link
          to="/"
          data-ocid="story.back_button"
          className="flex items-center justify-center transition-smooth"
          style={{
            width: 36,
            height: 36,
            border: "2px solid rgba(0,212,255,0.3)",
            borderRadius: 2,
            color: "#00d4ff",
          }}
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="flex-1">
          <h1
            className="pixel-text font-bold tracking-widest"
            style={{
              fontSize: 22,
              color: "#00d4ff",
              textShadow:
                "0 0 10px rgba(0,212,255,0.7), 0 0 20px rgba(0,212,255,0.3), 3px 3px 0 #001a22",
              letterSpacing: "0.25em",
            }}
          >
            STORY MODE
          </h1>
          <p
            className="pixel-text text-xs mt-0.5"
            style={{ color: "rgba(0,212,255,0.45)", letterSpacing: "0.2em" }}
          >
            BEAT ALL 3 SONGS TO UNLOCK THE NEXT WEEK
          </p>
        </div>
      </div>

      {/* Week cards grid */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEEKS.map((week) => (
            <WeekCard
              key={`week-card-${week.id}`}
              weekIndex={week.id as number}
              isUnlocked={isWeekUnlocked(week.id as WeekId)}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#00d4ff",
                boxShadow: "0 0 6px #00d4ff",
              }}
            />
            <span
              className="pixel-text text-xs"
              style={{ color: "rgba(0,212,255,0.45)", fontSize: 10 }}
            >
              UNLOCKED
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-3 h-3" style={{ color: "#444" }} />
            <span
              className="pixel-text text-xs"
              style={{ color: "#444", fontSize: 10 }}
            >
              LOCKED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
