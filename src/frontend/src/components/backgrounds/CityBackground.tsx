const CITY_STARS = Array.from({ length: 40 }, (_, i) => ({
  id: `city-star-${i * 7 + 3}`,
  top: `${(i * 17 + 5) % 45}%`,
  left: `${(i * 23 + 3) % 100}%`,
  size: i % 3 === 0 ? 3 : 2,
  opacity: 0.4 + (i % 5) * 0.12,
}));

const CITY_WINDOWS = Array.from({ length: 30 }, (_, i) => ({
  id: `city-win-${i * 11 + 1}`,
  bottom: `${8 + (i % 5) * 6}%`,
  left: `${(i * 11 + 5) % 90}%`,
  color: i % 3 === 0 ? "#00d4ff" : i % 3 === 1 ? "#ff00cc" : "#ffd700",
  glow:
    i % 3 === 0
      ? "0 0 6px #00d4ff"
      : i % 3 === 1
        ? "0 0 6px #ff00cc"
        : "0 0 6px #ffd700",
}));

export function CityBackground() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background:
          "linear-gradient(180deg, #050a1a 0%, #0a1433 40%, #1a0a2e 70%, #0d1a3a 100%)",
      }}
    >
      {CITY_STARS.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#ffffff",
            opacity: s.opacity,
            boxShadow: "0 0 3px #fff",
          }}
        />
      ))}
      {/* Moon */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          right: "12%",
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #fffde7, #f5e68a)",
          boxShadow: "0 0 20px rgba(255,240,100,0.4)",
        }}
      />
      {/* Buildings back */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div
          key={`bk-${i}`}
          style={{
            position: "absolute",
            bottom: 0,
            left: `${i * 12}%`,
            width: `${8 + (i % 3) * 4}%`,
            height: `${25 + (i % 4) * 12}%`,
            background: "#0d1a3a",
            border: "1px solid #1a2a50",
          }}
        />
      ))}
      {/* Buildings front */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={`fr-${i}`}
          style={{
            position: "absolute",
            bottom: 0,
            left: `${i * 17 + 2}%`,
            width: `${10 + (i % 4) * 5}%`,
            height: `${18 + (i % 3) * 10}%`,
            background: "#060d1f",
            border: "1px solid #0d1a35",
          }}
        />
      ))}
      {CITY_WINDOWS.map((w) => (
        <div
          key={w.id}
          style={{
            position: "absolute",
            bottom: w.bottom,
            left: w.left,
            width: 6,
            height: 8,
            background: w.color,
            opacity: 0.7,
            boxShadow: w.glow,
          }}
        />
      ))}
      {/* Ground neon reflection */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "8%",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.08) 100%)",
        }}
      />
    </div>
  );
}
