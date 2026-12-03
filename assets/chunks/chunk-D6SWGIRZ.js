import {
  require_jsx_runtime,
  require_react
} from "./chunk-5XQINEFU.js";
import {
  __toESM
} from "./chunk-NWFXF4UX.js";

// source/shared/SessionControls.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var preferenceKey = "astari-session-audio-v1";
function preferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}
function SessionControls() {
  const menu = (0, import_react.useRef)(null);
  const audio = (0, import_react.useRef)(null);
  const [playing, setPlaying] = (0, import_react.useState)(false);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)("");
  const [volume, setVolume] = (0, import_react.useState)(() => {
    const value = Number(preferences().volume ?? 0.35);
    return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0.35;
  });
  const [loop, setLoop] = (0, import_react.useState)(() => preferences().loop !== false);
  const [muted, setMuted] = (0, import_react.useState)(() => preferences().muted === true);
  const [elapsed, setElapsed] = (0, import_react.useState)(0);
  const [duration, setDuration] = (0, import_react.useState)(0);
  const time = (seconds) => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
  const embedded = window.parent !== window;
  (0, import_react.useEffect)(() => {
    if (embedded) return;
    const close = (event) => {
      if (!menu.current?.open) return;
      if (event.type === "keydown" && event.key === "Escape") {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      } else if (event.type === "pointerdown" && !menu.current.contains(event.target)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [embedded]);
  (0, import_react.useEffect)(() => {
    if (audio.current) audio.current.volume = volume;
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({ volume, loop, muted }));
    } catch {
    }
  }, [volume, loop, muted]);
  async function toggle() {
    const player = audio.current;
    if (!player || busy) return;
    setError("");
    if (!player.paused) {
      player.pause();
      return;
    }
    setBusy(true);
    try {
      if (player.error) player.load();
      await player.play();
    } catch {
      setError("Music could not play. Try again.");
    } finally {
      setBusy(false);
    }
  }
  if (embedded) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { ref: menu, className: "session-audio", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { "aria-label": "Music settings", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "audio-signal" + (playing ? " is-playing" : ""), "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
        "Music ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: playing ? "on" : "off" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "audio-popover", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "eyebrow", children: "CAMPAIGN SOUNDSCAPE" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Nebula" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A little atmosphere for your next chapter." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "audio-toggle", onClick: toggle, disabled: busy, "aria-pressed": playing, children: busy ? "Connecting\u2026" : playing ? "Turn music off" : "Turn music on" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "audio-progress", children: [
        "Track position ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("output", { children: [
          time(elapsed),
          " / ",
          time(duration)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "range", "aria-label": "Track position", min: "0", max: duration || 1, step: "1", disabled: !duration, value: Math.min(elapsed, duration || 0), onChange: (event) => {
          const next = Number(event.target.value);
          if (audio.current) audio.current.currentTime = next;
          setElapsed(next);
        } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "audio-mute", "aria-pressed": muted, onClick: () => setMuted((value) => !value), children: muted ? "Unmute music" : "Mute music" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
        "Volume ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("output", { children: [
          Math.round(volume * 100),
          "%"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "range", "aria-label": "Music volume", min: "0", max: "1", step: "0.01", value: volume, onChange: (event) => setVolume(Number(event.target.value)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "audio-loop", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: loop, onChange: (event) => setLoop(event.target.checked) }),
        " Loop track"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "audio-status", role: "status", children: error || (playing ? "Playing \xB7 Nebula" : "Music is off. Press play when you\u2019re ready.") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audio, src: "assets/audio/nebula.mp3", preload: "none", loop, muted, onTimeUpdate: (event) => setElapsed(event.currentTarget.currentTime), onDurationChange: (event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0), onPlay: () => setPlaying(true), onPause: () => setPlaying(false), onEnded: () => setPlaying(false), onError: () => {
        setPlaying(false);
        setError("Track unavailable. Press Turn music on to retry.");
      } })
    ] })
  ] });
}

// source/shared/BackToTop.tsx
var import_react2 = __toESM(require_react(), 1);
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function BackToTop() {
  const [visible, setVisible] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    let scheduled = false;
    const update = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 700 && !document.body.classList.contains("atlas-only"));
        scheduled = false;
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("astari-route-change", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("astari-route-change", update);
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "back-to-top", type: "button", hidden: !visible, onClick: () => {
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    const main = document.getElementById("main-content") || document.getElementById("portal-main");
    main?.focus({ preventScroll: true });
  }, "aria-label": "Back to top", children: [
    "\u2191 ",
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Back to top" })
  ] });
}

// source/shared/Icon.tsx
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var paths = {
  book: "M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4V4Zm16 0h-4a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h3V4Z",
  dice: "M6 3h12l3 3v12l-3 3H6l-3-3V6l3-3Zm2 5h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01",
  crew: "M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 21v-3a7 7 0 0 1 14 0v3M19 6a3 3 0 0 1 0 6M22 21v-3a6 6 0 0 0-3-5",
  ship: "m12 2 7 17-7-4-7 4L12 2Zm0 0v13M4 22l2-4m14 4-2-4",
  bank: "M3 8h18v13H3V8Zm-1-3 10-3 10 3M7 12v5m5-5v5m5-5v5",
  shop: "M3 3h2l3 13h11l2-9H6m3 13h.01M18 20h.01",
  library: "M4 3h4v18H4V3Zm7 0h4v18h-4V3Zm6 2 4-1 3 16-4 1-3-16Z",
  orbit: "M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM20 4c3 3 1 9-4 14S5 23 3 20 3 11 8 6 18 1 20 4ZM5 4l15 16",
  contracts: "M7 4H4v18h16V4h-3M8 2h8v5H8V2Zm0 10h8m-8 5h5",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M18 6 6 18",
  chevron: "m8 10 4 4 4-4",
  settings: "m9 3 1-2h4l1 2 3 2 2 1v4l-2 1-3 2-1 2h-4l-1-2-3-2-2-1V6l2-1 3-2Zm6 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  save: "M4 3h13l4 4v14H3V3h1Zm3 0v7h9V3M7 21v-7h10v7",
  plus: "M12 5v14M5 12h14",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  upload: "M12 16V4m-5 5 5-5 5 5M4 17v4h16v-4",
  logout: "M10 4H3v16h7m5-12 4 4-4 4m-7-4h13",
  arrow: "M19 12H5m6-6-6 6 6 6",
  check: "m5 12 4 4L19 6"
};
function Icon({
  name,
  size = 18,
  className = ""
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "svg",
    {
      className: "ui-icon " + className,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: paths[name] })
    }
  );
}

export {
  SessionControls,
  BackToTop,
  Icon
};
