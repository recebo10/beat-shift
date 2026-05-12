import type { CSSProperties } from "react";

interface CharacterProps {
  size?: number;
  isActive?: boolean;
  direction?: "left" | "right";
  animState?: "idle" | "sing" | "miss";
}

export function DragonCharacter({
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
      {/* Spikes on back */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: scale * (2 + i * 6),
            left: scale * (8 + i * 6),
            width: 0,
            height: 0,
            borderLeft: `${scale * 5}px solid transparent`,
            borderRight: `${scale * 5}px solid transparent`,
            borderBottom: `${scale * 14}px solid #8b0000`,
            transform: "rotate(-15deg)",
          }}
        />
      ))}
      {/* Wings */}
      <div
        style={{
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
          transformOrigin: "right center",
        }}
      />
      {/* Body */}
      <div
        style={{
          position: "absolute",
          top: scale * 28,
          left: scale * 22,
          width: scale * 38,
          height: scale * 35,
          borderRadius: scale * 8,
          background: "linear-gradient(160deg, #8b0000 0%, #5a0000 100%)",
          border: `${scale * 2}px solid #400000`,
        }}
      />
      {/* Neck */}
      <div
        style={{
          position: "absolute",
          top: scale * 12,
          left: scale * 40,
          width: scale * 16,
          height: scale * 22,
          borderRadius: scale * 6,
          background: "#8b0000",
          border: `${scale * 2}px solid #400000`,
        }}
      />
      {/* Head */}
      <div
        style={{
          position: "absolute",
          top: scale * 2,
          left: scale * 38,
          width: scale * 32,
          height: scale * 22,
          borderRadius: `${scale * 8}px ${scale * 12}px ${scale * 12}px ${scale * 4}px`,
          background: "#8b0000",
          border: `${scale * 2}px solid #400000`,
        }}
      />
      {/* Eye */}
      <div
        style={{
          position: "absolute",
          top: scale * 7,
          left: scale * 60,
          width: scale * 8,
          height: scale * 8,
          borderRadius: "50%",
          background: "#ff6600",
          boxShadow: `0 0 ${scale * 4}px #ff6600`,
        }}
      />
      {/* Tail */}
      <div
        style={{
          position: "absolute",
          bottom: scale * 12,
          left: scale * 5,
          width: scale * 22,
          height: scale * 12,
          borderRadius: `${scale * 6}px 0 0 ${scale * 6}px`,
          background: "#8b0000",
          border: `${scale * 2}px solid #400000`,
          borderRight: "none",
        }}
      />
    </div>
  );
}
