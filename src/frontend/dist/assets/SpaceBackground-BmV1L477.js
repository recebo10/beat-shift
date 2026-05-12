import { j as jsxRuntimeExports } from "./index-LecNiWX2.js";
const CITY_STARS = Array.from({ length: 40 }, (_, i) => ({
  id: `city-star-${i * 7 + 3}`,
  top: `${(i * 17 + 5) % 45}%`,
  left: `${(i * 23 + 3) % 100}%`,
  size: i % 3 === 0 ? 3 : 2,
  opacity: 0.4 + i % 5 * 0.12
}));
const CITY_WINDOWS = Array.from({ length: 30 }, (_, i) => ({
  id: `city-win-${i * 11 + 1}`,
  bottom: `${8 + i % 5 * 6}%`,
  left: `${(i * 11 + 5) % 90}%`,
  color: i % 3 === 0 ? "#00d4ff" : i % 3 === 1 ? "#ff00cc" : "#ffd700",
  glow: i % 3 === 0 ? "0 0 6px #00d4ff" : i % 3 === 1 ? "0 0 6px #ff00cc" : "0 0 6px #ffd700"
}));
function CityBackground() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background: "linear-gradient(180deg, #050a1a 0%, #0a1433 40%, #1a0a2e 70%, #0d1a3a 100%)"
      },
      children: [
        CITY_STARS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              background: "#ffffff",
              opacity: s.opacity,
              boxShadow: "0 0 3px #fff"
            }
          },
          s.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "8%",
              right: "12%",
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #fffde7, #f5e68a)",
              boxShadow: "0 0 20px rgba(255,240,100,0.4)"
            }
          }
        ),
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 0,
              left: `${i * 12}%`,
              width: `${8 + i % 3 * 4}%`,
              height: `${25 + i % 4 * 12}%`,
              background: "#0d1a3a",
              border: "1px solid #1a2a50"
            }
          },
          `bk-${i}`
        )),
        [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 0,
              left: `${i * 17 + 2}%`,
              width: `${10 + i % 4 * 5}%`,
              height: `${18 + i % 3 * 10}%`,
              background: "#060d1f",
              border: "1px solid #0d1a35"
            }
          },
          `fr-${i}`
        )),
        CITY_WINDOWS.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: w.bottom,
              left: w.left,
              width: 6,
              height: 8,
              background: w.color,
              opacity: 0.7,
              boxShadow: w.glow
            }
          },
          w.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "8%",
              background: "linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.08) 100%)"
            }
          }
        )
      ]
    }
  );
}
const FOREST_STARS = Array.from({ length: 30 }, (_, i) => ({
  id: `fs-${i * 17 + 5}`,
  top: `${(i * 13 + 2) % 30}%`,
  left: `${(i * 19 + 7) % 100}%`,
  opacity: 0.3 + i % 4 * 0.15
}));
const BACK_TREES = Array.from({ length: 12 }, (_, i) => ({
  id: `bt-${i * 9 + 1}`,
  left: `${i * 9 + i % 3 * 2}%`,
  height: `${15 + i % 3 * 6}%`,
  canopyH: `${20 + i % 4 * 8}%`,
  canopyB: `${14 + i % 3 * 5}%`
}));
const FRONT_TREES = Array.from({ length: 7 }, (_, i) => ({
  id: `ft-${i * 15 + 3}`,
  left: `${i * 15 + i % 2 * 5}%`,
  height: `${10 + i % 3 * 4}%`,
  canopyH: `${25 + i % 3 * 8}%`,
  canopyB: `${9 + i % 3 * 3}%`
}));
const FIREFLIES = Array.from({ length: 14 }, (_, i) => ({
  id: `ff-${i * 23 + 11}`,
  top: `${30 + (i * 17 + 5) % 50}%`,
  left: `${(i * 23 + 10) % 90}%`
}));
function ForestBackground() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background: "linear-gradient(180deg, #020d08 0%, #041a0c 35%, #082010 60%, #0a2a14 100%)"
      },
      children: [
        FOREST_STARS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: s.top,
              left: s.left,
              width: 2,
              height: 2,
              borderRadius: "50%",
              background: "#cfffdf",
              opacity: s.opacity
            }
          },
          s.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "5%",
              left: "15%",
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #e8ffe0, #b0e890)",
              boxShadow: "0 0 18px rgba(100,255,100,0.3)"
            }
          }
        ),
        BACK_TREES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: { position: "absolute", bottom: 0, left: t.left },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 12,
                    height: t.height,
                    background: "#2a1a08",
                    marginLeft: 14
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    bottom: t.canopyB,
                    left: -10,
                    width: 40,
                    height: t.canopyH,
                    borderRadius: "50% 50% 20% 20%",
                    background: "#062a10",
                    border: "1px solid #0a3a18"
                  }
                }
              )
            ]
          },
          t.id
        )),
        FRONT_TREES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: { position: "absolute", bottom: 0, left: t.left },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 18,
                    height: t.height,
                    background: "#1a0e04",
                    marginLeft: 16
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    bottom: t.canopyB,
                    left: -14,
                    width: 50,
                    height: t.canopyH,
                    borderRadius: "50% 50% 15% 15%",
                    background: "#041e08",
                    border: "1px solid #062a10"
                  }
                }
              )
            ]
          },
          t.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "6%",
              background: "linear-gradient(180deg, transparent 0%, rgba(0,255,80,0.06) 100%)"
            }
          }
        ),
        FIREFLIES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: f.top,
              left: f.left,
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#80ff60",
              opacity: 0.6,
              boxShadow: "0 0 6px #80ff60"
            }
          },
          f.id
        ))
      ]
    }
  );
}
const SPACE_STARS = Array.from({ length: 80 }, (_, i) => ({
  id: `sp-${i * 13 + 7}`,
  top: `${(i * 11 + 3) % 100}%`,
  left: `${(i * 17 + 7) % 100}%`,
  size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  opacity: 0.3 + i % 7 * 0.1,
  color: i % 4 === 0 ? "#aaddff" : i % 4 === 1 ? "#ffeebb" : i % 4 === 2 ? "#ccaaff" : "#ffffff"
}));
function SpaceBackground() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background: "radial-gradient(ellipse at 50% 50%, #0d0018 0%, #050010 50%, #020008 100%)"
      },
      children: [
        SPACE_STARS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              background: s.color,
              opacity: s.opacity,
              boxShadow: s.size >= 2 ? `0 0 ${s.size * 2}px ${s.color}` : "none"
            }
          },
          s.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "10%",
              left: "5%",
              width: "40%",
              height: "35%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(100,0,150,0.15) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "40%",
              right: "5%",
              width: "35%",
              height: "40%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(0,50,150,0.15) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "8%",
              right: "8%",
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 30%, #8844ff, #4400aa)",
              boxShadow: "0 0 20px rgba(100,0,200,0.5)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  position: "absolute",
                  top: "40%",
                  left: "-30%",
                  width: "160%",
                  height: "20%",
                  borderRadius: "50%",
                  border: "3px solid rgba(180,100,255,0.5)",
                  transform: "rotateX(60deg)"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "20%",
              left: "30%",
              width: 60,
              height: 2,
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8))",
              transform: "rotate(-30deg)",
              opacity: 0.7
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "8%",
              background: "linear-gradient(180deg, transparent 0%, rgba(50,0,100,0.12) 100%)"
            }
          }
        )
      ]
    }
  );
}
export {
  CityBackground as C,
  ForestBackground as F,
  SpaceBackground as S
};
