export default function Masthead() {
  return (
    <div className={"mast"}>
      <div>
        <div className={"eyebrow"}>
          <span className={"mast-star"} aria-hidden={"true"}>
            {"✦"}
          </span>
          {" ASTARI GEMINI / NAVIGATION ARCHIVE"}
        </div>
        <h1>{"Galaxy Atlas"}</h1>
        <p className={"mast-subtitle"}>
          {"Explore the systems, worlds and routes of the known galaxy."}
        </p>
      </div>
      <div className={"search"}>
        <input
          id={"search"}
          type={"search"}
          autoComplete={"off"}
          aria-label={"Search the atlas"}
          placeholder={"Find systems, planets or regions…"}
        />
        <div id={"results"} className={"results"}></div>
      </div>
    </div>
  );
}
