import type { CSSProperties } from "react";

interface CharacterProps {
  size?: number;
  isActive?: boolean;
  direction?: "left" | "right";
  animState?: "idle" | "sing" | "miss";
}

export function SnailCharacter({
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
    filter: isActive ? "drop-shadow(0 0 8px #00d4ff)" : "none",
    animation:
      animState === "miss"
        ? "miss-shake 0.3s ease"
        : animState === "sing"
          ? "sing-pulse 0.4s ease infinite alternate"
          : "none",
  };

  return (
    <div style={containerStyle}>
      {/* Shell */}
      <div
        style={{
          position: "absolute",
          top: scale * 5,
          left: scale * 15,
          width: scale * 50,
          height: scale * 45,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #e8a855, #b5621a)",
          border: `${scale * 2}px solid #8b4513`,
          boxShadow: "inset -4px -4px 8px rgba(0,0,0,0.3)",
        }}
      />
      {/* Shell spiral */}
      <div
        style={{
          position: "absolute",
          top: scale * 15,
          left: scale * 25,
          width: scale * 28,
          height: scale * 25,
          borderRadius: "50%",
          border: `${scale * 2.5}px solid #8b4513`,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 22,
          left: scale * 32,
          width: scale * 14,
          height: scale * 12,
          borderRadius: "50%",
          border: `${scale * 2}px solid #8b4513`,
          opacity: 0.4,
        }}
      />
      {/* Body */}
      <div
        style={{
          position: "absolute",
          bottom: scale * 5,
          left: scale * 5,
          width: scale * 60,
          height: scale * 22,
          borderRadius: `0 0 ${scale * 30}px ${scale * 30}px / 0 0 ${scale * 20}px ${scale * 20}px`,
          background: "linear-gradient(180deg, #c8a870 0%, #a07040 100%)",
          border: `${scale * 1.5}px solid #7a5020`,
        }}
      />
      {/* Eye stalks */}
      <div
        style={{
          position: "absolute",
          top: scale * 2,
          left: scale * 30,
          width: scale * 3,
          height: scale * 16,
          background: "#a07040",
          borderRadius: scale * 2,
          transform: "rotate(-8deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 2,
          left: scale * 40,
          width: scale * 3,
          height: scale * 16,
          background: "#a07040",
          borderRadius: scale * 2,
          transform: "rotate(8deg)",
        }}
      />
      {/* Eyes */}
      <div
        style={{
          position: "absolute",
          top: scale * 0,
          left: scale * 28,
          width: scale * 7,
          height: scale * 7,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1.5}px solid #fff`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: scale * 0,
          left: scale * 39,
          width: scale * 7,
          height: scale * 7,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: `${scale * 1.5}px solid #fff`,
        }}
      />
    </div>
  );
}
