import { useNavigate, useParams, useSearch } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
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
import { MISS_THRESHOLD, detectHit } from "../engine/hitDetection";
import { generateNotes } from "../engine/noteGenerator";
import { useGameStore } from "../store/gameStore";
import type { Note, NoteDirection, SongIndex, WeekId } from "../types/game";

// ─── constants ─────────────────────────────────────────────────────────────
const HIGHWAY_W = 200;
const LANE_W = HIGHWAY_W / 4;
const NOTE_H = 20;
const NOTE_W = 40;
const SCROLL_PX_PER_MS = 0.3;
const HIT_ZONE_FRAC = 0.82;
const FEEDBACK_DURATION_HIT = 500;
const CHAR_SING_DURATION = 300;
const CHAR_MISS_DURATION = 500;
const OPP_BEAT_INTERVAL = 2;

const LANE_COLORS: Record<NoteDirection, string> = {
  left: "#ff6b9d",
  down: "#5bc0eb",
  up: "#90ee90",
  right: "#ff6347",
};
const LANE_GLOWS: Record<NoteDirection, string> = {
  left: "rgba(255,107,157,0.7)",
  down: "rgba(91,192,235,0.7)",
  up: "rgba(144,238,144,0.7)",
  right: "rgba(255,99,71,0.7)",
};
const DIRECTIONS: NoteDirection[] = ["left", "down", "up", "right"];
const DIR_LABELS: Record<NoteDirection, string> = {
  left: "◄",
  down: "▼",
  up: "▲",
  right: "►",
};

// Keys that belong to P1 (WASD) vs P2 (Arrows) in co-op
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
const P2_KEY_MAP: Record<string, NoteDirection> = {
  ArrowLeft: "left",
  ArrowDown: "down",
  ArrowUp: "up",
  ArrowRight: "right",
};

type AnimState = "idle" | "sing" | "miss";

interface FeedbackItem {
  id: string;
  lane: number;
  text: string;
  color: string;
  expiresAt: number;
}

// ─── character wrappers ────────────────────────────────────────────────────
function PlayerCharacter({
  type,
  animState,
  size,
}: { type: string; animState: AnimState; size: number }) {
  const props = { size, animState, direction: "right" as const };
  if (type === "cat") return <CatCharacter {...props} />;
  if (type === "human") return <HumanCharacter {...props} />;
  return <SnailCharacter {...props} />;
}

function OpponentCharacter({
  type,
  animState,
  size,
}: { type: string; animState: AnimState; size: number }) {
  const props = { size, animState, direction: "left" as const };
  if (type === "dragon") return <DragonCharacter {...props} />;
  if (type === "ghost") return <GhostCharacter {...props} />;
  return <RobotCharacter {...props} />;
}

