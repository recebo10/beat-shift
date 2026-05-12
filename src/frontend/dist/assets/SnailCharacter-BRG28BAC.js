import { j as jsxRuntimeExports } from "./index-LecNiWX2.js";
function CatCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle"
}) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";
  const containerStyle = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.08)" : animState === "miss" ? " translateX(4px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 8px #ff00cc)" : "none"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: scale * 5,
          left: scale * 15,
          width: scale * 50,
          height: scale * 40,
          borderRadius: scale * 12,
          background: "linear-gradient(160deg, #e8a855 0%, #c07030 100%)",
          border: `${scale * 2}px solid #8b4513`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 2,
          left: scale * 20,
          width: scale * 40,
          height: scale * 36,
          borderRadius: "50%",
          background: "linear-gradient(160deg, #f0b860 0%, #d08040 100%)",
          border: `${scale * 2}px solid #8b4513`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 0,
          left: scale * 18,
          width: 0,
          height: 0,
          borderLeft: `${scale * 9}px solid transparent`,
          borderRight: `${scale * 9}px solid transparent`,
          borderBottom: `${scale * 16}px solid #d08040`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 0,
          left: scale * 46,
          width: 0,
          height: 0,
          borderLeft: `${scale * 9}px solid transparent`,
          borderRight: `${scale * 9}px solid transparent`,
          borderBottom: `${scale * 16}px solid #d08040`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 14,
          left: scale * 26,
          width: scale * 9,
          height: scale * 11,
          borderRadius: "50%",
          background: "#44ff88",
          border: `${scale * 1.5}px solid #222`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 14,
          left: scale * 44,
          width: scale * 9,
          height: scale * 11,
          borderRadius: "50%",
          background: "#44ff88",
          border: `${scale * 1.5}px solid #222`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 17,
          left: scale * 30,
          width: scale * 3,
          height: scale * 8,
          borderRadius: scale * 2,
          background: "#111"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 17,
          left: scale * 48,
          width: scale * 3,
          height: scale * 8,
          borderRadius: scale * 2,
          background: "#111"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 28,
          left: scale * 5,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 32,
          left: scale * 5,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 28,
          left: scale * 55,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 32,
          left: scale * 55,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: scale * 8,
          left: scale * 62,
          width: scale * 18,
          height: scale * 30,
          borderRadius: `0 ${scale * 12}px ${scale * 12}px 0`,
          border: `${scale * 4}px solid #c07030`,
          borderLeft: "none",
          background: "transparent"
        }
      }
    )
  ] });
}
function DragonCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle"
}) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";
  const containerStyle = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.08)" : animState === "miss" ? " translateX(4px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 8px #ff00cc)" : "none"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
    [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * (2 + i * 6),
          left: scale * (8 + i * 6),
          width: 0,
          height: 0,
          borderLeft: `${scale * 5}px solid transparent`,
          borderRight: `${scale * 5}px solid transparent`,
          borderBottom: `${scale * 14}px solid #8b0000`,
          transform: "rotate(-15deg)"
        }
      },
      i
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 15,
          left: scale * 5,
          width: scale * 25,
          height: scale * 30,
          background: "linear-gradient(135deg, #4a0080 0%, #6600aa 100%)",
          clipPath: "polygon(50% 0%, 100% 100%, 0% 80%)",
          opacity: animState === "sing" ? 0.9 : 0.7,
          transform: animState === "sing" ? "rotate(-15deg)" : "rotate(0deg)",
          transition: "transform 0.2s ease",
          transformOrigin: "right center"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 28,
          left: scale * 22,
          width: scale * 38,
          height: scale * 35,
          borderRadius: scale * 8,
          background: "linear-gradient(160deg, #8b0000 0%, #5a0000 100%)",
          border: `${scale * 2}px solid #400000`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 12,
          left: scale * 40,
          width: scale * 16,
          height: scale * 22,
          borderRadius: scale * 6,
          background: "#8b0000",
          border: `${scale * 2}px solid #400000`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 2,
          left: scale * 38,
          width: scale * 32,
          height: scale * 22,
          borderRadius: `${scale * 8}px ${scale * 12}px ${scale * 12}px ${scale * 4}px`,
          background: "#8b0000",
          border: `${scale * 2}px solid #400000`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 7,
          left: scale * 60,
          width: scale * 8,
          height: scale * 8,
          borderRadius: "50%",
          background: "#ff6600",
          boxShadow: `0 0 ${scale * 4}px #ff6600`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: scale * 12,
          left: scale * 5,
          width: scale * 22,
          height: scale * 12,
          borderRadius: `${scale * 6}px 0 0 ${scale * 6}px`,
          background: "#8b0000",
          border: `${scale * 2}px solid #400000`,
          borderRight: "none"
        }
      }
    )
  ] });
}
function GhostCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle"
}) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";
  const containerStyle = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.08) translateY(-4px)" : animState === "miss" ? " translateX(4px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 10px #ffd700)" : "drop-shadow(0 0 4px rgba(255,255,255,0.3))",
    animation: animState === "idle" ? "float-ghost 3s ease-in-out infinite" : "none"
  };
  const opacity = animState === "miss" ? 0.5 : 0.88;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 5,
          left: scale * 12,
          width: scale * 56,
          height: scale * 55,
          borderRadius: `${scale * 28}px ${scale * 28}px 0 0`,
          background: `rgba(230, 230, 255, ${opacity})`,
          boxShadow: "0 0 12px rgba(200,200,255,0.4)"
        }
      }
    ),
    [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: scale * 5,
          left: scale * (12 + i * 14),
          width: scale * 14,
          height: scale * 14,
          borderRadius: `0 0 ${scale * 7}px ${scale * 7}px`,
          background: `rgba(230, 230, 255, ${opacity})`
        }
      },
      i
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 22,
          left: scale * 24,
          width: scale * 12,
          height: scale * 14,
          borderRadius: "50%",
          background: "#1a0a2e",
          boxShadow: `0 0 ${scale * 6}px rgba(100,0,200,0.8)`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 22,
          left: scale * 44,
          width: scale * 12,
          height: scale * 14,
          borderRadius: "50%",
          background: "#1a0a2e",
          boxShadow: `0 0 ${scale * 6}px rgba(100,0,200,0.8)`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 40,
          left: scale * 28,
          width: scale * 24,
          height: scale * 8,
          borderRadius: scale * 4,
          background: "#1a0a2e",
          boxShadow: `0 0 ${scale * 4}px rgba(100,0,200,0.6)`
        }
      }
    )
  ] });
}
function HumanCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle"
}) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";
  const containerStyle = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.05)" : animState === "miss" ? " translateX(5px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 8px #ffd700)" : "none"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 2,
          left: scale * 25,
          width: scale * 30,
          height: scale * 30,
          borderRadius: "50%",
          background: "#f0c090",
          border: `${scale * 2}px solid #c08060`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 2,
          left: scale * 25,
          width: scale * 30,
          height: scale * 14,
          borderRadius: `${scale * 15}px ${scale * 15}px 0 0`,
          background: "#3a2010"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 16,
          left: scale * 30,
          width: scale * 6,
          height: scale * 6,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1}px solid #fff`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 16,
          left: scale * 44,
          width: scale * 6,
          height: scale * 6,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1}px solid #fff`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 25,
          left: scale * 32,
          width: scale * 16,
          height: scale * 5,
          borderRadius: `0 0 ${scale * 8}px ${scale * 8}px`,
          background: "#c06060",
          border: `${scale * 1}px solid #a04040`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 32,
          left: scale * 22,
          width: scale * 36,
          height: scale * 28,
          borderRadius: scale * 4,
          background: "linear-gradient(160deg, #4488ff 0%, #2255cc 100%)",
          border: `${scale * 2}px solid #1133aa`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 34,
          left: scale * 10,
          width: scale * 12,
          height: scale * 22,
          borderRadius: scale * 5,
          background: "#4488ff",
          border: `${scale * 2}px solid #2255cc`,
          transform: animState === "sing" ? "rotate(-30deg)" : "rotate(10deg)",
          transformOrigin: "top center",
          transition: "transform 0.2s ease"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 34,
          left: scale * 58,
          width: scale * 12,
          height: scale * 22,
          borderRadius: scale * 5,
          background: "#4488ff",
          border: `${scale * 2}px solid #2255cc`,
          transform: animState === "sing" ? "rotate(30deg)" : "rotate(-10deg)",
          transformOrigin: "top center",
          transition: "transform 0.2s ease"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: 0,
          left: scale * 24,
          width: scale * 14,
          height: scale * 20,
          borderRadius: scale * 4,
          background: "#222244",
          border: `${scale * 2}px solid #111133`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: 0,
          left: scale * 42,
          width: scale * 14,
          height: scale * 20,
          borderRadius: scale * 4,
          background: "#222244",
          border: `${scale * 2}px solid #111133`
        }
      }
    )
  ] });
}
function RobotCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle"
}) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";
  const containerStyle = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.06)" : animState === "miss" ? " translateX(5px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 10px #00d4ff)" : "none"
  };
  const glowColor = animState === "sing" ? "#00ffff" : "#00d4ff";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: 0,
          left: scale * 38,
          width: scale * 4,
          height: scale * 12,
          background: "#888",
          borderRadius: scale * 2
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: 0,
          left: scale * 35,
          width: scale * 10,
          height: scale * 10,
          borderRadius: "50%",
          background: glowColor,
          boxShadow: `0 0 ${scale * 6}px ${glowColor}`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 10,
          left: scale * 18,
          width: scale * 44,
          height: scale * 32,
          borderRadius: scale * 4,
          background: "linear-gradient(160deg, #888 0%, #555 100%)",
          border: `${scale * 2}px solid #333`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 18,
          left: scale * 24,
          width: scale * 12,
          height: scale * 10,
          borderRadius: scale * 2,
          background: glowColor,
          boxShadow: `0 0 ${scale * 8}px ${glowColor}`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 18,
          left: scale * 44,
          width: scale * 12,
          height: scale * 10,
          borderRadius: scale * 2,
          background: glowColor,
          boxShadow: `0 0 ${scale * 8}px ${glowColor}`
        }
      }
    ),
    [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 30,
          left: scale * (26 + i * 8),
          width: scale * 4,
          height: scale * 6,
          background: "#333",
          borderRadius: scale
        }
      },
      i
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 42,
          left: scale * 16,
          width: scale * 48,
          height: scale * 28,
          borderRadius: scale * 4,
          background: "linear-gradient(160deg, #777 0%, #444 100%)",
          border: `${scale * 2}px solid #222`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 46,
          left: scale * 28,
          width: scale * 24,
          height: scale * 16,
          borderRadius: scale * 3,
          background: "#2a2a3e",
          border: `${scale * 1}px solid #00d4ff`,
          boxShadow: `0 0 ${scale * 4}px #00d4ff`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: 0,
          left: scale * 20,
          width: scale * 14,
          height: scale * 10,
          borderRadius: scale * 2,
          background: "#555",
          border: `${scale * 2}px solid #222`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: 0,
          left: scale * 46,
          width: scale * 14,
          height: scale * 10,
          borderRadius: scale * 2,
          background: "#555",
          border: `${scale * 2}px solid #222`
        }
      }
    )
  ] });
}
function SnailCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle"
}) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";
  const containerStyle = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.08)" : animState === "miss" ? " translateX(4px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 8px #00d4ff)" : "none",
    animation: animState === "miss" ? "miss-shake 0.3s ease" : animState === "sing" ? "sing-pulse 0.4s ease infinite alternate" : "none"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 5,
          left: scale * 15,
          width: scale * 50,
          height: scale * 45,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #e8a855, #b5621a)",
          border: `${scale * 2}px solid #8b4513`,
          boxShadow: "inset -4px -4px 8px rgba(0,0,0,0.3)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 15,
          left: scale * 25,
          width: scale * 28,
          height: scale * 25,
          borderRadius: "50%",
          border: `${scale * 2.5}px solid #8b4513`,
          opacity: 0.6
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 22,
          left: scale * 32,
          width: scale * 14,
          height: scale * 12,
          borderRadius: "50%",
          border: `${scale * 2}px solid #8b4513`,
          opacity: 0.4
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          bottom: scale * 5,
          left: scale * 5,
          width: scale * 60,
          height: scale * 22,
          borderRadius: `0 0 ${scale * 30}px ${scale * 30}px / 0 0 ${scale * 20}px ${scale * 20}px`,
          background: "linear-gradient(180deg, #c8a870 0%, #a07040 100%)",
          border: `${scale * 1.5}px solid #7a5020`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 2,
          left: scale * 30,
          width: scale * 3,
          height: scale * 16,
          background: "#a07040",
          borderRadius: scale * 2,
          transform: "rotate(-8deg)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 2,
          left: scale * 40,
          width: scale * 3,
          height: scale * 16,
          background: "#a07040",
          borderRadius: scale * 2,
          transform: "rotate(8deg)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 0,
          left: scale * 28,
          width: scale * 7,
          height: scale * 7,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1.5}px solid #fff`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: scale * 0,
          left: scale * 39,
          width: scale * 7,
          height: scale * 7,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1.5}px solid #fff`
        }
      }
    )
  ] });
}
export {
  CatCharacter as C,
  DragonCharacter as D,
  GhostCharacter as G,
  HumanCharacter as H,
  RobotCharacter as R,
  SnailCharacter as S
};
