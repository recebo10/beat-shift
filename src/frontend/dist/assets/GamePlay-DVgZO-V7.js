import { R as React, a as useParams, b as useSearch, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-LecNiWX2.js";
import { F as ForestBackground, S as SpaceBackground, C as CityBackground } from "./SpaceBackground-BmV1L477.js";
import { D as DragonCharacter, G as GhostCharacter, R as RobotCharacter, C as CatCharacter, H as HumanCharacter, S as SnailCharacter } from "./SnailCharacter-BRG28BAC.js";
import { W as WEEKS } from "./weeks-BFLlV9JR.js";
const HIT_WINDOWS = {
  perfect: 50,
  good: 100,
  okay: 150
};
const MISS_THRESHOLD = 200;
function detectHit(noteTimeMs, currentTimeMs) {
  const diff = Math.abs(currentTimeMs - noteTimeMs);
  if (diff <= HIT_WINDOWS.perfect) return "perfect";
  if (diff <= HIT_WINDOWS.good) return "good";
  if (diff <= HIT_WINDOWS.okay) return "okay";
  if (diff <= MISS_THRESHOLD) return "miss";
  return null;
}
const DIRECTIONS$1 = ["left", "down", "up", "right"];
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = s * 1664525 + 1013904223 & 4294967295;
    return (s >>> 0) / 4294967295;
  };
}
function generateNotes(bpm, duration, seed) {
  const rand = seededRandom(seed);
  const notes = [];
  const beatsPerSecond = bpm / 60;
  const totalBeats = beatsPerSecond * duration;
  const noteIntervalBeats = 0.5 + rand() * 0.5;
  const laneCooldowns = [0, 0, 0, 0];
  let beat = 1;
  let idx = 0;
  while (beat < totalBeats - 1) {
    const availableLanes = laneCooldowns.map((cd, i) => ({ lane: i, cd })).filter(({ cd }) => cd <= beat);
    if (availableLanes.length === 0) {
      beat += 0.5;
      continue;
    }
    const chosen = availableLanes[Math.floor(rand() * availableLanes.length)];
    const lane = chosen.lane;
    const direction = DIRECTIONS$1[lane];
    const timeMs = beat / beatsPerSecond * 1e3;
    notes.push({
      id: `note-${idx}`,
      direction,
      beat,
      timeMs,
      lane
    });
    laneCooldowns[lane] = beat + 1 + rand() * 0.5;
    beat += noteIntervalBeats * (0.75 + rand() * 0.5);
    idx++;
  }
  return notes;
}
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const api = { setState, getState, getInitialState, subscribe };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
const identity = (arg) => arg;
function useStore(api, selector = identity) {
  const slice = React.useSyncExternalStore(
    api.subscribe,
    React.useCallback(() => selector(api.getState()), [api, selector]),
    React.useCallback(() => selector(api.getInitialState()), [api, selector])
  );
  React.useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  const api = createStore(createState);
  const useBoundStore = (selector) => useStore(api, selector);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
const HIT_SCORE = {
  perfect: 350,
  good: 200,
  okay: 100,
  miss: 0
};
const HEALTH_DELTA = {
  perfect: 7,
  good: 5,
  okay: 2,
  miss: -10
};
const defaultPlayerState = {
  score: 0,
  health: 100,
  combo: 0,
  maxCombo: 0,
  hitNotes: /* @__PURE__ */ new Set(),
  isGameOver: false
};
const defaultCoopSession = {
  isCoopMode: false,
  p1: { ...defaultPlayerState, hitNotes: /* @__PURE__ */ new Set() },
  p2: { ...defaultPlayerState, hitNotes: /* @__PURE__ */ new Set() }
};
const defaultSession = {
  weekId: null,
  songIndex: null,
  score: 0,
  health: 100,
  combo: 0,
  maxCombo: 0,
  notes: [],
  hitNotes: /* @__PURE__ */ new Set(),
  activeKeys: /* @__PURE__ */ new Set(),
  lastHit: null,
  lastHitTime: 0,
  isGameOver: false,
  isSongComplete: false
};
function computeHit(player, noteId, hitQuality) {
  const hitNotes = new Set(player.hitNotes);
  hitNotes.add(noteId);
  const combo = hitQuality === "miss" ? 0 : player.combo + 1;
  const maxCombo = Math.max(player.maxCombo, combo);
  const comboBonus = hitQuality !== "miss" ? Math.floor(combo / 10) * 50 : 0;
  const points = HIT_SCORE[hitQuality] + comboBonus;
  const health = Math.max(
    0,
    Math.min(100, player.health + HEALTH_DELTA[hitQuality])
  );
  return {
    hitNotes,
    combo,
    maxCombo,
    score: player.score + points,
    health,
    isGameOver: health <= 0
  };
}
const useGameStore = create((set) => ({
  ...defaultSession,
  coopSession: { ...defaultCoopSession },
  startSong: (weekId, songIndex, notes, coop = false) => set({
    ...defaultSession,
    weekId,
    songIndex,
    notes,
    health: 100,
    hitNotes: /* @__PURE__ */ new Set(),
    activeKeys: /* @__PURE__ */ new Set(),
    coopSession: {
      isCoopMode: coop,
      p1: { ...defaultPlayerState, hitNotes: /* @__PURE__ */ new Set() },
      p2: { ...defaultPlayerState, hitNotes: /* @__PURE__ */ new Set() }
    }
  }),
  updateScore: (points) => set((s) => ({ score: s.score + points })),
  updateHealth: (delta) => set((s) => {
    const health = Math.max(0, Math.min(100, s.health + delta));
    return { health, isGameOver: health <= 0 };
  }),
  addHit: (noteId, hitQuality, playerId) => set((s) => {
    if (s.coopSession.isCoopMode && playerId) {
      const player = s.coopSession[playerId];
      const updated = computeHit(player, noteId, hitQuality);
      return {
        coopSession: {
          ...s.coopSession,
          [playerId]: updated
        }
      };
    }
    const hitNotes = new Set(s.hitNotes);
    hitNotes.add(noteId);
    const combo = hitQuality === "miss" ? 0 : s.combo + 1;
    const maxCombo = Math.max(s.maxCombo, combo);
    const comboBonus = hitQuality !== "miss" ? Math.floor(combo / 10) * 50 : 0;
    const points = HIT_SCORE[hitQuality] + comboBonus;
    const health = Math.max(
      0,
      Math.min(100, s.health + HEALTH_DELTA[hitQuality])
    );
    return {
      hitNotes,
      combo,
      maxCombo,
      score: s.score + points,
      health,
      isGameOver: health <= 0,
      lastHit: hitQuality,
      lastHitTime: Date.now()
    };
  }),
  setActiveKey: (direction) => set((s) => {
    const activeKeys = new Set(s.activeKeys);
    activeKeys.add(direction);
    return { activeKeys };
  }),
  clearActiveKey: (direction) => set((s) => {
    const activeKeys = new Set(s.activeKeys);
    activeKeys.delete(direction);
    return { activeKeys };
  }),
  endSong: () => set({ isSongComplete: true }),
  resetSession: () => set({
    ...defaultSession,
    hitNotes: /* @__PURE__ */ new Set(),
    activeKeys: /* @__PURE__ */ new Set(),
    coopSession: { ...defaultCoopSession }
  })
}));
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
const LANE_COLORS = {
  left: "#ff6b9d",
  down: "#5bc0eb",
  up: "#90ee90",
  right: "#ff6347"
};
const LANE_GLOWS = {
  left: "rgba(255,107,157,0.7)",
  down: "rgba(91,192,235,0.7)",
  up: "rgba(144,238,144,0.7)",
  right: "rgba(255,99,71,0.7)"
};
const DIRECTIONS = ["left", "down", "up", "right"];
const DIR_LABELS = {
  left: "◄",
  down: "▼",
  up: "▲",
  right: "►"
};
const P1_KEY_MAP = {
  a: "left",
  A: "left",
  s: "down",
  S: "down",
  w: "up",
  W: "up",
  d: "right",
  D: "right"
};
const P2_KEY_MAP = {
  ArrowLeft: "left",
  ArrowDown: "down",
  ArrowUp: "up",
  ArrowRight: "right"
};
function PlayerCharacter({
  type,
  animState,
  size
}) {
  const props = { size, animState, direction: "right" };
  if (type === "cat") return /* @__PURE__ */ jsxRuntimeExports.jsx(CatCharacter, { ...props });
  if (type === "human") return /* @__PURE__ */ jsxRuntimeExports.jsx(HumanCharacter, { ...props });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SnailCharacter, { ...props });
}
function OpponentCharacter({
  type,
  animState,
  size
}) {
  const props = { size, animState, direction: "left" };
  if (type === "dragon") return /* @__PURE__ */ jsxRuntimeExports.jsx(DragonCharacter, { ...props });
  if (type === "ghost") return /* @__PURE__ */ jsxRuntimeExports.jsx(GhostCharacter, { ...props });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RobotCharacter, { ...props });
}
function HealthBar({ health, label }) {
  const color = health > 50 ? "#4dff88" : health > 25 ? "#ffd700" : "#ff4d4d";
  const glow = health > 50 ? "rgba(77,255,136,0.5)" : health > 25 ? "rgba(255,215,0,0.5)" : "rgba(255,77,77,0.5)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { width: "100%" }, children: [
    label && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          color: "#aabbcc",
          fontSize: 9,
          letterSpacing: "0.08em",
          marginBottom: 2,
          fontFamily: "'Courier New',monospace",
          fontWeight: 700
        },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "gameplay.health_bar",
        style: {
          width: "100%",
          height: 10,
          background: "rgba(0,0,0,0.6)",
          borderRadius: 5,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.15)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              height: "100%",
              width: `${health}%`,
              background: color,
              boxShadow: `0 0 8px ${glow}`,
              transition: "width 0.15s ease, background 0.3s ease",
              borderRadius: 5
            }
          }
        )
      }
    )
  ] });
}
function PauseModal({
  onResume,
  onQuit
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "gameplay.dialog",
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(4px)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "rgba(10,15,35,0.97)",
            border: "2px solid rgba(0,212,255,0.5)",
            borderRadius: 8,
            padding: "40px 56px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            boxShadow: "0 0 40px rgba(0,212,255,0.15), 0 16px 48px rgba(0,0,0,0.6)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text",
                style: { fontSize: 32, color: "#00d4ff", letterSpacing: "0.25em" },
                children: "PAUSED"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "data-ocid": "gameplay.confirm_button",
                type: "button",
                onClick: onResume,
                style: {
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
                  width: 160
                },
                children: "▶ RESUME"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "data-ocid": "gameplay.cancel_button",
                type: "button",
                onClick: onQuit,
                style: {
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
                  width: 160
                },
                children: "✕ QUIT"
              }
            )
          ]
        }
      )
    }
  );
}
function hexToRgb(hex) {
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
  feedbacks
}) {
  const visibleNotes = notes.filter((n) => {
    if (hitNotes.has(n.id)) return false;
    const yOffset = (n.timeMs - currentTimeMs) * SCROLL_PX_PER_MS;
    const noteY = hitZoneY - yOffset;
    return noteY > -NOTE_H * 2 && noteY < highwayH + NOTE_H;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "gameplay.canvas_target",
      style: {
        position: "relative",
        width: HIGHWAY_W,
        height: highwayH,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 4,
        background: "rgba(0,0,0,0.55)"
      },
      children: [
        DIRECTIONS.map((dir, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: 0,
              left: i * LANE_W,
              width: LANE_W,
              height: "100%",
              borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
              background: pressedKeys.has(dir) ? `rgba(${hexToRgb(LANE_COLORS[dir])},0.18)` : "transparent",
              transition: "background 0.08s"
            }
          },
          dir
        )),
        visibleNotes.map((note) => {
          const yOffset = (note.timeMs - currentTimeMs) * SCROLL_PX_PER_MS;
          const noteY = hitZoneY - yOffset - NOTE_H / 2;
          const laneX = note.lane * LANE_W + (LANE_W - NOTE_W) / 2;
          const color = LANE_COLORS[note.direction];
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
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
                pointerEvents: "none"
              },
              children: DIR_LABELS[note.direction]
            },
            note.id
          );
        }),
        DIRECTIONS.map((dir, i) => {
          const pressed = pressedKeys.has(dir);
          const color = LANE_COLORS[dir];
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                position: "absolute",
                left: i * LANE_W + (LANE_W - NOTE_W) / 2,
                top: hitZoneY - NOTE_H / 2,
                width: NOTE_W,
                height: NOTE_H,
                borderRadius: 3,
                border: `2px solid ${color}`,
                background: pressed ? `${color}55` : `${color}22`,
                boxShadow: pressed ? `0 0 14px ${LANE_GLOWS[dir]}, 0 0 28px ${LANE_GLOWS[dir]}` : `0 0 6px ${color}44`,
                transition: "background 0.06s, box-shadow 0.06s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 900,
                color: pressed ? "rgba(0,0,0,0.7)" : `${color}99`,
                zIndex: 2
              },
              children: DIR_LABELS[dir]
            },
            `hz-${dir}`
          );
        }),
        feedbacks.map((fb) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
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
              zIndex: 10
            },
            children: fb.text
          },
          fb.id
        ))
      ]
    }
  );
}
function KeyIndicators({
  pressedKeys,
  labels
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      style: {
        display: "flex",
        width: HIGHWAY_W,
        height: 28,
        background: "rgba(0,0,0,0.7)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "0 0 4px 4px"
      },
      children: DIRECTIONS.map((dir, i) => {
        const pressed = pressedKeys.has(dir);
        const color = LANE_COLORS[dir];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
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
              lineHeight: 1.2
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ["◄", "▼", "▲", "►"][i] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: 0.6 }, children: labels[i] })
            ]
          },
          dir
        );
      })
    }
  );
}
function CoopHUD({
  label,
  score,
  combo,
  health,
  accentColor
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        width: HIGHWAY_W,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        padding: "6px 0 4px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text",
                  style: {
                    fontSize: 10,
                    color: accentColor,
                    letterSpacing: "0.12em",
                    textShadow: `0 0 6px ${accentColor}88`
                  },
                  children: label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "pixel-text",
                  style: {
                    fontSize: 11,
                    color: "#ffd700",
                    letterSpacing: "0.06em",
                    textShadow: "0 0 6px rgba(255,215,0,0.5)"
                  },
                  children: [
                    "COMBO ",
                    combo,
                    "x"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pixel-text",
            style: {
              fontSize: 13,
              color: "#fff",
              letterSpacing: "0.06em",
              textAlign: "center",
              textShadow: "0 0 8px rgba(255,255,255,0.3)"
            },
            children: score.toLocaleString()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(HealthBar, { health })
      ]
    }
  );
}
function GamePlay() {
  const params = useParams({ from: "/play/$weekId/$songIndex" });
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const isCoopMode = search.coop === "true";
  const weekId = Math.min(2, Math.max(0, Number(params.weekId)));
  const songIndex = Math.min(
    2,
    Math.max(0, Number(params.songIndex))
  );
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
    coopSession
  } = useGameStore();
  const rafRef = reactExports.useRef(0);
  const startTimeRef = reactExports.useRef(0);
  const currentTimeMsRef = reactExports.useRef(0);
  const isPausedRef = reactExports.useRef(false);
  const pausedAtRef = reactExports.useRef(0);
  const notesRef = reactExports.useRef([]);
  const hitNotesRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const p1HitNotesRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const p2HitNotesRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const songDurationMs = song.duration * 1e3;
  const [renderTime, setRenderTime] = reactExports.useState(0);
  const [isPaused, setIsPaused] = reactExports.useState(false);
  const [playerAnim, setPlayerAnim] = reactExports.useState("idle");
  const [oppAnim, setOppAnim] = reactExports.useState("idle");
  const [p1Feedbacks, setP1Feedbacks] = reactExports.useState([]);
  const [p1PressedKeys, setP1PressedKeys] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const p1PressedKeysRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const [p2Feedbacks, setP2Feedbacks] = reactExports.useState([]);
  const [p2PressedKeys, setP2PressedKeys] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const p2PressedKeysRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const [feedbacks, setFeedbacks] = reactExports.useState([]);
  const [pressedKeys, setPressedKeys] = reactExports.useState(/* @__PURE__ */ new Set());
  const pressedKeysRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const playerAnimTimerRef = reactExports.useRef(null);
  const oppAnimTimerRef = reactExports.useRef(null);
  const feedbackCountRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const notes = generateNotes(
      song.bpm,
      song.duration,
      weekId * 3 + songIndex
    );
    notesRef.current = notes;
    hitNotesRef.current = /* @__PURE__ */ new Set();
    p1HitNotesRef.current = /* @__PURE__ */ new Set();
    p2HitNotesRef.current = /* @__PURE__ */ new Set();
    startSong(weekId, songIndex, notes, isCoopMode);
    startTimeRef.current = performance.now();
  }, [weekId, songIndex, isCoopMode]);
  reactExports.useEffect(() => {
    if (!isCoopMode) hitNotesRef.current = hitNotes;
  }, [hitNotes, isCoopMode]);
  reactExports.useEffect(() => {
    if (isCoopMode) {
      p1HitNotesRef.current = coopSession.p1.hitNotes;
      p2HitNotesRef.current = coopSession.p2.hitNotes;
    }
  }, [isCoopMode, coopSession.p1.hitNotes, coopSession.p2.hitNotes]);
  reactExports.useEffect(() => {
    const beatMs = 60 / song.bpm * OPP_BEAT_INTERVAL * 1e3;
    const interval = setInterval(() => {
      if (isPausedRef.current) return;
      setOppAnim("sing");
      if (oppAnimTimerRef.current) clearTimeout(oppAnimTimerRef.current);
      oppAnimTimerRef.current = setTimeout(
        () => setOppAnim("idle"),
        CHAR_SING_DURATION
      );
    }, beatMs);
    return () => {
      clearInterval(interval);
      if (oppAnimTimerRef.current) clearTimeout(oppAnimTimerRef.current);
    };
  }, [song.bpm]);
  const triggerPlayerAnim = reactExports.useCallback((state) => {
    if (playerAnimTimerRef.current) clearTimeout(playerAnimTimerRef.current);
    setPlayerAnim(state);
    const dur = state === "miss" ? CHAR_MISS_DURATION : CHAR_SING_DURATION;
    playerAnimTimerRef.current = setTimeout(() => setPlayerAnim("idle"), dur);
  }, []);
  const makeFeedbackAdder = reactExports.useCallback(
    (setFn) => (lane, text, color) => {
      const id = `fb-${++feedbackCountRef.current}`;
      const expiresAt = Date.now() + FEEDBACK_DURATION_HIT;
      setFn((prev) => [...prev, { id, lane, text, color, expiresAt }]);
      setTimeout(
        () => setFn((prev) => prev.filter((f) => f.id !== id)),
        FEEDBACK_DURATION_HIT
      );
    },
    []
  );
  const addFeedbackSP = makeFeedbackAdder(setFeedbacks);
  const addFeedbackP1 = makeFeedbackAdder(setP1Feedbacks);
  const addFeedbackP2 = makeFeedbackAdder(setP2Feedbacks);
  const HIT_LABELS = {
    perfect: "PERFECT!",
    good: "GOOD!",
    okay: "OKAY!"
  };
  const HIT_COLORS = {
    perfect: "#ffd700",
    good: "#4dff88",
    okay: "#5bc0eb"
  };
  const processHit = reactExports.useCallback(
    (direction, hitSet, addFeedback, playerId) => {
      const now = currentTimeMsRef.current;
      const notes = notesRef.current;
      const hit = hitSet.current;
      const laneIdx = DIRECTIONS.indexOf(direction);
      let bestNote = null;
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
    [addHit, triggerPlayerAnim]
  );
  const handleKeyDownCoop = reactExports.useCallback(
    (e) => {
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
    [processHit, setActiveKey, addFeedbackP1, addFeedbackP2]
  );
  const handleKeyUpCoop = reactExports.useCallback(
    (e) => {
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
    [clearActiveKey]
  );
  const handleKeyDown = reactExports.useCallback(
    (e) => {
      if (isPausedRef.current) return;
      const SP_MAP = {
        ...P1_KEY_MAP,
        ...P2_KEY_MAP
      };
      const dir = SP_MAP[e.key];
      if (!dir) return;
      e.preventDefault();
      pressedKeysRef.current = new Set(pressedKeysRef.current).add(dir);
      setPressedKeys(new Set(pressedKeysRef.current));
      setActiveKey(dir);
      processHit(dir, hitNotesRef, addFeedbackSP);
    },
    [processHit, setActiveKey, addFeedbackSP]
  );
  const handleKeyUp = reactExports.useCallback(
    (e) => {
      const SP_MAP = {
        ...P1_KEY_MAP,
        ...P2_KEY_MAP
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
    [clearActiveKey]
  );
  reactExports.useEffect(() => {
    const downHandler = isCoopMode ? handleKeyDownCoop : handleKeyDown;
    const upHandler = isCoopMode ? handleKeyUpCoop : handleKeyUp;
    const escHandler = (e) => {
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
    handleKeyUp
  ]);
  reactExports.useEffect(() => {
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
        const p1Hit = p1HitNotesRef.current;
        const p2Hit = p2HitNotesRef.current;
        for (const note of notes) {
          if (!p1Hit.has(note.id) && elapsed - note.timeMs > MISS_THRESHOLD + 50) {
            addHit(note.id, "miss", "p1");
          }
          if (!p2Hit.has(note.id) && elapsed - note.timeMs > MISS_THRESHOLD + 50) {
            addHit(note.id, "miss", "p2");
          }
        }
        if (!songEnded && elapsed > songDurationMs) {
          const allDone = notes.every(
            (n) => p1Hit.has(n.id) && p2Hit.has(n.id)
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
                p2MaxCombo: p2.maxCombo
              }
            });
            return;
          }
        }
      } else {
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
                passed: finalHealth > 0
              }
            });
            return;
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isCoopMode]);
  reactExports.useEffect(() => {
    if (!isCoopMode && isGameOver) {
      cancelAnimationFrame(rafRef.current);
      navigate({
        to: "/results",
        search: { score, weekId, songIndex, isFreeplay: false, passed: false }
      });
    }
  }, [isGameOver, isCoopMode]);
  reactExports.useEffect(() => {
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
          p2MaxCombo: p2.maxCombo
        }
      });
    }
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
  const Background = week.backgroundTheme === "forest" ? ForestBackground : week.backgroundTheme === "space" ? SpaceBackground : CityBackground;
  const HIGHWAY_H = 480;
  const hitZoneY = Math.floor(HIGHWAY_H * HIT_ZONE_FRAC);
  const songProgress = Math.min(1, renderTime / songDurationMs);
  if (isCoopMode) {
    const p1 = coopSession.p1;
    const p2 = coopSession.p2;
    const sharedNotes = notesRef.current;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "gameplay.page",
        style: {
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          userSelect: "none",
          fontFamily: "'Courier New', monospace"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Background, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "gameplay.panel",
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 10,
                padding: "8px 16px 6px",
                background: "rgba(0,0,0,0.78)",
                borderBottom: "1px solid rgba(255,255,255,0.08)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 4
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        "data-ocid": "gameplay.open_modal_button",
                        type: "button",
                        onClick: handlePauseButton,
                        style: {
                          background: "rgba(255,255,255,0.08)",
                          border: "1.5px solid rgba(255,255,255,0.2)",
                          borderRadius: 4,
                          color: "#fff",
                          fontFamily: "'Courier New', monospace",
                          fontSize: 13,
                          fontWeight: 700,
                          letterSpacing: "0.05em",
                          padding: "4px 12px",
                          cursor: "pointer"
                        },
                        children: isPaused ? "▶" : "II"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 1
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                color: week.accentColor,
                                fontSize: 13,
                                fontWeight: 700,
                                letterSpacing: "0.12em",
                                textShadow: `0 0 10px ${week.accentColor}88`
                              },
                              children: [
                                week.name,
                                " — ",
                                song.title
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                background: "linear-gradient(90deg,#ff6b9d,#5bc0eb)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                fontSize: 10,
                                fontWeight: 900,
                                letterSpacing: "0.2em"
                              },
                              children: "● CO-OP MODE ●"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 80 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          width: "100%",
                          height: 4,
                          background: "rgba(255,255,255,0.1)",
                          borderRadius: 2
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              height: "100%",
                              width: `${songProgress * 100}%`,
                              background: week.accentColor,
                              borderRadius: 2,
                              transition: "width 0.1s linear"
                            }
                          }
                        )
                      }
                    ) })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                position: "absolute",
                inset: 0,
                zIndex: 5,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: 16,
                paddingTop: 70
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 0
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CoopHUD,
                        {
                          label: "P1 ▸ WASD",
                          score: p1.score,
                          combo: p1.combo,
                          health: p1.health,
                          accentColor: "#ff6b9d"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        NoteHighway,
                        {
                          notes: sharedNotes,
                          hitNotes: p1HitNotesRef.current,
                          currentTimeMs: renderTime,
                          highwayH: HIGHWAY_H,
                          hitZoneY,
                          pressedKeys: p1PressedKeys,
                          feedbacks: p1Feedbacks
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        KeyIndicators,
                        {
                          pressedKeys: p1PressedKeys,
                          labels: ["A", "S", "W", "D"]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      paddingBottom: 40,
                      gap: 12
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        OpponentCharacter,
                        {
                          type: week.opponentCharacter,
                          animState: oppAnim,
                          size: 110
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 20 }, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          PlayerCharacter,
                          {
                            type: week.playerCharacter,
                            animState: playerAnim,
                            size: 70
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "pixel-text",
                            style: {
                              fontSize: 11,
                              color: week.accentColor,
                              letterSpacing: "0.15em",
                              textShadow: `0 0 8px ${week.accentColor}88`
                            },
                            children: "VS"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          PlayerCharacter,
                          {
                            type: week.playerCharacter,
                            animState: playerAnim,
                            size: 70
                          }
                        )
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 0
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CoopHUD,
                        {
                          label: "P2 ▸ ARROWS",
                          score: p2.score,
                          combo: p2.combo,
                          health: p2.health,
                          accentColor: "#5bc0eb"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        NoteHighway,
                        {
                          notes: sharedNotes,
                          hitNotes: p2HitNotesRef.current,
                          currentTimeMs: renderTime,
                          highwayH: HIGHWAY_H,
                          hitZoneY,
                          pressedKeys: p2PressedKeys,
                          feedbacks: p2Feedbacks
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        KeyIndicators,
                        {
                          pressedKeys: p2PressedKeys,
                          labels: ["←", "↓", "↑", "→"]
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          isPaused && /* @__PURE__ */ jsxRuntimeExports.jsx(PauseModal, { onResume: handleResume, onQuit: handleQuit })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "gameplay.page",
      style: {
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        userSelect: "none",
        fontFamily: "'Courier New', monospace"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Background, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "gameplay.panel",
            style: {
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
              gap: 6
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        "data-ocid": "gameplay.open_modal_button",
                        type: "button",
                        onClick: handlePauseButton,
                        style: {
                          background: "rgba(255,255,255,0.08)",
                          border: "1.5px solid rgba(255,255,255,0.2)",
                          borderRadius: 4,
                          color: "#fff",
                          fontFamily: "'Courier New', monospace",
                          fontSize: 13,
                          fontWeight: 700,
                          letterSpacing: "0.05em",
                          padding: "4px 12px",
                          cursor: "pointer"
                        },
                        children: isPaused ? "▶" : "II"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          color: week.accentColor,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textShadow: `0 0 10px ${week.accentColor}88`,
                          textAlign: "center"
                        },
                        children: [
                          week.name,
                          " — ",
                          song.title
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "right" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          "data-ocid": "gameplay.card",
                          style: {
                            color: "#ffd700",
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textShadow: "0 0 8px rgba(255,215,0,0.5)"
                          },
                          children: [
                            "SCORE: ",
                            score.toLocaleString()
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: {
                            color: combo >= 10 ? "#ff6b9d" : combo >= 5 ? "#4dff88" : "#aaa",
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: "0.08em"
                          },
                          children: [
                            "COMBO: ",
                            combo,
                            "x"
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(HealthBar, { health }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: "100%",
                    height: 3,
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: 2
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        height: "100%",
                        width: `${songProgress * 100}%`,
                        background: week.accentColor,
                        borderRadius: 2,
                        transition: "width 0.1s linear"
                      }
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 5,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              paddingBottom: 32,
              paddingTop: 80
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    flex: 1,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                    paddingBottom: 20
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PlayerCharacter,
                    {
                      type: week.playerCharacter,
                      animState: playerAnim,
                      size: 100
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NoteHighway,
                      {
                        notes: notesRef.current,
                        hitNotes,
                        currentTimeMs: renderTime,
                        highwayH: HIGHWAY_H,
                        hitZoneY,
                        pressedKeys,
                        feedbacks
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      KeyIndicators,
                      {
                        pressedKeys,
                        labels: ["A/←", "S/↓", "W/↑", "D/→"]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    flex: 1,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                    paddingBottom: 20
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    OpponentCharacter,
                    {
                      type: week.opponentCharacter,
                      animState: oppAnim,
                      size: 100
                    }
                  )
                }
              )
            ]
          }
        ),
        isPaused && /* @__PURE__ */ jsxRuntimeExports.jsx(PauseModal, { onResume: handleResume, onQuit: handleQuit })
      ]
    }
  );
}
export {
  GamePlay
};
