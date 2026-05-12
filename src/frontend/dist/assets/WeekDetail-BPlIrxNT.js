import { a as useParams, u as useNavigate, j as jsxRuntimeExports, L as Link } from "./index-LecNiWX2.js";
import { S as SpaceBackground, F as ForestBackground, C as CityBackground } from "./SpaceBackground-BmV1L477.js";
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
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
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
const BG_COMPONENTS = {
  city: CityBackground,
  forest: ForestBackground,
  space: SpaceBackground
};
function formatScore(score) {
  return score.toLocaleString();
}
function WeekDetail() {
  const { weekId } = useParams({ from: "/story/$weekId" });
  const navigate = useNavigate();
  const { gameState, isWeekUnlocked } = useGameState();
  const weekIndex = Number(weekId);
  const week = WEEKS[weekIndex];
  if (!week || !isWeekUnlocked(weekIndex)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen flex flex-col items-center justify-center gap-6",
        style: { background: "#050a14" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pixel-text text-xl", style: { color: "#ff6baf" }, children: "WEEK LOCKED" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/story",
              className: "pixel-text text-sm",
              style: { color: "#00d4ff" },
              children: "← BACK TO STORY MODE"
            }
          )
        ]
      }
    );
  }
  const weekStatus = gameState == null ? void 0 : gameState.weeks[weekIndex];
  const PlayerChar = PLAYER_COMPONENTS[week.playerCharacter];
  const OpponentChar = OPPONENT_COMPONENTS[week.opponentCharacter];
  const BackgroundComp = BG_COMPONENTS[week.backgroundTheme];
  const accent = week.accentColor;
  const isSongAvailable = (songIdx) => {
    var _a;
    if (songIdx === 0) return true;
    return ((_a = weekStatus == null ? void 0 : weekStatus.songs[songIdx - 1]) == null ? void 0 : _a.beaten) ?? false;
  };
  const handlePlaySong = (songIdx) => {
    if (!isSongAvailable(songIdx)) return;
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekIndex), songIndex: String(songIdx) }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen w-full relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BackgroundComp, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 z-10",
        style: {
          background: `linear-gradient(180deg,
            rgba(3,6,16,0.88) 0%,
            rgba(3,6,16,0.55) 30%,
            rgba(3,6,16,0.55) 60%,
            rgba(3,6,16,0.92) 100%)`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-20 min-h-screen flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-4 px-6 py-4",
          style: {
            borderBottom: `1px solid ${accent}22`,
            background: "rgba(3,6,16,0.7)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/story",
                "data-ocid": "week_detail.back_button",
                className: "flex items-center justify-center transition-smooth",
                style: {
                  width: 36,
                  height: 36,
                  border: `2px solid ${accent}55`,
                  borderRadius: 2,
                  color: accent
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "pixel-text font-bold tracking-widest",
                  style: {
                    fontSize: 18,
                    color: accent,
                    textShadow: `0 0 10px ${accent}88, 2px 2px 0 #000`,
                    letterSpacing: "0.2em"
                  },
                  children: week.name.toUpperCase()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "pixel-text text-xs mt-0.5",
                  style: { color: `${accent}66`, letterSpacing: "0.15em" },
                  children: [
                    week.songs.length,
                    " SONGS · ",
                    week.opponentCharacter.toUpperCase(),
                    " ",
                    "BATTLE"
                  ]
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-end justify-center gap-8 px-8 pt-6 pb-4",
          "data-ocid": "week_detail.character_stage",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-xs font-bold tracking-widest",
                  style: { color: accent, letterSpacing: "0.2em", fontSize: 10 },
                  children: "PLAYER"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PlayerChar,
                {
                  size: 140,
                  direction: "right",
                  animState: "idle",
                  isActive: true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-xs font-bold tracking-wide",
                  style: { color: accent, letterSpacing: "0.15em" },
                  children: week.playerCharacter.toUpperCase()
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex flex-col items-center justify-center mb-10",
                style: {
                  width: 60,
                  height: 60,
                  borderRadius: 4,
                  border: `2px solid ${accent}55`,
                  background: `${accent}11`
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "pixel-text font-bold",
                    style: {
                      color: accent,
                      fontSize: 18,
                      letterSpacing: "0.1em",
                      textShadow: `0 0 8px ${accent}88`
                    },
                    children: "VS"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-xs font-bold tracking-widest",
                  style: { color: "#ff6baf", letterSpacing: "0.2em", fontSize: 10 },
                  children: "OPPONENT"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                OpponentChar,
                {
                  size: 140,
                  direction: "left",
                  animState: "idle",
                  isActive: true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-xs font-bold tracking-wide",
                  style: { color: "#ff6baf", letterSpacing: "0.15em" },
                  children: week.opponentCharacter.toUpperCase()
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mx-auto w-full max-w-md px-6 pb-10 flex flex-col gap-3",
          "data-ocid": "week_detail.song_list",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text text-xs font-bold tracking-widest text-center mb-2",
                style: { color: `${accent}88`, letterSpacing: "0.25em" },
                children: "TRACK LIST"
              }
            ),
            week.songs.map((song, si) => {
              const available = isSongAvailable(si);
              const songStatus = weekStatus == null ? void 0 : weekStatus.songs[si];
              const beaten = (songStatus == null ? void 0 : songStatus.beaten) ?? false;
              const bestScore = (songStatus == null ? void 0 : songStatus.bestScore) ?? 0;
              const songOcidIdx = si + 1;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `week_detail.song_row.${songOcidIdx}`,
                  className: "flex items-center gap-3 transition-smooth",
                  style: {
                    border: `2px solid ${beaten ? `${accent}88` : available ? `${accent}44` : "#1a1a2a"}`,
                    borderRadius: 2,
                    background: beaten ? `${accent}14` : available ? "rgba(10,14,26,0.9)" : "rgba(6,6,12,0.7)",
                    padding: "12px 14px",
                    opacity: available ? 1 : 0.5
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "pixel-text text-xs font-bold flex-shrink-0",
                        style: {
                          width: 22,
                          height: 22,
                          borderRadius: 2,
                          background: beaten ? accent : available ? `${accent}33` : "#1a1a2a",
                          color: beaten ? "#000" : available ? accent : "#333",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 11
                        },
                        children: si + 1
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "pixel-text text-sm font-bold truncate",
                          style: {
                            color: beaten ? accent : available ? "#e8eaf6" : "#383850",
                            letterSpacing: "0.05em"
                          },
                          children: song.title
                        }
                      ),
                      beaten && bestScore > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3", style: { color: accent } }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: "pixel-text",
                            style: {
                              color: `${accent}99`,
                              fontSize: 10,
                              letterSpacing: "0.05em"
                            },
                            children: [
                              "BEST: ",
                              formatScore(bestScore)
                            ]
                          }
                        )
                      ] })
                    ] }),
                    beaten ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": `week_detail.play_button.${songOcidIdx}`,
                        className: "flex items-center gap-1.5 pixel-text text-xs font-bold tracking-widest uppercase transition-smooth flex-shrink-0",
                        style: {
                          background: `${accent}22`,
                          border: `1.5px solid ${accent}66`,
                          borderRadius: 2,
                          color: accent,
                          padding: "6px 12px",
                          cursor: "pointer",
                          letterSpacing: "0.15em"
                        },
                        onClick: () => handlePlaySong(si),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                          "PLAY"
                        ]
                      }
                    ) : available ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": `week_detail.play_button.${songOcidIdx}`,
                        className: "pixel-text text-xs font-bold tracking-widest uppercase transition-smooth flex-shrink-0",
                        style: {
                          background: `linear-gradient(90deg, ${accent}33, ${accent}18)`,
                          border: `1.5px solid ${accent}`,
                          borderRadius: 2,
                          color: accent,
                          padding: "6px 12px",
                          cursor: "pointer",
                          letterSpacing: "0.15em",
                          boxShadow: `0 0 8px ${accent}44`
                        },
                        onClick: () => handlePlaySong(si),
                        children: "PLAY"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        "data-ocid": `week_detail.song_locked.${songOcidIdx}`,
                        className: "flex items-center gap-1.5 pixel-text text-xs font-bold tracking-widest uppercase flex-shrink-0",
                        style: {
                          border: "1.5px solid #1a1a2a",
                          borderRadius: 2,
                          color: "#333",
                          padding: "6px 12px",
                          letterSpacing: "0.15em"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                          "LOCKED"
                        ]
                      }
                    )
                  ]
                },
                `song-row-${weekIndex}-${si * 17 + 5}`
              );
            }),
            weekStatus && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-3 px-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 h-1 rounded-full",
                  style: { background: "#1a1a2a" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-1 rounded-full transition-smooth",
                      style: {
                        width: `${weekStatus.songs.filter((s) => s.beaten).length / 3 * 100}%`,
                        background: `linear-gradient(90deg, ${accent}, ${accent}88)`,
                        boxShadow: `0 0 6px ${accent}66`
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "pixel-text text-xs flex-shrink-0",
                  style: {
                    color: `${accent}77`,
                    fontSize: 10,
                    letterSpacing: "0.1em"
                  },
                  children: [
                    weekStatus.songs.filter((s) => s.beaten).length,
                    "/3 BEATEN"
                  ]
                }
              )
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  WeekDetail
};