// ─── health bar ────────────────────────────────────────────────────────────
function HealthBar({ health, label }: { health: number; label?: string }) {
  const color = health > 50 ? "#4dff88" : health > 25 ? "#ffd700" : "#ff4d4d";
  const glow =
    health > 50
      ? "rgba(77,255,136,0.5)"
      : health > 25
        ? "rgba(255,215,0,0.5)"
        : "rgba(255,77,77,0.5)";
  return (
    <div style={{ width: "100%" }}>
      {label && (
        <div
          style={{
            color: "#aabbcc",
            fontSize: 9,
            letterSpacing: "0.08em",
            marginBottom: 2,
            fontFamily: "'Courier New',monospace",
            fontWeight: 700,
          }}
        >
          {label}
        </div>
      )}
      <div
        data-ocid="gameplay.health_bar"
        style={{
          width: "100%",
          height: 10,
          background: "rgba(0,0,0,0.6)",
          borderRadius: 5,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${health}%`,
            background: color,
            boxShadow: `0 0 8px ${glow}`,
            transition: "width 0.15s ease, background 0.3s ease",
            borderRadius: 5,
          }}
        />
      </div>
    </div>
  );
}

// ─── pause modal ───────────────────────────────────────────────────────────
function PauseModal({
  onResume,
  onQuit,
}: { onResume: () => void; onQuit: () => void }) {
  return (
    <div
      data-ocid="gameplay.dialog"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          background: "rgba(10,15,35,0.97)",
          border: "2px solid rgba(0,212,255,0.5)",
          borderRadius: 8,
          padding: "40px 56px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          boxShadow:
            "0 0 40px rgba(0,212,255,0.15), 0 16px 48px rgba(0,0,0,0.6)",
        }}
      >
        <div
          className="pixel-text"
          style={{ fontSize: 32, color: "#00d4ff", letterSpacing: "0.25em" }}
        >
          PAUSED
        </div>
        <button
          data-ocid="gameplay.confirm_button"
          type="button"
          onClick={onResume}
          style={{
            padding: "10px 32px",
            background: "#00d4ff",
            color: "#050a1a",
            border: "none",
            borderRadius: 4,
            fontFamily: "'Courier New', monospace",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: "0.1em",
            cursor: "pointer",
            width: 160,
          }}
        >
          ▶ RESUME
        </button>
        <button
          data-ocid="gameplay.cancel_button"
          type="button"
          onClick={onQuit}
          style={{
            padding: "10px 32px",
            background: "transparent",
            color: "#ff4d4d",
            border: "1.5px solid #ff4d4d",
            borderRadius: 4,
            fontFamily: "'Courier New', monospace",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: "0.1em",
            cursor: "pointer",
            width: 160,
          }}
        >
          ✕ QUIT
        </button>
      </div>
    </div>
  );
}

// ─── note highway ──────────────────────────────────────────────────────────
function hexToRgb(hex: string): string {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function NoteHighway({
  notes,
  hitNotes,
  currentTimeMs,
  highwayH,
  hitZoneY,
  pressedKeys,
  feedbacks,
}: {
  notes: Note[];
  hitNotes: Set<string>;
  currentTimeMs: number;
  highwayH: number;
  hitZoneY: number;
  pressedKeys: Set<NoteDirection>;
  feedbacks: FeedbackItem[];
}) {
  const visibleNotes = notes.filter((n) => {
    if (hitNotes.has(n.id)) return false;
    const yOffset = (n.timeMs - currentTimeMs) * SCROLL_PX_PER_MS;
    const noteY = hitZoneY - yOffset;
    return noteY > -NOTE_H * 2 && noteY < highwayH + NOTE_H;
  });

  return (
    <div
      data-ocid="gameplay.canvas_target"
      style={{
        position: "relative",
        width: HIGHWAY_W,
        height: highwayH,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 4,
        background: "rgba(0,0,0,0.55)",
      }}
    >
      {DIRECTIONS.map((dir, i) => (
        <div
          key={dir}
          style={{
            position: "absolute",
            top: 0,
            left: i * LANE_W,
            width: LANE_W,
            height: "100%",
            borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
            background: pressedKeys.has(dir)
              ? `rgba(${hexToRgb(LANE_COLORS[dir])},0.18)`
              : "transparent",
            transition: "background 0.08s",
          }}
        />
      ))}

      {visibleNotes.map((note) => {
        const yOffset = (note.timeMs - currentTimeMs) * SCROLL_PX_PER_MS;
        const noteY = hitZoneY - yOffset - NOTE_H / 2;
        const laneX = note.lane * LANE_W + (LANE_W - NOTE_W) / 2;
        const color = LANE_COLORS[note.direction];
        return (
          <div
            key={note.id}
            style={{
              position: "absolute",
              left: laneX,
              top: noteY,
              width: NOTE_W,
              height: NOTE_H,
              background: color,
              borderRadius: 3,
              boxShadow: `0 0 8px ${color}, 0 0 16px ${color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 900,
              color: "rgba(0,0,0,0.7)",
              willChange: "top",
              pointerEvents: "none",
            }}
          >
            {DIR_LABELS[note.direction]}
          </div>
        );
      })}

      {DIRECTIONS.map((dir, i) => {
        const pressed = pressedKeys.has(dir);
        const color = LANE_COLORS[dir];
        return (
          <div
            key={`hz-${dir}`}
            style={{
              position: "absolute",
              left: i * LANE_W + (LANE_W - NOTE_W) / 2,
              top: hitZoneY - NOTE_H / 2,
              width: NOTE_W,
              height: NOTE_H,
              borderRadius: 3,
              border: `2px solid ${color}`,
              background: pressed ? `${color}55` : `${color}22`,
              boxShadow: pressed
                ? `0 0 14px ${LANE_GLOWS[dir]}, 0 0 28px ${LANE_GLOWS[dir]}`
                : `0 0 6px ${color}44`,
              transition: "background 0.06s, box-shadow 0.06s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 900,
              color: pressed ? "rgba(0,0,0,0.7)" : `${color}99`,
              zIndex: 2,
            }}
          >
            {DIR_LABELS[dir]}
          </div>
        );
      })}

      {feedbacks.map((fb) => (
        <div
          key={fb.id}
          style={{
            position: "absolute",
            left: fb.lane * LANE_W + LANE_W / 2,
            transform: "translateX(-50%)",
            top: hitZoneY - 36,
            color: fb.color,
            fontFamily: "'Courier New', monospace",
            fontWeight: 900,
            fontSize: 11,
            letterSpacing: "0.05em",
            textShadow: `0 0 8px ${fb.color}`,
            pointerEvents: "none",
            animation: "note-fall 0.5s ease-out forwards",
            zIndex: 10,
          }}
        >
          {fb.text}
        </div>
      ))}
    </div>
  );
}

