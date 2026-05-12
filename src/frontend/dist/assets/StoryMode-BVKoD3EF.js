import { j as jsxRuntimeExports, L as Link, r as reactExports, u as useNavigate } from "./index-LecNiWX2.js";
import { H as HumanCharacter, C as CatCharacter, S as SnailCharacter, G as GhostCharacter, D as DragonCharacter, R as RobotCharacter } from "./SnailCharacter-BRG28BAC.js";
import { W as WEEKS } from "./weeks-BFLlV9JR.js";
import { u as useGameState } from "./useGameState-MQDUqIQD.js";
import { c as createLucideIcon, A as ArrowLeft } from "./arrow-left-CYvGeX-s.js";
import { L as Lock } from "./lock-DTK0gYGp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const PLAYER_COMPONENTS = {
  snail: SnailCharacter,
  cat: CatCharacter,
  human: HumanCharacter
};
const OPPONENT_COMPONENTS = {
  robot: RobotCharacter,
  dragon: DragonCharacter,
  ghost: GhostCharacter
};
const WEEK_SUBTITLES = ["Groove City", "Feline Frenzy", "Cosmic Apex"];
function WeekCard({
  weekIndex,
  isUnlocked
}) {
  const [showTooltip, setShowTooltip] = reactExports.useState(false);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `story.week_card.${weekIndex + 1}`,
      className: "relative flex flex-col cursor-pointer select-none transition-smooth text-left w-full",
      style: {
        borderRadius: 4,
        border: `2px solid ${isUnlocked ? accent : "#2a2a3a"}`,
        background: isUnlocked ? "linear-gradient(160deg, #0a0e1e 0%, #12162a 100%)" : "linear-gradient(160deg, #08080f 0%, #0c0c18 100%)",
        boxShadow: isUnlocked ? `0 0 18px ${accent}33, 0 4px 16px #00000066` : "0 4px 16px #00000066",
        opacity: isUnlocked ? 1 : 0.6,
        filter: isUnlocked ? "none" : "grayscale(0.6)",
        minHeight: 260,
        overflow: "hidden"
      },
      onClick: handleClick,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              height: 4,
              background: isUnlocked ? `linear-gradient(90deg, ${accent}, transparent)` : "#2a2a3a"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 pt-4 pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text text-xs font-bold tracking-widest uppercase",
                style: { color: isUnlocked ? accent : "#444" },
                children: week.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text text-lg font-bold mt-0.5",
                style: { color: isUnlocked ? "#e8eaf6" : "#383850" },
                children: WEEK_SUBTITLES[weekIndex]
              }
            )
          ] }),
          isUnlocked && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "pixel-text text-xs tracking-widest",
              style: { color: accent, opacity: 0.7 },
              children: [
                WEEKS[weekIndex].songs.length,
                " SONGS"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-end justify-between px-6 flex-1",
            style: { minHeight: 100 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PlayerChar, { size: 72, direction: "right", animState: "idle" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "pixel-text text-xs tracking-wide",
                    style: { color: isUnlocked ? accent : "#333", fontSize: 10 },
                    children: "YOU"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-base font-bold",
                  style: {
                    color: isUnlocked ? accent : "#2a2a3a",
                    letterSpacing: "0.15em"
                  },
                  children: "VS"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(OpponentChar, { size: 72, direction: "left", animState: "idle" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "pixel-text text-xs tracking-wide",
                    style: { color: isUnlocked ? "#ff6baf" : "#333", fontSize: 10 },
                    children: week.opponentCharacter.toUpperCase()
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-1 pt-3", children: week.songs.map((song, si) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 py-0.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: isUnlocked ? accent : "#333",
                    flexShrink: 0
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "pixel-text text-xs",
                  style: { color: isUnlocked ? "#9a9ab0" : "#333", fontSize: 10 },
                  children: song.title
                }
              )
            ]
          },
          `song-preview-${weekIndex * 100 + si * 17 + 5}`
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4", children: isUnlocked ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `story.play_button.${weekIndex + 1}`,
            className: "w-full pixel-text text-sm font-bold tracking-widest uppercase transition-smooth",
            style: {
              background: `linear-gradient(90deg, ${accent}33 0%, ${accent}18 100%)`,
              border: `2px solid ${accent}`,
              borderRadius: 2,
              color: accent,
              padding: "10px 0",
              letterSpacing: "0.25em",
              boxShadow: `0 0 10px ${accent}44`,
              cursor: "pointer"
            },
            onClick: (e) => {
              e.stopPropagation();
              navigate({
                to: "/story/$weekId",
                params: { weekId: String(week.id) }
              });
            },
            children: [
              "PLAY",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "inline w-4 h-4 ml-1" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full flex items-center justify-center gap-2 pixel-text text-sm font-bold tracking-widest uppercase",
            style: {
              border: "2px solid #2a2a3a",
              borderRadius: 2,
              color: "#444",
              padding: "10px 0",
              letterSpacing: "0.25em"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
              "LOCKED"
            ]
          }
        ) }),
        showTooltip && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-x-0 bottom-0 flex items-center justify-center",
            style: {
              background: "rgba(5,5,15,0.96)",
              borderTop: "1px solid #ff6baf55",
              padding: "10px 16px"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "pixel-text text-xs text-center",
                style: { color: "#ff6baf", letterSpacing: "0.05em" },
                children: [
                  "Complete ",
                  WEEKS[weekIndex > 0 ? weekIndex - 1 : 0].name,
                  " to unlock"
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function StoryMode() {
  const { isWeekUnlocked } = useGameState();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen w-full relative",
      style: {
        background: "#050a14",
        backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative z-10 flex items-center gap-4 px-6 py-5",
            style: {
              background: "linear-gradient(180deg, #090d1e 0%, transparent 100%)",
              borderBottom: "1px solid rgba(0,212,255,0.12)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/",
                  "data-ocid": "story.back_button",
                  className: "flex items-center justify-center transition-smooth",
                  style: {
                    width: 36,
                    height: 36,
                    border: "2px solid rgba(0,212,255,0.3)",
                    borderRadius: 2,
                    color: "#00d4ff"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "pixel-text font-bold tracking-widest",
                    style: {
                      fontSize: 22,
                      color: "#00d4ff",
                      textShadow: "0 0 10px rgba(0,212,255,0.7), 0 0 20px rgba(0,212,255,0.3), 3px 3px 0 #001a22",
                      letterSpacing: "0.25em"
                    },
                    children: "STORY MODE"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "pixel-text text-xs mt-0.5",
                    style: { color: "rgba(0,212,255,0.45)", letterSpacing: "0.2em" },
                    children: "BEAT ALL 3 SONGS TO UNLOCK THE NEXT WEEK"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-6 py-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: WEEKS.map((week) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            WeekCard,
            {
              weekIndex: week.id,
              isUnlocked: isWeekUnlocked(week.id)
            },
            `week-card-${week.id}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex items-center justify-center gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#00d4ff",
                    boxShadow: "0 0 6px #00d4ff"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "pixel-text text-xs",
                  style: { color: "rgba(0,212,255,0.45)", fontSize: 10 },
                  children: "UNLOCKED"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3", style: { color: "#444" } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "pixel-text text-xs",
                  style: { color: "#444", fontSize: 10 },
                  children: "LOCKED"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  StoryMode
};
