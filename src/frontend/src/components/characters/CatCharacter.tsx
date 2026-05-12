import type { CSSProperties } from "react";

interface CharacterProps {
  size?: number;
  isActive?: boolean;
  direction?: "left" | "right";
  animState?: "idle" | "sing" | "miss";
}

export function CatCharacter({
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
    transform: `${flip}${animState === "sing" ? " scale(1.08)" : animState === "miss" ? " translateX(4px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive ? "drop-shadow(0 0 8px #ff00cc)" : "none",
  };

  return (
    <div style={containerStyle}>
      {/* Body */}
      <div
        style={{
          position: "absolute",
          bottom: scale * 5,
          left: scale * 15,
          width: scale * 50,
          height: scale * 40,
          borderRadius: scale * 12,
          background: "linear-gradient(160deg, #e8a855 0%, #c07030 100%)",
          border: `${scale * 2}px solid #8b4513`,
        }}
      />
      {/* Head */}
      <div
        style={{
          position: "absolute",
          top: scale * 2,
          left: scale * 20,
          width: scale * 40,
          height: scale * 36,
          borderRadius: "50%",
          background: "linear-gradient(160deg, #f0b860 0%, #d08040 100%)",
          border: `${scale * 2}px solid #8b4513`,
        }}
      />
      {/* Left ear */}
      <div
        style={{
          position: "absolute",
          top: scale * 0,
          left: scale * 18,
          width: 0,
          height: 0,
          borderLeft: `${scale * 9}px solid transparent`,
          borderRight: `${scale * 9}px solid transparent`,
          borderBottom: `${scale * 16}px solid #d08040`,
        }}
      />
      {/* Right ear */}
      <div
        style={{
          position: "absolute",
          top: scale * 0,
          left: scale * 46,
          width: 0,
          height: 0,
          borderLeft: `${scale * 9}px solid transparent`,
          borderRight: `${scale * 9}px solid transparent`,
          borderBottom: `${scale * 16}px solid #d08040`,
        }}
      />
      {/* Eyes */}
      <div
        style={{
          position: "absolute",
          top: scale * 14,
          left: scale * 26,
          width: scale * 9,
          height: scale * 11,
          borderRadius: "50%",
          background: "#44ff88",
          border: `${scale * 1.5}px solid #222`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 14,
          left: scale * 44,
          width: scale * 9,
          height: scale * 11,
          borderRadius: "50%",
          background: "#44ff88",
          border: `${scale * 1.5}px solid #222`,
        }}
      />
      {/* Pupils */}
      <div
        style={{
          position: "absolute",
          top: scale * 17,
          left: scale * 30,
          width: scale * 3,
          height: scale * 8,
          borderRadius: scale * 2,
          background: "#111",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 17,
          left: scale * 48,
          width: scale * 3,
          height: scale * 8,
          borderRadius: scale * 2,
          background: "#111",
        }}
      />
      {/* Whiskers left */}
      <div
        style={{
          position: "absolute",
          top: scale * 28,
          left: scale * 5,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 32,
          left: scale * 5,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale,
        }}
      />
      {/* Whiskers right */}
      <div
        style={{
          position: "absolute",
          top: scale * 28,
          left: scale * 55,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 32,
          left: scale * 55,
          width: scale * 20,
          height: scale * 1.5,
          background: "#8b4513",
          borderRadius: scale,
        }}
      />
      {/* Tail */}
      <div
        style={{
          position: "absolute",
          bottom: scale * 8,
          left: scale * 62,
          width: scale * 18,
          height: scale * 30,
          borderRadius: `0 ${scale * 12}px ${scale * 12}px 0`,
          border: `${scale * 4}px solid #c07030`,
          borderLeft: "none",
          background: "transparent",
        }}
      />
    </div>
  );
}
