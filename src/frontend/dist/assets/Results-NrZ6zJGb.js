import { u as useNavigate, b as useSearch, r as reactExports, j as jsxRuntimeExports } from "./index-LecNiWX2.js";
import { W as WEEKS } from "./weeks-BFLlV9JR.js";
import { u as useGameState } from "./useGameState-MQDUqIQD.js";
function SkullArt() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex flex-col items-center gap-0 select-none",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "pixel-text",
          style: {
            fontSize: "clamp(2rem, 6vw, 4rem)",
            lineHeight: 1.1,
            color: "#ff4444",
            textShadow: "0 0 12px rgba(255,68,68,0.8), 0 0 24px rgba(255,68,68,0.4)",
            fontFamily: "monospace",
            whiteSpace: "pre"
          },
          children: "💀"
        }
      )
    }
  );
}
function UnlockBadge({ weekName, color }) {
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "pixel-text text-center mt-4 transition-all duration-700",
      style: {
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1) translateY(0)" : "scale(0.7) translateY(16px)",
        color,
        textShadow: `0 0 16px ${color}cc, 0 0 32px ${color}66`,
        fontSize: "clamp(1rem, 3vw, 1.5rem)",
        letterSpacing: "0.12em",
        padding: "0.5rem 1.5rem",
        border: `2px solid ${color}`,
        borderRadius: "4px",
        background: `${color}18`
      },
      children: [
        "🔓 ",
        weekName.toUpperCase(),
        " UNLOCKED!"
      ]
    }
  );
}
function ScoreStat({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "pixel-text",
        style: {
          color: "#88aacc",
          fontSize: "0.75rem",
          letterSpacing: "0.1em"
        },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "pixel-text",
        style: {
          color: "#ffffff",
          fontSize: "1.1rem",
          letterSpacing: "0.08em"
        },
        children: value
      }
    )
  ] });
}
const getRank = (s) => {
  if (s >= 1e4) return { label: "S", color: "#ffd700" };
  if (s >= 7e3) return { label: "A", color: "#4dff88" };
  if (s >= 4e3) return { label: "B", color: "#4da6ff" };
  if (s >= 2e3) return { label: "C", color: "#ff6baf" };
  return { label: "D", color: "#ff4444" };
};
function CoopPlayerCard({
  playerLabel,
  playerColor,
  score,
  maxCombo,
  health,
  visible
}) {
  const rank = getRank(score);
  const passed = health > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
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
        transition: "all 0.55s ease"
      },
      "data-ocid": `results.coop_${playerLabel.replace(/\s/g, "_").toLowerCase()}_card`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pixel-text",
            style: {
              fontSize: 11,
              color: playerColor,
              letterSpacing: "0.2em",
              textShadow: `0 0 8px ${playerColor}88`
            },
            children: playerLabel.toUpperCase()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pixel-text",
            style: {
              fontSize: "2.8rem",
              color: rank.color,
              textShadow: `0 0 14px ${rank.color}cc`,
              lineHeight: 1,
              fontWeight: 700
            },
            children: rank.label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pixel-text",
            style: {
              fontSize: "1.4rem",
              color: "#ffffff",
              textShadow: "0 0 6px rgba(255,255,255,0.35)",
              letterSpacing: "0.06em"
            },
            children: score.toLocaleString()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreStat, { label: "MAX COMBO", value: `${maxCombo}x` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreStat, { label: "HEALTH", value: `${Math.round(health)}%` })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pixel-text",
            style: {
              fontSize: 10,
              color: passed ? "#4dff88" : "#ff4d4d",
              letterSpacing: "0.1em",
              textShadow: passed ? "0 0 8px #4dff8866" : "0 0 8px #ff4d4d66"
            },
            children: passed ? "✓ SURVIVED" : "✗ KO"
          }
        )
      ]
    }
  );
}
function Results() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const score = Number(search.score ?? "0");
  const weekId = Number(search.weekId ?? "0");
  const songIndex = Number(search.songIndex ?? "0");
  const isFreeplay = search.isFreeplay === "true";
  const passed = search.passed === "true";
  const isCoopMode = search.coop === "true";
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
  const recorded = reactExports.useRef(false);
  const isLastSong = songIndex === 2;
  const nextWeekId = weekId + 1;
  const nextWeekExists = nextWeekId <= 2;
  const nextWeekDef = nextWeekExists ? WEEKS[nextWeekId] : null;
  const allSongsBeaten = (() => {
    if (!passed) return false;
    if (!gameState) return isLastSong;
    const weekStatus = gameState.weeks[weekId];
    const prevBeaten = weekStatus.songs.filter(
      (s, i) => i !== songIndex && s.beaten
    ).length;
    return prevBeaten === 2 && passed;
  })();
  const weekJustCompleted = !isFreeplay && passed && isLastSong && allSongsBeaten;
  const newWeekUnlocked = weekJustCompleted && nextWeekExists;
  reactExports.useEffect(() => {
    if (!isFreeplay && passed && !recorded.current) {
      recorded.current = true;
      recordSongComplete(
        weekId,
        songIndex,
        isCoopMode ? Math.max(p1Score, p2Score) : score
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
    p2Score
  ]);
  const [scoreVisible, setScoreVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setScoreVisible(true), 100);
    return () => clearTimeout(t);
  }, []);
  function handleRetry() {
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekId), songIndex: String(songIndex) },
      search: isCoopMode ? { coop: "true" } : {}
    });
  }
  function handleBackToWeek() {
    navigate({ to: "/story/$weekId", params: { weekId: String(weekId) } });
  }
  function handleNextSong() {
    const next = songIndex + 1;
    navigate({
      to: "/play/$weekId/$songIndex",
      params: { weekId: String(weekId), songIndex: String(next) },
      search: isCoopMode ? { coop: "true" } : {}
    });
  }
  function handleMainMenu() {
    navigate({ to: "/" });
  }
  const rank = getRank(score);
  const btnBase = {
    background: "transparent",
    color: "#ccddee",
    border: "2px solid #334455",
    borderRadius: "4px",
    fontSize: "0.9rem",
    letterSpacing: "0.1em",
    cursor: "pointer"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col items-center justify-center relative overflow-hidden",
      style: { background: "#050a1a" },
      "data-ocid": "results.page",
      children: [
        passed && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: `radial-gradient(ellipse 60% 40% at 50% 20%, ${accentColor}22 0%, transparent 70%)`
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-0 right-0 pointer-events-none",
              style: {
                background: `radial-gradient(ellipse 80% 30% at 50% 100%, ${accentColor}15 0%, transparent 70%)`
              }
            }
          )
        ] }),
        !passed && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 40% at 50% 20%, rgba(255,68,68,0.18) 0%, transparent 70%)"
            }
          }
        ),
        isCoopMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 30% at 30% 80%, rgba(255,107,157,0.1) 0%, transparent 60%), radial-gradient(ellipse 70% 30% at 70% 80%, rgba(91,192,235,0.1) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none pixel-grid opacity-30",
            style: { zIndex: 0 }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative z-10 flex flex-col items-center gap-6 w-full max-w-2xl px-6 py-10",
            "data-ocid": "results.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-center transition-all duration-500",
                  style: {
                    opacity: scoreVisible ? 1 : 0,
                    transform: scoreVisible ? "translateY(0)" : "translateY(-24px)",
                    fontSize: "clamp(2rem, 8vw, 4rem)",
                    letterSpacing: "0.15em",
                    fontWeight: 700,
                    color: passed ? accentColor : "#ff4444",
                    textShadow: passed ? `0 0 12px ${accentColor}cc, 0 0 28px ${accentColor}88, 4px 4px 0 #001122` : "0 0 12px rgba(255,68,68,0.9), 0 0 28px rgba(255,68,68,0.5), 4px 4px 0 #330000"
                  },
                  "data-ocid": "results.status",
                  children: passed ? "✦ CLEARED! ✦" : "GAME OVER"
                }
              ),
              !passed && /* @__PURE__ */ jsxRuntimeExports.jsx(SkullArt, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-ocid": "results.song_info", children: [
                isCoopMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "pixel-text",
                    style: {
                      background: "linear-gradient(90deg,#ff6b9d,#5bc0eb)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontSize: "0.7rem",
                      letterSpacing: "0.2em",
                      marginBottom: 2
                    },
                    children: "CO-OP MODE"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "pixel-text",
                    style: {
                      color: "#aaccee",
                      fontSize: "0.85rem",
                      letterSpacing: "0.12em",
                      marginBottom: "2px"
                    },
                    children: week.name.toUpperCase()
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "pixel-text",
                    style: {
                      color: "#ffffff",
                      fontSize: "1.1rem",
                      letterSpacing: "0.08em"
                    },
                    children: song.title
                  }
                )
              ] }),
              isCoopMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "w-full flex gap-4",
                  style: {
                    opacity: scoreVisible ? 1 : 0,
                    transition: "opacity 0.5s ease 0.1s"
                  },
                  "data-ocid": "results.coop_stats",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CoopPlayerCard,
                      {
                        playerLabel: "P1 WASD",
                        playerColor: "#ff6b9d",
                        score: p1Score,
                        maxCombo: p1MaxCombo,
                        health: p1Health,
                        visible: scoreVisible
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          padding: "0 4px"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "pixel-text",
                            style: {
                              color: accentColor,
                              fontSize: "1.1rem",
                              letterSpacing: "0.2em",
                              textShadow: `0 0 8px ${accentColor}88`
                            },
                            children: "VS"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CoopPlayerCard,
                      {
                        playerLabel: "P2 ARROWS",
                        playerColor: "#5bc0eb",
                        score: p2Score,
                        maxCombo: p2MaxCombo,
                        health: p2Health,
                        visible: scoreVisible
                      }
                    )
                  ]
                }
              ) : (
                /* ── Single-player stats ── */
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "w-full flex flex-col items-center gap-3 py-5 px-6",
                    style: {
                      border: `1px solid ${passed ? accentColor : "#ff4444"}44`,
                      borderRadius: "6px",
                      background: `${passed ? accentColor : "#ff4444"}08`,
                      transition: "all 0.6s ease",
                      opacity: scoreVisible ? 1 : 0,
                      transform: scoreVisible ? "scale(1)" : "scale(0.92)"
                    },
                    "data-ocid": "results.score_panel",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "pixel-text",
                            style: {
                              fontSize: "clamp(2.5rem, 10vw, 5rem)",
                              color: rank.color,
                              textShadow: `0 0 16px ${rank.color}cc, 0 0 32px ${rank.color}66`,
                              lineHeight: 1,
                              fontWeight: 700
                            },
                            "data-ocid": "results.rank",
                            children: rank.label
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "pixel-text",
                              style: {
                                color: "#88aacc",
                                fontSize: "0.7rem",
                                letterSpacing: "0.12em"
                              },
                              children: "SCORE"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "pixel-text",
                              style: {
                                fontSize: "clamp(1.8rem, 6vw, 3rem)",
                                color: "#ffffff",
                                textShadow: "0 0 8px rgba(255,255,255,0.4)",
                                letterSpacing: "0.06em",
                                lineHeight: 1.1
                              },
                              "data-ocid": "results.score",
                              children: score.toLocaleString()
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8 mt-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreStat, { label: "WEEK", value: week.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ScoreStat,
                          {
                            label: "SONG",
                            value: `${songIndex + 1} / 3`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreStat, { label: "MODE", value: isFreeplay ? "FREE" : "STORY" })
                      ] })
                    ]
                  }
                )
              ),
              !isFreeplay && passed && !weekJustCompleted && songIndex < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-center",
                  style: {
                    color: accentColor,
                    fontSize: "0.95rem",
                    letterSpacing: "0.1em",
                    opacity: scoreVisible ? 1 : 0,
                    transition: "opacity 0.5s ease 0.3s"
                  },
                  children: "Song beaten! Keep going?"
                }
              ),
              !isFreeplay && weekJustCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pixel-text text-center",
                  style: {
                    color: accentColor,
                    fontSize: "1.1rem",
                    letterSpacing: "0.12em",
                    textShadow: `0 0 12px ${accentColor}aa`,
                    opacity: scoreVisible ? 1 : 0,
                    transition: "opacity 0.5s ease 0.3s"
                  },
                  "data-ocid": "results.week_complete",
                  children: "★ WEEK COMPLETE! ★"
                }
              ),
              newWeekUnlocked && nextWeekDef && /* @__PURE__ */ jsxRuntimeExports.jsx(
                UnlockBadge,
                {
                  weekName: nextWeekDef.name,
                  color: nextWeekDef.accentColor
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col gap-3 w-full mt-2",
                  style: {
                    opacity: scoreVisible ? 1 : 0,
                    transition: "opacity 0.5s ease 0.4s"
                  },
                  "data-ocid": "results.actions",
                  children: [
                    !isFreeplay && passed && songIndex < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "pixel-text w-full py-3 transition-smooth",
                        style: {
                          background: accentColor,
                          color: "#050a1a",
                          border: "2px solid transparent",
                          borderRadius: "4px",
                          fontSize: "1rem",
                          letterSpacing: "0.12em",
                          fontWeight: 700,
                          cursor: "pointer",
                          boxShadow: `0 0 16px ${accentColor}88`
                        },
                        onClick: handleNextSong,
                        "data-ocid": "results.next_song_button",
                        children: "NEXT SONG ▶"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "pixel-text w-full py-3 transition-smooth",
                        style: btnBase,
                        onMouseEnter: (e) => {
                          e.currentTarget.style.borderColor = accentColor;
                          e.currentTarget.style.color = accentColor;
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.borderColor = "#334455";
                          e.currentTarget.style.color = "#ccddee";
                        },
                        onClick: handleRetry,
                        "data-ocid": "results.retry_button",
                        children: "↺ RETRY"
                      }
                    ),
                    !isFreeplay && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "pixel-text w-full py-3 transition-smooth",
                        style: { ...btnBase, color: "#ccddee" },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.borderColor = "#aabbcc";
                          e.currentTarget.style.color = "#ffffff";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.borderColor = "#334455";
                          e.currentTarget.style.color = "#ccddee";
                        },
                        onClick: handleBackToWeek,
                        "data-ocid": "results.back_to_week_button",
                        children: "◀ BACK TO WEEK"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "pixel-text w-full py-3 transition-smooth",
                        style: { ...btnBase, color: "#778899", borderColor: "#223344" },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.borderColor = "#445566";
                          e.currentTarget.style.color = "#aabbcc";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.borderColor = "#223344";
                          e.currentTarget.style.color = "#778899";
                        },
                        onClick: handleMainMenu,
                        "data-ocid": "results.main_menu_button",
                        children: "⌂ MAIN MENU"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  Results
};
