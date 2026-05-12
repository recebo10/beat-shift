import { u as useNavigate, j as jsxRuntimeExports } from "./index-LecNiWX2.js";
function MainMenu() {
  const navigate = useNavigate();
  const emojiItems = [
    { emoji: "🐌", week: "WEEK 1", color: "#00d4ff", size: 32 },
    { emoji: "🐱", week: "WEEK 2", color: "#ff00cc", size: 40 },
    { emoji: "🧑", week: "WEEK 3", color: "#ffd700", size: 48 }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden",
      style: {
        background: "linear-gradient(160deg, #050a1a 0%, #0d0830 50%, #080318 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              backgroundImage: "linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              zIndex: 0
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute pointer-events-none",
            style: {
              top: "30%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: 600,
              height: 400,
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%)",
              zIndex: 0
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text text-7xl font-bold tracking-widest select-none",
                style: {
                  color: "#00d4ff",
                  textShadow: "0 0 20px rgba(0,212,255,0.8), 0 0 40px rgba(0,212,255,0.4), 4px 4px 0 #003344",
                  letterSpacing: "0.12em"
                },
                "data-ocid": "main_menu.title",
                children: "BEAT SHIFT"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text text-sm tracking-widest uppercase",
                style: { color: "rgba(0,212,255,0.6)", letterSpacing: "0.3em" },
                children: "Rhythm & Evolution"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-8 items-end opacity-60", children: emojiItems.map(({ emoji, week, color, size }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: size }, children: emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "pixel-text text-xs",
                style: { color, letterSpacing: "0.1em", fontSize: 9 },
                children: week
              }
            )
          ] }, week)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 w-72", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "main_menu.story_button",
                onClick: () => navigate({ to: "/story" }),
                className: "pixel-text w-full py-4 text-lg tracking-widest font-bold uppercase transition-smooth",
                style: {
                  background: "transparent",
                  border: "2px solid #00d4ff",
                  color: "#00d4ff",
                  boxShadow: "0 0 12px rgba(0,212,255,0.3), inset 0 0 8px rgba(0,212,255,0.05)",
                  letterSpacing: "0.2em"
                },
                onMouseEnter: (e) => {
                  e.currentTarget.style.background = "rgba(0,212,255,0.1)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(0,212,255,0.6), inset 0 0 12px rgba(0,212,255,0.1)";
                },
                onMouseLeave: (e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.boxShadow = "0 0 12px rgba(0,212,255,0.3), inset 0 0 8px rgba(0,212,255,0.05)";
                },
                children: "\\u25b6 STORY MODE"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "main_menu.freeplay_button",
                onClick: () => navigate({ to: "/freeplay" }),
                className: "pixel-text w-full py-4 text-lg tracking-widest font-bold uppercase transition-smooth",
                style: {
                  background: "transparent",
                  border: "2px solid rgba(0,212,255,0.4)",
                  color: "rgba(0,212,255,0.7)",
                  boxShadow: "0 0 8px rgba(0,212,255,0.15)",
                  letterSpacing: "0.2em"
                },
                onMouseEnter: (e) => {
                  e.currentTarget.style.background = "rgba(0,212,255,0.08)";
                  e.currentTarget.style.borderColor = "#00d4ff";
                  e.currentTarget.style.color = "#00d4ff";
                },
                onMouseLeave: (e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)";
                  e.currentTarget.style.color = "rgba(0,212,255,0.7)";
                },
                children: "\\u266a FREEPLAY"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "main_menu.coop_button",
                onClick: () => navigate({ to: "/freeplay", search: { coop: "true" } }),
                className: "pixel-text w-full py-4 text-lg tracking-widest font-bold uppercase transition-smooth",
                style: {
                  background: "transparent",
                  border: "2px solid rgba(255,107,157,0.45)",
                  color: "rgba(255,107,157,0.8)",
                  boxShadow: "0 0 8px rgba(255,107,157,0.15)",
                  letterSpacing: "0.2em"
                },
                onMouseEnter: (e) => {
                  e.currentTarget.style.background = "rgba(255,107,157,0.08)";
                  e.currentTarget.style.borderColor = "#ff6b9d";
                  e.currentTarget.style.color = "#ff6b9d";
                },
                onMouseLeave: (e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(255,107,157,0.45)";
                  e.currentTarget.style.color = "rgba(255,107,157,0.8)";
                },
                children: "👥 CO-OP MODE"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "pixel-text text-xs flex gap-6 opacity-40",
              style: { color: "#00d4ff", letterSpacing: "0.1em" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "WASD / ARROWS" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "\\u2022" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "BEAT THE RHYTHM" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "\\u2022" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "CO-OP: P1=WASD P2=←↓↑→" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-0 right-0 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "pixel-text text-xs opacity-30",
            style: { color: "#00d4ff", letterSpacing: "0.1em" },
            children: [
              "\\u00a9 ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              ". Built with love using",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  style: { color: "#00d4ff", textDecoration: "underline" },
                  children: "caffeine.ai"
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
export {
  MainMenu
};
