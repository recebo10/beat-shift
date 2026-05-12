const FOREST_STARS = Array.from({ length: 30 }, (_, i) => ({
  id: `fs-${i * 17 + 5}`,
  top: `${(i * 13 + 2) % 30}%`,
  left: `${(i * 19 + 7) % 100}%`,
  opacity: 0.3 + (i % 4) * 0.15,
}));
const BACK_TREES = Array.from({ length: 12 }, (_, i) => ({
  id: `bt-${i * 9 + 1}`,
  left: `${i * 9 + (i % 3) * 2}%`,
  height: `${15 + (i % 3) * 6}%`,
  canopyH: `${20 + (i % 4) * 8}%`,
  canopyB: `${14 + (i % 3) * 5}%`,
}));
const FRONT_TREES = Array.from({ length: 7 }, (_, i) => ({
  id: `ft-${i * 15 + 3}`,
  left: `${i * 15 + (i % 2) * 5}%`,
  height: `${10 + (i % 3) * 4}%`,
  canopyH: `${25 + (i % 3) * 8}%`,
  canopyB: `${9 + (i % 3) * 3}%`,
}));
const FIREFLIES = Array.from({ length: 14 }, (_, i) => ({
  id: `ff-${i * 23 + 11}`,
  top: `${30 + ((i * 17 + 5) % 50)}%`,
  left: `${(i * 23 + 10) % 90}%`,
}));

export function ForestBackground() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background:
          "linear-gradient(180deg, #020d08 0%, #041a0c 35%, #082010 60%, #0a2a14 100%)",
      }}
    >
      {FOREST_STARS.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: 2,
            height: 2,
            borderRadius: "50%",
            background: "#cfffdf",
            opacity: s.opacity,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: "5%",
          left: "15%",
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #e8ffe0, #b0e890)",
          boxShadow: "0 0 18px rgba(100,255,100,0.3)",
        }}
      />
      {BACK_TREES.map((t) => (
        <div
          key={t.id}
          style={{ position: "absolute", bottom: 0, left: t.left }}
        >
          <div
            style={{
              width: 12,
              height: t.height,
              background: "#2a1a08",
              marginLeft: 14,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: t.canopyB,
              left: -10,
              width: 40,
              height: t.canopyH,
              borderRadius: "50% 50% 20% 20%",
              background: "#062a10",
              border: "1px solid #0a3a18",
            }}
          />
        </div>
      ))}
      {FRONT_TREES.map((t) => (
        <div
          key={t.id}
          style={{ position: "absolute", bottom: 0, left: t.left }}
        >
          <div
            style={{
              width: 18,
              height: t.height,
              background: "#1a0e04",
              marginLeft: 16,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: t.canopyB,
              left: -14,
              width: 50,
              height: t.canopyH,
              borderRadius: "50% 50% 15% 15%",
              background: "#041e08",
              border: "1px solid #062a10",
            }}
          />
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "6%",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,255,80,0.06) 100%)",
        }}
      />
      {FIREFLIES.map((f) => (
        <div
          key={f.id}
          style={{
            position: "absolute",
            top: f.top,
            left: f.left,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#80ff60",
            opacity: 0.6,
            boxShadow: "0 0 6px #80ff60",
          }}
        />
      ))}
    </div>
  );
}
