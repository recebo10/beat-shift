import type { CSSProperties } from "react";

interface CharacterProps {
  size?: number;
  isActive?: boolean;
  direction?: "left" | "right";
  animState?: "idle" | "sing" | "miss";
}

export function HumanCharacter({
  size = 80,
  isActive = false,
  direction = "right",
  animState = "idle",
}: CharacterProps) {
  const scale = size / 80;
  const flip = direction === "left" ? "scaleX(-1)" : "scaleX(1)";

  const containerStyle: CSSProperties = {
    width: size,
    height: size,
    position: "relative",
    display: "inline-block",
    transform: `${flip}${animState === "sing" ? " scale(1.05)" : animState === "miss" ? " translateX(5px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 8px #ffd700)" : "none",
  };

  return (
    <div style={containerStyle}>
      {/* Head */}
      <div
        style={{
          position: "absolute",
          top: scale * 2,
          left: scale * 25,
          width: scale * 30,
          height: scale * 30,
          borderRadius: "50%",
          background: "#f0c090",
          border: `${scale * 2}px solid #c08060`,
        }}
      />
      {/* Hair */}
      <div
        style={{
          position: "absolute",
          top: scale * 2,
          left: scale * 25,
          width: scale * 30,
          height: scale * 14,
          borderRadius: `${scale * 15}px ${scale * 15}px 0 0`,
          background: "#3a2010",
        }}
      />
      {/* Eyes */}
      <div
        style={{
          position: "absolute",
          top: scale * 16,
          left: scale * 30,
          width: scale * 6,
          height: scale * 6,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1}px solid #fff`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 16,
          left: scale * 44,
          width: scale * 6,
          height: scale * 6,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1}px solid #fff`,
        }}
      />
      {/* Mouth */}
      <div
        style={{
          position: "absolute",
          top: scale * 25,
          left: scale * 32,
          width: scale * 16,
          height: scale * 5,
          borderRadius: `0 0 ${scale * 8}px ${scale * 8}px`,
          background: "#c06060",
          border: `${scale * 1}px solid #a04040`,
        }}
      />
      {/* Body */}
      <div
        style={{
          position: "absolute",
          top: scale * 32,
          left: scale * 22,
          width: scale * 36,
          height: scale * 28,
          borderRadius: scale * 4,
          background: "linear-gradient(160deg, #4488ff 0%, #2255cc 100%)",
          border: `${scale * 2}px solid #1133aa`,
        }}
      />
      {/* Left arm */}
      <div
        style={{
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
          transition: "transform 0.2s ease",
        }}
      />
      {/* Right arm */}
      <div
        style={{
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
          transition: "transform 0.2s ease",
        }}
      />
      {/* Legs */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: scale * 24,
          width: scale * 14,
          height: scale * 20,
          borderRadius: scale * 4,
          background: "#222244",
          border: `${scale * 2}px solid #111133`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: scale * 42,
          width: scale * 14,
          height: scale * 20,
          borderRadius: scale * 4,
          background: "#222244",
          border: `${scale * 2}px solid #111133`,
        }}
      />
    </div>
  );
}
