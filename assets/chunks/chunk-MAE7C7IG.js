import {
  require_jsx_runtime
} from "./chunk-5XQINEFU.js";
import {
  __toESM
} from "./chunk-NWFXF4UX.js";

// source/shared/Icon.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: paths[name] })
    }
  );
}

export {
  Icon
};
