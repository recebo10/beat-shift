import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { WEEKS } from "../data/weeks";
import { useGameState } from "../hooks/useGameState";
import type { SongIndex, WeekId } from "../types/game";

function SkullArt() {
  return (
    <div
      className="flex flex-col items-center gap-0 select-none"
      aria-hidden="true"
    >
      <div
        className="pixel-text"
        style={{
          fontSize: "clamp(2rem, 6vw, 4rem)",
          lineHeight: 1.1,
          color: "#ff4444",
          textShadow:
            "0 0 12px rgba(255,68,68,0.8), 0 0 24px rgba(255,68,68,0.4)",
          fontFamily: "monospace",
          whiteSpace: "pre",
        }}
      >
        💀
      </div>
    </div>
  );
}

function UnlockBadge({ weekName, color }: { weekName: string; color: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className="pixel-text text-center mt-4 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "scale(1) translateY(0)"
          : "scale(0.7) translateY(16px)",
        color,
        textShadow: `0 0 16px ${color}cc, 0 0 32px ${color}66`,
        fontSize: "clamp(1rem, 3vw, 1.5rem)",
        letterSpacing: "0.12em",
        padding: "0.5rem 1.5rem",
        border: `2px solid ${color}`,
        borderRadius: "4px",
        background: `${color}18`,
      }}
    >
      🔓 {weekName.toUpperCase()} UNLOCKED!
    </div>
  );
}

function ScoreStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className="pixel-text"
        style={{
          color: "#88aacc",
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
        }}
      >
        {label}
      </span>
      <span
        className="pixel-text"
        style={{
          color: "#ffffff",
          fontSize: "1.1rem",
          letterSpacing: "0.08em",
        }}
      >
        {value}
      </span>
    </div>
  );
}

const getRank = (s: number): { label: string; color: string } => {
  if (s >= 10000) return { label: "S", color: "#ffd700" };
  if (s >= 7000) return { label: "A", color: "#4dff88" };
  if (s >= 4000) return { label: "B", color: "#4da6ff" };
  if (s >= 2000) return { label: "C", color: "#ff6baf" };
  return { label: "D", color: "#ff4444" };
};

// ─── co-op player card ──────────────────────────────────────────────────────
function CoopPlayerCard({
  playerLabel,
  playerColor,
  score,
  maxCombo,
  health,
  visible,
}: {
  playerLabel: string;
  playerColor: string;
  score: number;
  maxCombo: number;
  health: number;
  visible: boolean;
}) {
  const rank = getRank(score);
  const passed = health > 0;
  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        padding: "20px 16px",
        border: `2px solid ${playerColor}44`,
        borderRadius: 6,
        background: `${playerColor}08`,
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.92)",
        transition: "all 0.55s ease",
      }}
      data-ocid={`results.coop_${playerLabel.replace(/\s/g, "_").toLowerCase()}_card`}
    >
      <div
        className="pixel-text"
        style={{
          fontSize: 11,
          color: playerColor,
          letterSpacing: "0.2em",
          textShadow: `0 0 8px ${playerColor}88`,
        }}
      >
        {playerLabel.toUpperCase()}
      </div>
      <div
        className="pixel-text"
        style={{
          fontSize: "2.8rem",
          color: rank.color,
          textShadow: `0 0 14px ${rank.color}cc`,
          lineHeight: 1,
          fontWeight: 700,
        }}
      >
        {rank.label}
      </div>
      <div
        className="pixel-text"
        style={{
          fontSize: "1.4rem",
          color: "#ffffff",
          textShadow: "0 0 6px rgba(255,255,255,0.35)",
          letterSpacing: "0.06em",
        }}
      >
        {score.toLocaleString()}
      </div>
      <div className="flex gap-4">
        <ScoreStat label="MAX COMBO" value={`${maxCombo}x`} />
        <ScoreStat label="HEALTH" value={`${Math.round(health)}%`} />
      </div>
      <div
        className="pixel-text"
        style={{
          fontSize: 10,
          color: passed ? "#4dff88" : "#ff4d4d",
          letterSpacing: "0.1em",
          textShadow: passed ? "0 0 8px #4dff8866" : "0 0 8px #ff4d4d66",
        }}
      >
        {passed ? "✓ SURVIVED" : "✗ KO"}
      </div>
    </div>
  );
}

