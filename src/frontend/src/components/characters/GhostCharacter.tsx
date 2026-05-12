import type { CSSProperties } from "react";

interface CharacterProps {
  size?: number;
  isActive?: boolean;
  direction?: "left" | "right";
  animState?: "idle" | "sing" | "miss";
}

export function GhostCharacter({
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
    transform: `${flip}${animState === "sing" ? " scale(1.08) translateY(-4px)" : animState === "miss" ? " translateX(4px)" : ""}`,
    transition: "transform 0.15s ease",
    filter: isActive
      ? "drop-shadow(0 0 10px #ffd700)"
      : "drop-shadow(0 0 4px rgba(255,255,255,0.3))",
    animation:
      animState === "idle" ? "float-ghost 3s ease-in-out infinite" : "none",
  };

  const opacity = animState === "miss" ? 0.5 : 0.88;

  return (
    <div style={containerStyle}>
      {/* Main body — flowing sheet */}
      <div
        style={{
          position: "absolute",
          top: scale * 5,
          left: scale * 12,
          width: scale * 56,
          height: scale * 55,
          borderRadius: `${scale * 28}px ${scale * 28}px 0 0`,
          background: `rgba(230, 230, 255, ${opacity})`,
          boxShadow: "0 0 12px rgba(200,200,255,0.4)",
        }}
      />
      {/* Wavy bottom */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: scale * 5,
            left: scale * (12 + i * 14),
            width: scale * 14,
            height: scale * 14,
            borderRadius: `0 0 ${scale * 7}px ${scale * 7}px`,
            background: `rgba(230, 230, 255, ${opacity})`,
          }}
        />
      ))}
      {/* Eyes - hollow */}
      <div
        style={{
          position: "absolute",
          top: scale * 22,
          left: scale * 24,
          width: scale * 12,
          height: scale * 14,
          borderRadius: "50%",
          background: "#1a0a2e",
          boxShadow: `0 0 ${scale * 6}px rgba(100,0,200,0.8)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 22,
          left: scale * 44,
          width: scale * 12,
          height: scale * 14,
          borderRadius: "50%",
          background: "#1a0a2e",
          boxShadow: `0 0 ${scale * 6}px rgba(100,0,200,0.8)`,
        }}
      />
      {/* Mouth */}
      <div
        style={{
          position: "absolute",
          top: scale * 40,
          left: scale * 28,
          width: scale * 24,
          height: scale * 8,
          borderRadius: scale * 4,
          background: "#1a0a2e",
          boxShadow: `0 0 ${scale * 4}px rgba(100,0,200,0.6)`,
        }}
      />
    </div>
  );
}
