import { useNavigate } from "@tanstack/react-router";

export function MainMenu() {
  const navigate = useNavigate();

  const emojiItems = [
    { emoji: "\ud83d\udc0c", week: "WEEK 1", color: "#00d4ff", size: 32 },
    { emoji: "\ud83d\udc31", week: "WEEK 2", color: "#ff00cc", size: 40 },
    { emoji: "\ud83e\uddd1", week: "WEEK 3", color: "#ffd700", size: 48 },
  ];

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #050a1a 0%, #0d0830 50%, #080318 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 0,
        }}
      />
      {/* Radial glow center */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10">
        {/* Title */}
        <div className="flex flex-col items-center gap-2">
          <div
            className="pixel-text text-7xl font-bold tracking-widest select-none"
            style={{
              color: "#00d4ff",
              textShadow:
                "0 0 20px rgba(0,212,255,0.8), 0 0 40px rgba(0,212,255,0.4), 4px 4px 0 #003344",
              letterSpacing: "0.12em",
            }}
            data-ocid="main_menu.title"
          >
            BEAT SHIFT
          </div>
          <div
            className="pixel-text text-sm tracking-widest uppercase"
            style={{ color: "rgba(0,212,255,0.6)", letterSpacing: "0.3em" }}
          >
            Rhythm &amp; Evolution
          </div>
        </div>

        {/* Character previews row */}
        <div className="flex gap-8 items-end opacity-60">
          {emojiItems.map(({ emoji, week, color, size }) => (
            <div key={week} className="flex flex-col items-center gap-1">
              <span style={{ fontSize: size }}>{emoji}</span>
              <div
                className="pixel-text text-xs"
                style={{ color, letterSpacing: "0.1em", fontSize: 9 }}
              >
                {week}
              </div>
            </div>
          ))}
        </div>

        {/* Menu buttons */}
        <div className="flex flex-col gap-4 w-72">
          <button
            type="button"
            data-ocid="main_menu.story_button"
            onClick={() => navigate({ to: "/story" })}
            className="pixel-text w-full py-4 text-lg tracking-widest font-bold uppercase transition-smooth"
            style={{
              background: "transparent",
              border: "2px solid #00d4ff",
              color: "#00d4ff",
              boxShadow:
                "0 0 12px rgba(0,212,255,0.3), inset 0 0 8px rgba(0,212,255,0.05)",
              letterSpacing: "0.2em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(0,212,255,0.1)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 20px rgba(0,212,255,0.6), inset 0 0 12px rgba(0,212,255,0.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 12px rgba(0,212,255,0.3), inset 0 0 8px rgba(0,212,255,0.05)";
            }}
          >
            \u25b6 STORY MODE
          </button>
          <button
            type="button"
            data-ocid="main_menu.freeplay_button"
            onClick={() => navigate({ to: "/freeplay" })}
            className="pixel-text w-full py-4 text-lg tracking-widest font-bold uppercase transition-smooth"
            style={{
              background: "transparent",
              border: "2px solid rgba(0,212,255,0.4)",
              color: "rgba(0,212,255,0.7)",
              boxShadow: "0 0 8px rgba(0,212,255,0.15)",
              letterSpacing: "0.2em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(0,212,255,0.08)";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#00d4ff";
              (e.currentTarget as HTMLButtonElement).style.color = "#00d4ff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(0,212,255,0.4)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(0,212,255,0.7)";
            }}
          >
            \u266a FREEPLAY
          </button>

          <button
            type="button"
            data-ocid="main_menu.coop_button"
            onClick={() =>
              navigate({ to: "/freeplay", search: { coop: "true" } })
            }
            className="pixel-text w-full py-4 text-lg tracking-widest font-bold uppercase transition-smooth"
            style={{
              background: "transparent",
              border: "2px solid rgba(255,107,157,0.45)",
              color: "rgba(255,107,157,0.8)",
              boxShadow: "0 0 8px rgba(255,107,157,0.15)",
              letterSpacing: "0.2em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(255,107,157,0.08)";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#ff6b9d";
              (e.currentTarget as HTMLButtonElement).style.color = "#ff6b9d";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,107,157,0.45)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(255,107,157,0.8)";
            }}
          >
            👥 CO-OP MODE
          </button>
        </div>

        {/* Controls hint */}
        <div
          className="pixel-text text-xs flex gap-6 opacity-40"
          style={{ color: "#00d4ff", letterSpacing: "0.1em" }}
        >
          <span>WASD / ARROWS</span>
          <span>\u2022</span>
          <span>BEAT THE RHYTHM</span>
          <span>\u2022</span>
          <span>CO-OP: P1=WASD P2=←↓↑→</span>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center">
        <p
          className="pixel-text text-xs opacity-30"
          style={{ color: "#00d4ff", letterSpacing: "0.1em" }}
        >
          \u00a9 {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#00d4ff", textDecoration: "underline" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
