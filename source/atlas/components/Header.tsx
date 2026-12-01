export default function Header() {
  return (
    <header>
      <div className={"brand"}>
        <svg viewBox={"0 0 40 40"} aria-hidden={"true"}>
          <circle
            cx={"20"}
            cy={"20"}
            r={"14"}
            fill={"none"}
            stroke={"#aa8354"}
          ></circle>
          <path
            d={"M20 0l3.5 15L37 20l-13.5 4L20 40l-4-16L3 20l13-5z"}
            fill={"#edbf83"}
          ></path>
          <circle cx={"20"} cy={"20"} r={"3"} fill={"#10202a"}></circle>
        </svg>
        {"ASTARI GEMINI"}
      </div>
      <button id={"exit-atlas"} className={"layer"}>
        {"Return to rulebook"}
      </button>
      <span className={"mono muted"}>{"Stellar cartography · v1.5"}</span>
    </header>
  );
}