// ─── main component ──────────────────────────────────────────────────────────
export function Results() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as {
    score?: string;
    weekId?: string;
    songIndex?: string;
    isFreeplay?: string;
    passed?: string;
    coop?: string;
    p1Score?: string;
    p2Score?: string;
    p1Health?: string;
    p2Health?: string;
    p1MaxCombo?: string;
    p2MaxCombo?: string;
  };

  const score = Number(search.score ?? "0");
  const weekId = Number(search.weekId ?? "0") as WeekId;
  const songIndex = Number(search.songIndex ?? "0") as SongIndex;
  const isFreeplay = search.isFreeplay === "true";
  const passed = search.passed === "true";
  const isCoopMode = search.coop === "true";

  // co-op stats
  const p1Score = Number(search.p1Score ?? "0");
  const p2Score = Number(search.p2Score ?? "0");
  const p1Health = Number(search.p1Health ?? "100");
  const p2Health = Number(search.p2Health ?? "100");
  const p1MaxCombo = Number(search.p1MaxCombo ?? "0");
  const p2MaxCombo = Number(search.p2MaxCombo ?? "0");

  const week = WEEKS[weekId] ?? WEEKS[0];
  const song = week.songs[songIndex];
  const accentColor = week.accentColor;

  const { gameState, recordSongComplete } = useGameState();
  const recorded = useRef(false);

  const isLastSong = songIndex === 2;
  const nextWeekId = (weekId + 1) as WeekId;
  const nextWeekExists = nextWeekId <= 2;
  const nextWeekDef = nextWeekExists ? WEEKS[nextWeekId] : null;

  const allSongsBeaten = (() => {
    if (!passed) return false;
    if (!gameState) return isLastSong;
    const weekStatus = gameState.weeks[weekId];
    const prevBeaten = weekStatus.songs.filter(
      (s, i) => i !== songIndex && s.beaten,
    ).length;
    return prevBeaten === 2 && passed;
  })();

  const weekJustCompleted =
    !isFreeplay && passed && isLastSong && allSongsBeaten;
  const newWeekUnlocked = weekJustCompleted && nextWeekExists;

  useEffect(() => {
    if (!isFreeplay && passed && !recorded.current) {
      recorded.current = true;
      recordSongComplete(
        weekId,
        songIndex,
        isCoopMode ? Math.max(p1Score, p2Score) : score,
      );
    }
  }, [
    isFreeplay,
    passed,
    weekId,
    songIndex,
    score,
    recordSongComplete,
    isCoopMode,
    p1Score,
    p2Score,
  ]);

  const [scoreVisible, setScoreVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setScoreVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  function handleRetry() {
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekId), songIndex: String(songIndex) },
      search: isCoopMode ? { coop: "true" } : {},
    });
  }

  function handleBackToWeek() {
    navigate({ to: "/story/$weekId", params: { weekId: String(weekId) } });
  }

  function handleNextSong() {
    const next = (songIndex + 1) as SongIndex;
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekId), songIndex: String(next) },
      search: isCoopMode ? { coop: "true" } : {},
    });
  }

  function handleMainMenu() {
    navigate({ to: "/" });
  }

  const rank = getRank(score);

  const btnBase = {
    background: "transparent" as const,
    color: "#ccddee",
    border: "2px solid #334455",
    borderRadius: "4px",
    fontSize: "0.9rem",
    letterSpacing: "0.1em",
    cursor: "pointer" as const,
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "#050a1a" }}
      data-ocid="results.page"
    >
      {/* Background glows */}
      {passed && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 60% 40% at 50% 20%, ${accentColor}22 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 80% 30% at 50% 100%, ${accentColor}15 0%, transparent 70%)`,
            }}
          />
        </>
      )}
      {!passed && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 20%, rgba(255,68,68,0.18) 0%, transparent 70%)",
          }}
        />
      )}
      {isCoopMode && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 30% at 30% 80%, rgba(255,107,157,0.1) 0%, transparent 60%), radial-gradient(ellipse 70% 30% at 70% 80%, rgba(91,192,235,0.1) 0%, transparent 60%)",
          }}
        />
      )}

      <div
        className="absolute inset-0 pointer-events-none pixel-grid opacity-30"
        style={{ zIndex: 0 }}
      />

      <div
        className="relative z-10 flex flex-col items-center gap-6 w-full max-w-2xl px-6 py-10"
        data-ocid="results.panel"
      >
        {/* Header */}
        <div
          className="pixel-text text-center transition-all duration-500"
          style={{
            opacity: scoreVisible ? 1 : 0,
            transform: scoreVisible ? "translateY(0)" : "translateY(-24px)",
            fontSize: "clamp(2rem, 8vw, 4rem)",
            letterSpacing: "0.15em",
            fontWeight: 700,
            color: passed ? accentColor : "#ff4444",
            textShadow: passed
              ? `0 0 12px ${accentColor}cc, 0 0 28px ${accentColor}88, 4px 4px 0 #001122`
              : "0 0 12px rgba(255,68,68,0.9), 0 0 28px rgba(255,68,68,0.5), 4px 4px 0 #330000",
          }}
          data-ocid="results.status"
        >
          {passed ? "✦ CLEARED! ✦" : "GAME OVER"}
        </div>

        {!passed && <SkullArt />}

        {/* Song info */}
        <div className="text-center" data-ocid="results.song_info">
          {isCoopMode && (
            <div
              className="pixel-text"
              style={{
                background: "linear-gradient(90deg,#ff6b9d,#5bc0eb)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                marginBottom: 2,
              }}
            >
              CO-OP MODE
            </div>
          )}
          <div
            className="pixel-text"
            style={{
              color: "#aaccee",
              fontSize: "0.85rem",
              letterSpacing: "0.12em",
              marginBottom: "2px",
            }}
          >
            {week.name.toUpperCase()}
          </div>
          <div
            className="pixel-text"
            style={{
              color: "#ffffff",
              fontSize: "1.1rem",
              letterSpacing: "0.08em",
            }}
          >
            {song.title}
          </div>
        </div>

        {/* ── Co-op dual stats ── */}
        {isCoopMode ? (
          <div
            className="w-full flex gap-4"
            style={{
              opacity: scoreVisible ? 1 : 0,
              transition: "opacity 0.5s ease 0.1s",
            }}
            data-ocid="results.coop_stats"
          >
            <CoopPlayerCard
              playerLabel="P1 WASD"
              playerColor="#ff6b9d"
              score={p1Score}
              maxCombo={p1MaxCombo}
              health={p1Health}
              visible={scoreVisible}
            />
            {/* VS divider */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                padding: "0 4px",
              }}
            >
              <div
                className="pixel-text"
                style={{
                  color: accentColor,
                  fontSize: "1.1rem",
                  letterSpacing: "0.2em",
                  textShadow: `0 0 8px ${accentColor}88`,
                }}
              >
                VS
              </div>
            </div>
            <CoopPlayerCard
              playerLabel="P2 ARROWS"
              playerColor="#5bc0eb"
              score={p2Score}
              maxCombo={p2MaxCombo}
              health={p2Health}
              visible={scoreVisible}
            />
          </div>
        ) : (
          /* ── Single-player stats ── */
          <div
            className="w-full flex flex-col items-center gap-3 py-5 px-6"
            style={{
              border: `1px solid ${passed ? accentColor : "#ff4444"}44`,
              borderRadius: "6px",
              background: `${passed ? accentColor : "#ff4444"}08`,
              transition: "all 0.6s ease",
              opacity: scoreVisible ? 1 : 0,
              transform: scoreVisible ? "scale(1)" : "scale(0.92)",
            }}
            data-ocid="results.score_panel"
          >
            <div className="flex items-end gap-4">
              <div
                className="pixel-text"
                style={{
                  fontSize: "clamp(2.5rem, 10vw, 5rem)",
                  color: rank.color,
                  textShadow: `0 0 16px ${rank.color}cc, 0 0 32px ${rank.color}66`,
                  lineHeight: 1,
                  fontWeight: 700,
                }}
                data-ocid="results.rank"
              >
                {rank.label}
              </div>
              <div className="flex flex-col items-center">
                <span
                  className="pixel-text"
                  style={{
                    color: "#88aacc",
                    fontSize: "0.7rem",
                    letterSpacing: "0.12em",
                  }}
                >
                  SCORE
                </span>
                <span
                  className="pixel-text"
                  style={{
                    fontSize: "clamp(1.8rem, 6vw, 3rem)",
                    color: "#ffffff",
                    textShadow: "0 0 8px rgba(255,255,255,0.4)",
                    letterSpacing: "0.06em",
                    lineHeight: 1.1,
                  }}
                  data-ocid="results.score"
                >
                  {score.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="flex gap-8 mt-1">
              <ScoreStat label="WEEK" value={week.name} />
              <ScoreStat
                label="SONG"
                value={`${(songIndex as number) + 1} / 3`}
              />
              <ScoreStat label="MODE" value={isFreeplay ? "FREE" : "STORY"} />
            </div>
          </div>
        )}

        {/* Story messages */}
        {!isFreeplay && passed && !weekJustCompleted && songIndex < 2 && (
          <div
            className="pixel-text text-center"
            style={{
              color: accentColor,
              fontSize: "0.95rem",
              letterSpacing: "0.1em",
              opacity: scoreVisible ? 1 : 0,
              transition: "opacity 0.5s ease 0.3s",
            }}
          >
            Song beaten! Keep going?
          </div>
        )}

        {!isFreeplay && weekJustCompleted && (
          <div
            className="pixel-text text-center"
            style={{
              color: accentColor,
              fontSize: "1.1rem",
              letterSpacing: "0.12em",
              textShadow: `0 0 12px ${accentColor}aa`,
              opacity: scoreVisible ? 1 : 0,
              transition: "opacity 0.5s ease 0.3s",
            }}
            data-ocid="results.week_complete"
          >
            ★ WEEK COMPLETE! ★
          </div>
        )}

        {newWeekUnlocked && nextWeekDef && (
          <UnlockBadge
            weekName={nextWeekDef.name}
            color={nextWeekDef.accentColor}
          />
        )}

        {/* Actions */}
        <div
          className="flex flex-col gap-3 w-full mt-2"
          style={{
            opacity: scoreVisible ? 1 : 0,
            transition: "opacity 0.5s ease 0.4s",
          }}
          data-ocid="results.actions"
        >
          {!isFreeplay && passed && songIndex < 2 && (
            <button
              type="button"
              className="pixel-text w-full py-3 transition-smooth"
              style={{
                background: accentColor,
                color: "#050a1a",
                border: "2px solid transparent",
                borderRadius: "4px",
                fontSize: "1rem",
                letterSpacing: "0.12em",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: `0 0 16px ${accentColor}88`,
              }}
              onClick={handleNextSong}
              data-ocid="results.next_song_button"
            >
              NEXT SONG ▶
            </button>
          )}

          <button
            type="button"
            className="pixel-text w-full py-3 transition-smooth"
            style={btnBase}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                accentColor;
              (e.currentTarget as HTMLButtonElement).style.color = accentColor;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#334455";
              (e.currentTarget as HTMLButtonElement).style.color = "#ccddee";
            }}
            onClick={handleRetry}
            data-ocid="results.retry_button"
          >
            ↺ RETRY
          </button>

          {!isFreeplay && (
            <button
              type="button"
              className="pixel-text w-full py-3 transition-smooth"
              style={{ ...btnBase, color: "#ccddee" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "#aabbcc";
                (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "#334455";
                (e.currentTarget as HTMLButtonElement).style.color = "#ccddee";
              }}
              onClick={handleBackToWeek}
              data-ocid="results.back_to_week_button"
            >
              ◀ BACK TO WEEK
            </button>
          )}

          <button
            type="button"
            className="pixel-text w-full py-3 transition-smooth"
            style={{ ...btnBase, color: "#778899", borderColor: "#223344" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#445566";
              (e.currentTarget as HTMLButtonElement).style.color = "#aabbcc";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#223344";
              (e.currentTarget as HTMLButtonElement).style.color = "#778899";
            }}
            onClick={handleMainMenu}
            data-ocid="results.main_menu_button"
          >
            ⌂ MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
