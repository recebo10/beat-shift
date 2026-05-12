const SPACE_STARS = Array.from({ length: 80 }, (_, i) => ({
  id: `sp-${i * 13 + 7}`,
  top: `${(i * 11 + 3) % 100}%`,
  left: `${(i * 17 + 7) % 100}%`,
  size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  opacity: 0.3 + (i % 7) * 0.1,
  color:
    i % 4 === 0
      ? "#aaddff"
      : i % 4 === 1
        ? "#ffeebb"
        : i % 4 === 2
          ? "#ccaaff"
          : "#ffffff",
}));

export function SpaceBackground() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 50% 50%, #0d0018 0%, #050010 50%, #020008 100%)",
      }}
    >
      {SPACE_STARS.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: s.color,
            opacity: s.opacity,
            boxShadow: s.size >= 2 ? `0 0 ${s.size * 2}px ${s.color}` : "none",
          }}
        />
      ))}
      {/* Nebula clouds */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "40%",
          height: "35%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(100,0,150,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "5%",
          width: "35%",
          height: "40%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(0,50,150,0.15) 0%, transparent 70%)",
        }}
      />
      {/* Planet */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          right: "8%",
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, #8844ff, #4400aa)",
          boxShadow: "0 0 20px rgba(100,0,200,0.5)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "-30%",
            width: "160%",
            height: "20%",
            borderRadius: "50%",
            border: "3px solid rgba(180,100,255,0.5)",
            transform: "rotateX(60deg)",
          }}
        />
      </div>
      {/* Shooting star */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "30%",
          width: 60,
          height: 2,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.8))",
          transform: "rotate(-30deg)",
          opacity: 0.7,
        }}
      />
      {/* Ground */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "8%",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(50,0,100,0.12) 100%)",
        }}
      />
    </div>
  );
}