// ─── per-player key indicators ─────────────────────────────────────────────
function KeyIndicators({
  pressedKeys,
  labels,
}: { pressedKeys: Set<NoteDirection>; labels: string[] }) {
  return (
    <div
      style={{
        display: "flex",
        width: HIGHWAY_W,
        height: 28,
        background: "rgba(0,0,0,0.7)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "0 0 4px 4px",
      }}
    >
      {DIRECTIONS.map((dir, i) => {
        const pressed = pressedKeys.has(dir);
        const color = LANE_COLORS[dir];
        return (
          <div
            key={dir}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.05em",
              color: pressed ? color : "rgba(255,255,255,0.35)",
              textShadow: pressed ? `0 0 6px ${color}` : "none",
              transition: "color 0.06s, text-shadow 0.06s",
              lineHeight: 1.2,
            }}
          >
            <span>{["◄", "▼", "▲", "►"][i]}</span>
            <span style={{ opacity: 0.6 }}>{labels[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── co-op mini HUD (per player) ───────────────────────────────────────────
function CoopHUD({
  label,
  score,
  combo,
  health,
  accentColor,
}: {
  label: string;
  score: number;
  combo: number;
  health: number;
  accentColor: string;
}) {
  return (
    <div
      style={{
        width: HIGHWAY_W,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        padding: "6px 0 4px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          className="pixel-text"
          style={{
            fontSize: 10,
            color: accentColor,
            letterSpacing: "0.12em",
            textShadow: `0 0 6px ${accentColor}88`,
          }}
        >
          {label}
        </div>
        <div
          className="pixel-text"
          style={{
            fontSize: 11,
            color: "#ffd700",
            letterSpacing: "0.06em",
            textShadow: "0 0 6px rgba(255,215,0,0.5)",
          }}
        >
          COMBO {combo}x
        </div>
      </div>
      <div
        className="pixel-text"
        style={{
          fontSize: 13,
          color: "#fff",
          letterSpacing: "0.06em",
          textAlign: "center",
          textShadow: "0 0 8px rgba(255,255,255,0.3)",
        }}
      >
        {score.toLocaleString()}
      </div>
      <HealthBar health={health} />
    </div>
  );
}

// ─── main component ────────────────────────────────────────────────────────
export function GamePlay() {
  const params = useParams({ from: "/play/$weekId/$songIndex" });
  const search = useSearch({ strict: false }) as {
    coop?: string;
    freeplay?: string;
  };
  const navigate = useNavigate();

  const isCoopMode = search.coop === "true";
  const weekId = Math.min(2, Math.max(0, Number(params.weekId))) as WeekId;
  const songIndex = Math.min(
    2,
    Math.max(0, Number(params.songIndex)),
  ) as SongIndex;

  const week = WEEKS[weekId];
  const song = week.songs[songIndex];

  const {
    score,
    health,
    combo,
    hitNotes,
    isGameOver,
    startSong,
    addHit,
    setActiveKey,
    clearActiveKey,
    coopSession,
  } = useGameStore();

  // refs for tight game loop
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const currentTimeMsRef = useRef<number>(0);
  const isPausedRef = useRef<boolean>(false);
  const pausedAtRef = useRef<number>(0);
  const notesRef = useRef<Note[]>([]);
  const hitNotesRef = useRef<Set<string>>(new Set());
  // co-op: separate hit sets per player
  const p1HitNotesRef = useRef<Set<string>>(new Set());
  const p2HitNotesRef = useRef<Set<string>>(new Set());
  const songDurationMs = song.duration * 1000;

  const [renderTime, setRenderTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [playerAnim, setPlayerAnim] = useState<AnimState>("idle");
  const [oppAnim, setOppAnim] = useState<AnimState>("idle");

  // p1 state (WASD)
  const [p1Feedbacks, setP1Feedbacks] = useState<FeedbackItem[]>([]);
  const [p1PressedKeys, setP1PressedKeys] = useState<Set<NoteDirection>>(
    new Set(),
  );
  const p1PressedKeysRef = useRef<Set<NoteDirection>>(new Set());

  // p2 state (Arrows)
  const [p2Feedbacks, setP2Feedbacks] = useState<FeedbackItem[]>([]);
  const [p2PressedKeys, setP2PressedKeys] = useState<Set<NoteDirection>>(
    new Set(),
  );
  const p2PressedKeysRef = useRef<Set<NoteDirection>>(new Set());

  // single-player state
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [pressedKeys, setPressedKeys] = useState<Set<NoteDirection>>(new Set());
  const pressedKeysRef = useRef<Set<NoteDirection>>(new Set());

  const playerAnimTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const oppAnimTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackCountRef = useRef(0);

  // init
  // biome-ignore lint/correctness/useExhaustiveDependencies: song.bpm/song.duration/startSong stable within a route
  useEffect(() => {
    const notes = generateNotes(
      song.bpm,
      song.duration,
      weekId * 3 + songIndex,
    );
    notesRef.current = notes;
    hitNotesRef.current = new Set();
    p1HitNotesRef.current = new Set();
    p2HitNotesRef.current = new Set();
    startSong(weekId, songIndex, notes, isCoopMode);
    startTimeRef.current = performance.now();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekId, songIndex, isCoopMode]);

  // sync hitNotes ref (single-player)
  useEffect(() => {
    if (!isCoopMode) hitNotesRef.current = hitNotes;
  }, [hitNotes, isCoopMode]);

  // sync co-op hit sets
  useEffect(() => {
    if (isCoopMode) {
      p1HitNotesRef.current = coopSession.p1.hitNotes;
      p2HitNotesRef.current = coopSession.p2.hitNotes;
    }
  }, [isCoopMode, coopSession.p1.hitNotes, coopSession.p2.hitNotes]);

  // opponent beat cycling
  useEffect(() => {
    const beatMs = (60 / song.bpm) * OPP_BEAT_INTERVAL * 1000;
    const interval = setInterval(() => {
      if (isPausedRef.current) return;
      setOppAnim("sing");
      if (oppAnimTimerRef.current) clearTimeout(oppAnimTimerRef.current);
      oppAnimTimerRef.current = setTimeout(
        () => setOppAnim("idle"),
        CHAR_SING_DURATION,
      );
    }, beatMs);
    return () => {
      clearInterval(interval);
      if (oppAnimTimerRef.current) clearTimeout(oppAnimTimerRef.current);
    };
  }, [song.bpm]);

  const triggerPlayerAnim = useCallback((state: AnimState) => {
    if (playerAnimTimerRef.current) clearTimeout(playerAnimTimerRef.current);
    setPlayerAnim(state);
    const dur = state === "miss" ? CHAR_MISS_DURATION : CHAR_SING_DURATION;
    playerAnimTimerRef.current = setTimeout(() => setPlayerAnim("idle"), dur);
  }, []);

  const makeFeedbackAdder = useCallback(
    (setFn: React.Dispatch<React.SetStateAction<FeedbackItem[]>>) =>
      (lane: number, text: string, color: string) => {
        const id = `fb-${++feedbackCountRef.current}`;
        const expiresAt = Date.now() + FEEDBACK_DURATION_HIT;
        setFn((prev) => [...prev, { id, lane, text, color, expiresAt }]);
        setTimeout(
          () => setFn((prev) => prev.filter((f) => f.id !== id)),
          FEEDBACK_DURATION_HIT,
        );
      },
    [],
  );

  const addFeedbackSP = makeFeedbackAdder(setFeedbacks);
  const addFeedbackP1 = makeFeedbackAdder(setP1Feedbacks);
  const addFeedbackP2 = makeFeedbackAdder(setP2Feedbacks);

  // ─── hit logic helpers ───────────────────────────────────────────────────
  const HIT_LABELS: Record<string, string> = {
    perfect: "PERFECT!",
    good: "GOOD!",
    okay: "OKAY!",
  };
  const HIT_COLORS: Record<string, string> = {
    perfect: "#ffd700",
    good: "#4dff88",
    okay: "#5bc0eb",
  };

  const processHit = useCallback(
    (
      direction: NoteDirection,
      hitSet: React.MutableRefObject<Set<string>>,
      addFeedback: (lane: number, text: string, color: string) => void,
      playerId?: "p1" | "p2",
    ) => {
      const now = currentTimeMsRef.current;
      const notes = notesRef.current;
      const hit = hitSet.current;
      const laneIdx = DIRECTIONS.indexOf(direction);
      let bestNote: Note | null = null;
      let bestDiff = Number.POSITIVE_INFINITY;
      for (const note of notes) {
        if (note.lane !== laneIdx || hit.has(note.id)) continue;
        const diff = Math.abs(note.timeMs - now);
        if (diff < bestDiff && diff <= MISS_THRESHOLD) {
          bestDiff = diff;
          bestNote = note;
        }
      }
      if (bestNote) {
        const quality = detectHit(bestNote.timeMs, now);
        if (quality && quality !== "miss") {
          addHit(bestNote.id, quality, playerId);
          triggerPlayerAnim("sing");
          addFeedback(laneIdx, HIT_LABELS[quality], HIT_COLORS[quality]);
        }
      }
    },
    [addHit, triggerPlayerAnim],
  );

  // ─── co-op input handlers ────────────────────────────────────────────────
  const handleKeyDownCoop = useCallback(
    (e: KeyboardEvent) => {
      if (isPausedRef.current) return;
      const p1Dir = P1_KEY_MAP[e.key];
      if (p1Dir) {
        e.preventDefault();
        p1PressedKeysRef.current = new Set(p1PressedKeysRef.current).add(p1Dir);
        setP1PressedKeys(new Set(p1PressedKeysRef.current));
        setActiveKey(p1Dir);
        processHit(p1Dir, p1HitNotesRef, addFeedbackP1, "p1");
        return;
      }
      const p2Dir = P2_KEY_MAP[e.key];
      if (p2Dir) {
        e.preventDefault();
        p2PressedKeysRef.current = new Set(p2PressedKeysRef.current).add(p2Dir);
        setP2PressedKeys(new Set(p2PressedKeysRef.current));
        setActiveKey(p2Dir);
        processHit(p2Dir, p2HitNotesRef, addFeedbackP2, "p2");
      }
    },
    [processHit, setActiveKey, addFeedbackP1, addFeedbackP2],
  );

  const handleKeyUpCoop = useCallback(
    (e: KeyboardEvent) => {
      const p1Dir = P1_KEY_MAP[e.key];
      if (p1Dir) {
        e.preventDefault();
        const next = new Set(p1PressedKeysRef.current);
        next.delete(p1Dir);
        p1PressedKeysRef.current = next;
        setP1PressedKeys(new Set(next));
        clearActiveKey(p1Dir);
        return;
      }
      const p2Dir = P2_KEY_MAP[e.key];
      if (p2Dir) {
        e.preventDefault();
        const next = new Set(p2PressedKeysRef.current);
        next.delete(p2Dir);
        p2PressedKeysRef.current = next;
        setP2PressedKeys(new Set(next));
        clearActiveKey(p2Dir);
      }
    },
    [clearActiveKey],
  );

  // ─── single-player input handlers ────────────────────────────────────────
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isPausedRef.current) return;
      const SP_MAP: Record<string, NoteDirection> = {
        ...P1_KEY_MAP,
        ...P2_KEY_MAP,
      };
      const dir = SP_MAP[e.key];
      if (!dir) return;
      e.preventDefault();
      pressedKeysRef.current = new Set(pressedKeysRef.current).add(dir);
      setPressedKeys(new Set(pressedKeysRef.current));
      setActiveKey(dir);
      processHit(dir, hitNotesRef, addFeedbackSP);
    },
    [processHit, setActiveKey, addFeedbackSP],
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      const SP_MAP: Record<string, NoteDirection> = {
        ...P1_KEY_MAP,
        ...P2_KEY_MAP,
      };
      const dir = SP_MAP[e.key];
      if (!dir) return;
      e.preventDefault();
      const next = new Set(pressedKeysRef.current);
      next.delete(dir);
      pressedKeysRef.current = next;
      setPressedKeys(new Set(next));
      clearActiveKey(dir);
    },
    [clearActiveKey],
  );

  // bind input + ESC
  useEffect(() => {
    const downHandler = isCoopMode ? handleKeyDownCoop : handleKeyDown;
    const upHandler = isCoopMode ? handleKeyUpCoop : handleKeyUp;
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPaused((p) => {
          const next = !p;
          isPausedRef.current = next;
          if (next) pausedAtRef.current = performance.now();
          else startTimeRef.current += performance.now() - pausedAtRef.current;
          return next;
        });
      }
    };
    window.addEventListener("keydown", downHandler);
    window.addEventListener("keyup", upHandler);
    window.addEventListener("keydown", escHandler);
    return () => {
      window.removeEventListener("keydown", downHandler);
      window.removeEventListener("keyup", upHandler);
      window.removeEventListener("keydown", escHandler);
    };
  }, [
    isCoopMode,
    handleKeyDownCoop,
    handleKeyDown,
    handleKeyUpCoop,
    handleKeyUp,
  ]);

  // RAF game loop
  // biome-ignore lint/correctness/useExhaustiveDependencies: all mutable state accessed via refs inside loop
  useEffect(() => {
    let songEnded = false;

    const tick = () => {
      if (isPausedRef.current) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const elapsed = performance.now() - startTimeRef.current;
      currentTimeMsRef.current = elapsed;
      setRenderTime(elapsed);

      const notes = notesRef.current;

      if (isCoopMode) {
        // auto-miss passed notes for each player independently
        const p1Hit = p1HitNotesRef.current;
        const p2Hit = p2HitNotesRef.current;
        for (const note of notes) {
          if (
            !p1Hit.has(note.id) &&
            elapsed - note.timeMs > MISS_THRESHOLD + 50
          ) {
            addHit(note.id, "miss", "p1");
          }
          if (
            !p2Hit.has(note.id) &&
            elapsed - note.timeMs > MISS_THRESHOLD + 50
          ) {
            addHit(note.id, "miss", "p2");
          }
        }
        // Song completion: all notes processed by both players
        if (!songEnded && elapsed > songDurationMs) {
          const allDone = notes.every(
            (n) => p1Hit.has(n.id) && p2Hit.has(n.id),
          );
          if (allDone) {
            songEnded = true;
            const { p1, p2 } = useGameStore.getState().coopSession;
            navigate({
              to: "/results",
              search: {
                score: p1.score,
                weekId,
                songIndex,
                isFreeplay: false,
                passed: p1.health > 0 || p2.health > 0,
                coop: true,
                p1Score: p1.score,
                p2Score: p2.score,
                p1Health: p1.health,
                p2Health: p2.health,
                p1MaxCombo: p1.maxCombo,
                p2MaxCombo: p2.maxCombo,
              },
            });
            return;
          }
        }
      } else {
        // single-player auto-miss
        const hit = hitNotesRef.current;
        for (const note of notes) {
          if (hit.has(note.id)) continue;
          if (elapsed - note.timeMs > MISS_THRESHOLD + 50) {
            addHit(note.id, "miss");
            triggerPlayerAnim("miss");
            addFeedbackSP(note.lane, "MISS!", "#ff4d4d");
          }
        }
        if (!songEnded && elapsed > songDurationMs) {
          const allProcessed = notes.every((n) => hit.has(n.id));
          if (allProcessed) {
            songEnded = true;
            const finalScore = useGameStore.getState().score;
            const finalHealth = useGameStore.getState().health;
            navigate({
              to: "/results",
              search: {
                score: finalScore,
                weekId,
                songIndex,
                isFreeplay: false,
                passed: finalHealth > 0,
              },
            });
            return;
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCoopMode]);

  // game over nav (single-player)
  // biome-ignore lint/correctness/useExhaustiveDependencies: navigate/weekId/songIndex/score are stable within a session
  useEffect(() => {
    if (!isCoopMode && isGameOver) {
      cancelAnimationFrame(rafRef.current);
      navigate({
        to: "/results",
        search: { score, weekId, songIndex, isFreeplay: false, passed: false },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameOver, isCoopMode]);

  // game over nav (co-op: either player hits 0)
  // biome-ignore lint/correctness/useExhaustiveDependencies: coopSession accessed via getState in RAF
  useEffect(() => {
    if (isCoopMode && coopSession.p1.isGameOver && coopSession.p2.isGameOver) {
      cancelAnimationFrame(rafRef.current);
      const { p1, p2 } = coopSession;
      navigate({
        to: "/results",
        search: {
          score: p1.score,
          weekId,
          songIndex,
          isFreeplay: false,
          passed: false,
          coop: true,
          p1Score: p1.score,
          p2Score: p2.score,
          p1Health: p1.health,
          p2Health: p2.health,
          p1MaxCombo: p1.maxCombo,
          p2MaxCombo: p2.maxCombo,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coopSession.p1.isGameOver, coopSession.p2.isGameOver, isCoopMode]);

  const handleResume = () => {
    isPausedRef.current = false;
    startTimeRef.current += performance.now() - pausedAtRef.current;
    setIsPaused(false);
  };
  const handleQuit = () => navigate({ to: "/story" });
  const handlePauseButton = () => {
    setIsPaused((p) => {
      const next = !p;
      isPausedRef.current = next;
      if (next) pausedAtRef.current = performance.now();
      else startTimeRef.current += performance.now() - pausedAtRef.current;
      return next;
    });
  };

  const Background =
    week.backgroundTheme === "forest"
      ? ForestBackground
      : week.backgroundTheme === "space"
        ? SpaceBackground
        : CityBackground;

  const HIGHWAY_H = 480;
  const hitZoneY = Math.floor(HIGHWAY_H * HIT_ZONE_FRAC);
  const songProgress = Math.min(1, renderTime / songDurationMs);

  // ─── co-op layout ─────────────────────────────────────────────────────────
  if (isCoopMode) {
    const p1 = coopSession.p1;
    const p2 = coopSession.p2;
    // shared notes, each player has own hit set
    const sharedNotes = notesRef.current;

    return (
      <div
        data-ocid="gameplay.page"
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          userSelect: "none",
          fontFamily: "'Courier New', monospace",
        }}
      >
        <Background />

        {/* Top HUD */}
        <div
          data-ocid="gameplay.panel"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            padding: "8px 16px 6px",
            background: "rgba(0,0,0,0.78)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <button
              data-ocid="gameplay.open_modal_button"
              type="button"
              onClick={handlePauseButton}
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1.5px solid rgba(255,255,255,0.2)",
                borderRadius: 4,
                color: "#fff",
                fontFamily: "'Courier New', monospace",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.05em",
                padding: "4px 12px",
                cursor: "pointer",
              }}
            >
              {isPaused ? "▶" : "II"}
            </button>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1,
              }}
            >
              <div
                style={{
                  color: week.accentColor,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textShadow: `0 0 10px ${week.accentColor}88`,
                }}
              >
                {week.name} — {song.title}
              </div>
              <div
                style={{
                  background: "linear-gradient(90deg,#ff6b9d,#5bc0eb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: "0.2em",
                }}
              >
                ● CO-OP MODE ●
              </div>
            </div>
            {/* Song progress */}
            <div style={{ width: 80 }}>
              <div
                style={{
                  width: "100%",
                  height: 4,
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: 2,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${songProgress * 100}%`,
                    background: week.accentColor,
                    borderRadius: 2,
                    transition: "width 0.1s linear",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stage */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 5,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: 16,
            paddingTop: 70,
          }}
        >
          {/* P1 highway column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0,
            }}
          >
            <CoopHUD
              label="P1 ▸ WASD"
              score={p1.score}
              combo={p1.combo}
              health={p1.health}
              accentColor="#ff6b9d"
            />
            <NoteHighway
              notes={sharedNotes}
              hitNotes={p1HitNotesRef.current}
              currentTimeMs={renderTime}
              highwayH={HIGHWAY_H}
              hitZoneY={hitZoneY}
              pressedKeys={p1PressedKeys}
              feedbacks={p1Feedbacks}
            />
            <KeyIndicators
              pressedKeys={p1PressedKeys}
              labels={["A", "S", "W", "D"]}
            />
          </div>

          {/* Center: opponent */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingBottom: 40,
              gap: 12,
            }}
          >
            <OpponentCharacter
              type={week.opponentCharacter}
              animState={oppAnim}
              size={110}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <PlayerCharacter
                type={week.playerCharacter}
                animState={playerAnim}
                size={70}
              />
              <div
                className="pixel-text"
                style={{
                  fontSize: 11,
                  color: week.accentColor,
                  letterSpacing: "0.15em",
                  textShadow: `0 0 8px ${week.accentColor}88`,
                }}
              >
                VS
              </div>
              <PlayerCharacter
                type={week.playerCharacter}
                animState={playerAnim}
                size={70}
              />
            </div>
          </div>

          {/* P2 highway column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0,
            }}
          >
            <CoopHUD
              label="P2 ▸ ARROWS"
              score={p2.score}
              combo={p2.combo}
              health={p2.health}
              accentColor="#5bc0eb"
            />
            <NoteHighway
              notes={sharedNotes}
              hitNotes={p2HitNotesRef.current}
              currentTimeMs={renderTime}
              highwayH={HIGHWAY_H}
              hitZoneY={hitZoneY}
              pressedKeys={p2PressedKeys}
              feedbacks={p2Feedbacks}
            />
            <KeyIndicators
              pressedKeys={p2PressedKeys}
              labels={["←", "↓", "↑", "→"]}
            />
          </div>
        </div>

        {isPaused && <PauseModal onResume={handleResume} onQuit={handleQuit} />}
      </div>
    );
  }

  // ─── single-player layout ─────────────────────────────────────────────────
  return (
    <div
      data-ocid="gameplay.page"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        userSelect: "none",
        fontFamily: "'Courier New', monospace",
      }}
    >
      <Background />

      {/* HUD z=10 */}
      <div
        data-ocid="gameplay.panel"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          padding: "10px 16px 8px",
          background: "rgba(0,0,0,0.7)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            data-ocid="gameplay.open_modal_button"
            type="button"
            onClick={handlePauseButton}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1.5px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              color: "#fff",
              fontFamily: "'Courier New', monospace",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.05em",
              padding: "4px 12px",
              cursor: "pointer",
            }}
          >
            {isPaused ? "▶" : "II"}
          </button>

          <div
            style={{
              color: week.accentColor,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textShadow: `0 0 10px ${week.accentColor}88`,
              textAlign: "center",
            }}
          >
            {week.name} — {song.title}
          </div>

          <div style={{ textAlign: "right" }}>
            <div
              data-ocid="gameplay.card"
              style={{
                color: "#ffd700",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textShadow: "0 0 8px rgba(255,215,0,0.5)",
              }}
            >
              SCORE: {score.toLocaleString()}
            </div>
            <div
              style={{
                color:
                  combo >= 10 ? "#ff6b9d" : combo >= 5 ? "#4dff88" : "#aaa",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              COMBO: {combo}x
            </div>
          </div>
        </div>

        <HealthBar health={health} />

        <div
          style={{
            width: "100%",
            height: 3,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 2,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${songProgress * 100}%`,
              background: week.accentColor,
              borderRadius: 2,
              transition: "width 0.1s linear",
            }}
          />
        </div>
      </div>

      {/* Stage z=5 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 5,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 32,
          paddingTop: 80,
        }}
      >
        {/* Player */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: 20,
          }}
        >
          <PlayerCharacter
            type={week.playerCharacter}
            animState={playerAnim}
            size={100}
          />
        </div>

        {/* Note highway */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <NoteHighway
            notes={notesRef.current}
            hitNotes={hitNotes}
            currentTimeMs={renderTime}
            highwayH={HIGHWAY_H}
            hitZoneY={hitZoneY}
            pressedKeys={pressedKeys}
            feedbacks={feedbacks}
          />
          <KeyIndicators
            pressedKeys={pressedKeys}
            labels={["A/←", "S/↓", "W/↑", "D/→"]}
          />
        </div>

        {/* Opponent */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: 20,
          }}
        >
          <OpponentCharacter
            type={week.opponentCharacter}
            animState={oppAnim}
            size={100}
          />
        </div>
      </div>

      {isPaused && <PauseModal onResume={handleResume} onQuit={handleQuit} />}
    </div>
  );
}
