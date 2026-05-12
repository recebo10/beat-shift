import type { CSSProperties } from "react";

interface CharacterProps {
  size?: number;
  isActive?: boolean;
  direction?: "left" | "right";
  animState?: "idle" | "sing" | "miss";
}

export function RobotCharacter({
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
    transform: `${flip}${animState === "sing" ? " scale(1.06)" : animState === "miss" ? " translateX(5px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 10px #00d4ff)" : "none",
  };

  const glowColor = animState === "sing" ? "#00ffff" : "#00d4ff";

  return (
    <div style={containerStyle}>
      {/* Antenna */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: scale * 38,
          width: scale * 4,
          height: scale * 12,
          background: "#888",
          borderRadius: scale * 2,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: scale * 35,
          width: scale * 10,
          height: scale * 10,
          borderRadius: "50%",
          background: glowColor,
          boxShadow: `0 0 ${scale * 6}px ${glowColor}`,
        }}
      />
      {/* Head */}
      <div
        style={{
          position: "absolute",
          top: scale * 10,
          left: scale * 18,
          width: scale * 44,
          height: scale * 32,
          borderRadius: scale * 4,
          background: "linear-gradient(160deg, #888 0%, #555 100%)",
          border: `${scale * 2}px solid #333`,
        }}
      />
      {/* Eyes (glowing) */}
      <div
        style={{
          position: "absolute",
          top: scale * 18,
          left: scale * 24,
          width: scale * 12,
          height: scale * 10,
          borderRadius: scale * 2,
          background: glowColor,
          boxShadow: `0 0 ${scale * 8}px ${glowColor}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 18,
          left: scale * 44,
          width: scale * 12,
          height: scale * 10,
          borderRadius: scale * 2,
          background: glowColor,
          boxShadow: `0 0 ${scale * 8}px ${glowColor}`,
        }}
      />
      {/* Mouth grill */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: scale * 30,
            left: scale * (26 + i * 8),
            width: scale * 4,
            height: scale * 6,
            background: "#333",
            borderRadius: scale,
          }}
        />
      ))}
      {/* Body */}
      <div
        style={{
          position: "absolute",
          top: scale * 42,
          left: scale * 16,
          width: scale * 48,
          height: scale * 28,
          borderRadius: scale * 4,
          background: "linear-gradient(160deg, #777 0%, #444 100%)",
          border: `${scale * 2}px solid #222`,
        }}
      />
      {/* Chest panel */}
      <div
        style={{
          position: "absolute",
          top: scale * 46,
          left: scale * 28,
          width: scale * 24,
          height: scale * 16,
          borderRadius: scale * 3,
          background: "#2a2a3e",
          border: `${scale * 1}px solid #00d4ff`,
          boxShadow: `0 0 ${scale * 4}px #00d4ff`,
        }}
      />
      {/* Legs */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: scale * 20,
          width: scale * 14,
          height: scale * 10,
          borderRadius: scale * 2,
          background: "#555",
          border: `${scale * 2}px solid #222`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: scale * 46,
          width: scale * 14,
          height: scale * 10,
          borderRadius: scale * 2,
          background: "#555",
          border: `${scale * 2}px solid #222`,
        }}
      />
    </div>
  );
}
